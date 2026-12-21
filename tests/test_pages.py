"""The pages of part 5: log, usage, report, training, recording, settings."""
import datetime as dt
import os
import shutil
import numpy as np
import pytest

from core import asr, audio as A, demo_data as D, model as M, state as S
from core.model import MODEL_DIR, MachineModel
from ui import record_page, report_page, train_page, usage_page
from ui.sound import DEMO
from test_app import app, go, press       # noqa: F401  (app is a fixture)


def field(app, word, kind="text_input"):
    return next(w for w in getattr(app, kind) if word in w.label)


def test_voice_log_typed(app):                                                      # noqa: F811
    go(app, "Voice Log")
    app.text_area[0].set_value("Loom 7 ka bearing badal diya").run()
    assert field(app, "Machine", "selectbox").value == "L07"
    assert next(b for b in app.button if "Save note" in b.label).disabled           # name missing
    field(app, "Technician").set_value("Aslam").run()
    press(app, "Save note")
    n = S.load()["voice_logs"][-1]
    assert (n["code"], n["work"], n["technician"], n["spoken"]) == ("L07", ["Bearing"], "Aslam", False)
    assert app.text_area[0].value == "" and "badal diya" in str(app.dataframe[0].value)


def test_voice_log_unknown_machine_asks(app):                                       # noqa: F811
    go(app, "Voice Log")
    field(app, "Technician").set_value("Aslam").run()
    app.text_area[0].set_value("bearing badal diya").run()
    assert field(app, "Machine", "selectbox").value is None
    assert next(b for b in app.button if "Save note" in b.label).disabled


def test_usage_reasons_and_report(app):                                             # noqa: F811
    go(app, "Machine Usage")
    app.session_state["src_shift"] = DEMO
    app.run()
    assert not app.exception
    gaps = [b for b in app.selectbox if "minutes" in b.label]
    assert len(gaps) >= 2
    for i, why in enumerate(["No material (maal nahi aaya)"] + ["No reason (koi wajah nahi)"] * (len(gaps) - 1)):
        [b for b in app.selectbox if "minutes" in b.label][i].set_value(why).run()
    field(app, "Worker").set_value("Ahmed").run()
    press(app, "Save shift")
    w = S.load()["worker_sessions"][-1]
    assert w["simulated"] and w["wasted_min"] > 0 and w["not_worker_fault_min"] > 0 and w["unknown_min"] == 0
    assert w["fair_utilization"] > w["utilization"]
    parts = w["run_min"] + w["planned_min"] + w["not_worker_fault_min"] + w["wasted_min"]
    assert parts <= w["shift_min"] + 0.5
    go(app, "Shift Report")
    text = app.code[0].value
    assert "Be-wajah" in text and "simulated" in text and "Rs 0" in text


def test_whole_file_loudness_matches_direct():
    x = np.concatenate([np.random.default_rng(0).normal(0, a, 3 * A.SR) for a in (.1, .001, .1)]).astype(np.float32)
    a, b = A.loudness_of_file(A.to_wav_bytes(x), "a.wav"), A.loudness_db(x)
    assert len(a) == len(b) == 9 and np.abs(a - b).max() < 1
    assert A.running_from_loudness(a)[1].tolist() == [True] * 3 + [False] * 3 + [True] * 3


def test_segments_fill_the_whole_shift():
    run = np.array([1] * 10 + [0] * 8 + [1] * 5 + [0] * 2 + [1] * 5, dtype=bool)
    gaps = A.idle_gaps(run, 1.0, 5)
    segs = usage_page.segments(run, 1.0, gaps, ["Planned"] * len(gaps))
    t = usage_page.minutes_by_kind(segs)
    assert t["Running"] == 20 and t["Planned"] == 8 and t["Short pause"] == 2 and segs[-1][1] == 30


def test_report_counts_only_todays_proven_repairs():
    s, now = S._initial(), dt.datetime(2026, 12, 16, 14, 0)
    r = dict(code="L07", machine="Loom 07", technician="Aslam", verified=True, health_before=20, health_after=95, parts=[])
    s["repairs"] = [{**r, "time": "2026-12-15 10:00"}, {**r, "time": "2026-12-16 10:00"},
                    {**r, "time": "2026-12-16 11:00", "health_before": None}]
    text = report_page.build(s, now)
    assert "Aaj ki repair:* 2, awaaz se sabit: 1" in text and "(1 sabit repair" in text


def test_train_on_own_folder_then_remove(app, tmp_path, monkeypatch):               # noqa: F811
    """Uses computer-made sounds in a folder, the way a student would use their fan recordings."""
    models = tmp_path / "models"                   # a copy, so the test never removes your real models
    shutil.copytree(MODEL_DIR, models)
    monkeypatch.setattr(M, "MODEL_DIR", str(models))
    root = tmp_path / "fan_test"
    m = S.load()["machines"]["F20"]
    for kind, n, fault in (("normal", 25, None), ("abnormal", 6, "rubbing")):
        (root / kind).mkdir(parents=True)
        for i in range(n):
            x = D.make_clip("F20", "Fan", m["hall"], rng=np.random.default_rng(500 + i + 100 * (fault is not None)), cause=fault)
            x = x[0] if isinstance(x, tuple) else x
            (root / kind / f"{i}.wav").write_bytes(A.to_wav_bytes(x))
    go(app, "Train AI")
    field(app, "Which recordings", "selectbox").set_value("A folder on this computer...").run()
    field(app, "Folder that contains").set_value(str(root)).run()
    press(app, "3. Train")
    name = next(n for n in MachineModel.available() if n.endswith("fan_test"))
    try:
        k = MachineModel.load(name).metrics
        assert list(k["machines"]) == ["F20"] and not k.get("synthetic") and k["test_abnormal"] == 6 and 0 <= k["auc"] <= 1
        assert k["train_clips"] + k["limit_clips"] + k["test_normal"] + k.get("skipped_clips", 0) == 25
        assert any("Three separate sets" in c.value and "6 abnormal" in c.value for c in app.caption)
        press(app, "Yes, remove")
        assert name not in MachineModel.available()
    finally:
        train_page.remove_model(name, [])
    assert m["kind"] == "Fan" and os.path.isdir(MODEL_DIR)


@pytest.mark.parametrize("raw, safe", [("my fan", "my_fan"), ("../../etc", "etc"), ("demo_loom", "my_demo_loom"), ("", ""), ("a/b", "a_b")])
def test_safe_names(raw, safe):
    assert train_page.clean_name(raw) == safe


def test_record_keeps_good_clips_only(tmp_path):
    rng = np.random.default_rng(0)
    good, silent = rng.normal(0, .05, 8 * A.SR).astype(np.float32), rng.normal(0, 1e-5, 8 * A.SR).astype(np.float32)
    d = str(tmp_path / "normal")
    assert record_page.keep(good, d, "normal")[0] and not record_page.keep(silent, d, "normal")[0]
    assert not record_page.keep(good[:A.SR], d, "normal")[0]
    assert record_page.keep(silent, str(tmp_path / "background"), "background")[0]   # a silent room is good background
    assert record_page.keep(good, d, "normal")[0]
    os.remove(os.path.join(d, "normal_000.wav"))
    assert record_page.next_path(d, "normal").endswith("normal_002.wav")             # never overwrites


def test_settings_save_and_reset(app):                                              # noqa: F811
    go(app, "Settings")
    field(app, "Factory name").set_value("Test Mills")
    next(b for b in app.button if b.label == "Save").click().run()
    assert S.load()["settings"]["factory"] == "Test Mills"
    s = S.load(); s["voice_logs"].append({"time": "x", "note": "n", "machine": "Loom 01", "code": "L01", "technician": "a"}); S.save(s)
    press(app, "Yes, reset")
    assert not S.load()["voice_logs"] and S.load()["settings"]["factory"] == "Test Mills"
    assert "Settings" in app.sidebar.radio[0].value


def test_silence_is_not_turned_into_words():
    if not asr.available() or not os.path.exists(os.path.join(asr.FOLDER, "base", "model.bin")):
        pytest.skip("voice recognition not installed")
    assert asr.transcribe(A.to_wav_bytes(np.zeros(2 * A.SR, np.float32)), language="ur", prompt=asr.COMMAND_PROMPT)[0] == ""
