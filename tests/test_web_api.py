"""The new app's Check and Repair server parts, run on a copy of the data so the real demo is untouched."""
import base64
import os
import shutil

import pytest

from core import audio as A
from core import state as S
import web_api as W


@pytest.fixture
def data(tmp_path, monkeypatch):
    real = S.DATA
    shutil.copytree(os.path.join(real, "demo_clips", "L07"), tmp_path / "demo_clips" / "L07")
    shutil.copytree(os.path.join(real, "backgrounds"), tmp_path / "backgrounds")
    (tmp_path / "demo_clips" / "shift_on_off.wav").write_bytes(b"")     # so models() does not rewrite demo clips
    monkeypatch.setattr(S, "DATA", str(tmp_path))
    monkeypatch.setattr(S, "STATE_PATH", str(tmp_path / "state.json"))
    W.PENDING.clear()
    return tmp_path


def test_bearing_demo_is_a_fault_and_marked_simulated(data):
    a = W.check({"code": "L07", "clips": [{"demo": "2_bearing.wav"}]})
    r = a["result"]
    assert r["status"] == "Fault" and r["cause"] == "bearing"
    assert a["simulated"] is True and r["synthetic"] is True
    p = a["picture"]
    assert p["bands"] == 64 and len(p["values"]) == p["bands"] * p["frames"] and len(a["freqs"]) == len(r["diff"])


def test_three_clips_take_the_middle_answer(data):
    a = W.check({"code": "L07", "clips": [{"demo": "1_healthy.wav"}, {"demo": "2_bearing.wav"}, {"demo": "1_healthy.wav"}]})
    assert a["result"]["status"] == "Healthy" and a["result"]["clips"] == 3


def test_uploaded_recording_is_not_called_simulated(data):
    wav = open(data / "demo_clips" / "L07" / "1_healthy.wav", "rb").read()
    a = W.check({"code": "L07", "clips": [{"data": base64.b64encode(wav).decode(), "name": "loom7.wav", "source": "uploaded"}]})
    assert a["simulated"] is False


def test_bad_requests_give_a_plain_problem(data):
    for body, problem in [({"code": "L99", "clips": [{"demo": "1_healthy.wav"}]}, "unknown_machine"),
                          ({"code": "L07", "clips": [{"demo": "../../state.json"}]}, "no_such_demo"),
                          ({"code": "L07", "clips": [{"data": base64.b64encode(b"not sound").decode()}]}, "cannot_open")]:
        with pytest.raises(W.Problem) as e:
            W.check(body)
        assert str(e.value.args[0]) == problem
    assert W.evidence_path("../state.json") is None and W.demo_path("L07", "../x.wav") is None


def test_save_keeps_evidence_once(data):
    a = W.check({"code": "L07", "clips": [{"demo": "2_bearing.wav"}]})
    saved = W.save_check({"id": a["id"]})
    clip = saved["saved"]["clip"]
    assert os.path.exists(data / "evidence" / clip) and W.evidence_path(clip)
    assert W.machine_info("L07")["history"][0]["clip"] == clip
    with pytest.raises(W.Problem):
        W.save_check({"id": a["id"]})                                      # the same check cannot be saved twice


def test_background_drops_speech_and_saves(data):
    x = A.load_audio(str(data / "demo_clips" / "L07" / "1_healthy.wav"))
    out = W.background({"code": "L07", "data": base64.b64encode(A.to_wav_bytes(x)).decode(), "name": "bg.wav"})
    assert out["saved"] and os.path.exists(data / "backgrounds" / "L07.wav")
    assert W.machine_info("L07")["background"] == "machine"


def test_full_repair_is_proven_by_sound(data):
    W.save_check({"id": W.check({"code": "L07", "clips": [{"demo": "2_bearing.wav"}]})["id"]})
    with pytest.raises(W.Problem):
        W.repair_action({"code": "L07", "action": "start"})               # a name is needed
    v = W.repair_action({"code": "L07", "action": "start", "technician": "Aslam"})
    assert v["active"]["cause"] == "bearing" and v["before"]["status"] == "Fault"
    W.repair_action({"code": "L07", "action": "begin", "power": True, "tag": True})
    for _ in range(len(v["guides"]["bearing"]["steps"]) if "guides" in v else 20):
        r = W.repair_action({"code": "L07", "action": "next"})["active"]
        if r["stage"] != "steps":
            break
    W.repair_action({"code": "L07", "action": "power_on", "clear": True})
    a = W.repair_verify({"code": "L07", "clips": [{"demo": "5_after_repair.wav"}]})
    assert a["verified"] and a["result"]["status"] == "Healthy" and a["before_diff"] is not None
    done = W.repair_save({"code": "L07", "id": a["id"], "parts": ["Bearing"]})
    assert done["verified"] and done["proven"] >= 1 and done["simulated"] is True
    assert W.repair_view("L07")["active"] is None


def test_verify_needs_a_repair_at_the_last_stage(data):
    with pytest.raises(W.Problem):
        W.repair_verify({"code": "L07", "clips": [{"demo": "5_after_repair.wav"}]})


def test_qr_points_to_the_check_page():
    assert W.qr_png("L07")[:8] == b"\x89PNG\r\n\x1a\n"
