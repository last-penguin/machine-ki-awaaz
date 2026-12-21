"""The new app's other pages (log, usage, report, record, train, settings), run on a copy of the data."""
import base64
import os
import shutil
import time

import numpy as np
import pytest

from core import audio as A
from core import model as M
from core import state as S
import web_api as W
import web_more as X


@pytest.fixture
def data(tmp_path, monkeypatch):
    real = S.DATA
    shutil.copytree(os.path.join(real, "demo_clips", "L07"), tmp_path / "demo_clips" / "L07")
    shutil.copytree(os.path.join(real, "backgrounds"), tmp_path / "backgrounds")
    shutil.copy(os.path.join(real, "demo_clips", "shift_on_off.wav"), tmp_path / "demo_clips" / "shift_on_off.wav")
    monkeypatch.setattr(S, "DATA", str(tmp_path))
    monkeypatch.setattr(S, "STATE_PATH", str(tmp_path / "state.json"))
    W.PENDING.clear()
    return tmp_path


def _b64(x):
    return base64.b64encode(A.to_wav_bytes(x)).decode()


def _clip(data, name, seed, gain=1.0):
    x = A.load_audio(str(data / "demo_clips" / "L07" / name))
    rng = np.random.default_rng(seed)
    return (x * gain + 0.003 * rng.standard_normal(len(x))).astype(np.float32)


# ------------------------------------------------------------------ voice log
def test_note_finds_machine_and_work():
    f = X.log_parse({"text": "Loom 7 ka bearing badal diya"})
    assert f["machine"] == "L07" and "Bearing" in f["work"]


def test_typed_note_is_saved_in_machine_history(data):
    v = X.log_save({"text": "Loom 3 ka belt tight kiya", "code": "L03", "technician": "Aslam", "spoken": False})
    assert v["notes"][0]["machine"] and v["notes"][0]["spoken"] is False
    assert any("belt" in h["details"] for h in v["history"])
    with pytest.raises(W.Problem):
        X.log_save({"text": " ", "code": "L03", "technician": "Aslam"})


# ------------------------------------------------------------------ machine usage
def test_demo_shift_reasons_raise_fair_utilization(data):
    sh = X.usage_analyse({"demo": True})
    assert sh["simulated"] is True and sh["two_levels"] and sh["minutes"] == pytest.approx(120, abs=2)
    plain = X.usage_summary({"id": sh["id"], "min_gap": 5})
    assert len(plain["gaps"]) == 2 and plain["utilization"] == plain["fair_utilization"]
    given = X.usage_summary({"id": sh["id"], "min_gap": 5, "reasons": ["break", "no_material"]})
    assert given["fair_utilization"] > given["utilization"]
    assert given["minutes"]["No reason"] == 0
    s = X.usage_save({"id": sh["id"], "min_gap": 5, "reasons": ["break", "none"], "worker": "Ahmed", "code": "L03", "start": "08:00"})
    assert s["shifts"][0]["worker"] == "Ahmed" and s["shifts"][0]["simulated"] is True
    assert s["shifts"][0]["wasted_min"] > 0


def test_unknown_shift_and_short_recording(data):
    with pytest.raises(W.Problem):
        X.usage_summary({"id": "nope"})
    with pytest.raises(W.Problem):
        X.usage_analyse({"data": _b64(np.zeros(A.SR * 3, np.float32)), "name": "x.wav"})


# ------------------------------------------------------------------ report
def test_report_counts_only_proven_repairs(data):
    r = X.report({})
    assert r["proven"] == 0 and r["savings"] == 0 and "simulated" in r["text"]


# ------------------------------------------------------------------ record and train
def test_record_keeps_good_clips_and_guards_paths(data):
    r = X.record_add({"set": "my fan", "kind": "normal", "data": _b64(_clip(data, "1_healthy.wav", 1)), "name": "a.wav"})
    assert r["ok"]
    mine = next(s for s in r["sets"] if s["name"] == "my_fan")
    assert mine["counts"]["normal"] == 1
    assert X.dataset_clip("my_fan", "normal", mine["last"]["normal"]) is not None
    assert X.dataset_clip("..", "normal", "x.wav") is None
    assert X.dataset_clip("my_fan", "normal", "../../state.json") is None
    quiet = X.record_add({"set": "my_fan", "kind": "normal", "data": _b64(np.zeros(A.SR * 10, np.float32)), "name": "q.wav"})
    assert not quiet["ok"]
    for bad in ("evidence", "backgrounds", "  "):
        with pytest.raises(W.Problem):
            X.record_add({"set": bad, "kind": "normal", "data": _b64(_clip(data, "1_healthy.wav", 2))})
    assert X._set_name("demo_clips") == "my_demo_clips"      # renamed, never mixed with the demo sounds
    X.record_delete_last({"set": "my_fan", "kind": "normal"})
    assert X.datasets_view({})["sets"][0]["counts"]["normal"] == 0


def test_training_runs_in_background_and_reports_honestly(data, tmp_path_factory, monkeypatch):
    models = tmp_path_factory.mktemp("models")
    for f in os.listdir(M.MODEL_DIR):
        shutil.copy(os.path.join(M.MODEL_DIR, f), models)
    monkeypatch.setattr(M, "MODEL_DIR", str(models))
    root = data / "test_loom"
    for i in range(M.MIN_NORMAL + 4):
        os.makedirs(root / "normal", exist_ok=True)
        (root / "normal" / f"n{i:02d}.wav").write_bytes(A.to_wav_bytes(_clip(data, "1_healthy.wav", i, 0.9 + 0.02 * i)))
    for i in range(6):
        os.makedirs(root / "abnormal", exist_ok=True)
        (root / "abnormal" / f"a{i}.wav").write_bytes(A.to_wav_bytes(_clip(data, "2_bearing.wav", 100 + i)))
    with pytest.raises(W.Problem):
        X.train_start({"code": "L07", "set": "nothing_here"})
    X.train_start({"code": "L07", "set": "test_loom"})
    for _ in range(600):
        if not X.train_status({})["job"]["running"]:
            break
        time.sleep(0.2)
    job = X.train_status({})["job"]
    assert job["done"] and not job["error"]
    v = X.train_view({})
    m = v["results"]["test_loom"]
    assert m["synthetic"] is False and "test_loom" in v["order"]
    assert "auc" in m and m["test_abnormal"] == 6
    v = X.train_remove({"name": "test_loom"})
    assert "test_loom" not in v["results"]
    with pytest.raises(W.Problem):
        X.train_remove({"name": "demo_loom"})          # the simulated models stay


# ------------------------------------------------------------------ settings
def test_settings_clamp_cost_and_reset_keeps_them(data):
    v = X.settings_save({"factory": "Test Mills", "breakdown_cost": 5, "engineer": "Bilal"})
    assert v["settings"]["factory"] == "Test Mills" and v["settings"]["breakdown_cost"] == 10000
    with pytest.raises(W.Problem):
        X.settings_save({"breakdown_cost": "lots"})
    X.log_save({"text": "Loom 3 oil", "code": "L03", "technician": "A"})
    with pytest.raises(W.Problem):
        X.reset({})
    v = X.reset({"confirm": True})
    assert v["settings"]["factory"] == "Test Mills" and v["counts"]["notes"] == 0
