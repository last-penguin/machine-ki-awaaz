"""Machine P21 is judged by an AI trained on REAL pump recordings, and its clips are never called simulated."""
import os
import pytest
import web_api as W
from core import state as S
from core.audio import load_audio
from core.check import check_clip
from core.model import MachineModel, pick_model

META = S.REAL_PUMP_META
pytestmark = pytest.mark.skipif(not os.path.exists(META), reason="run tools/make_real_pump.py first")


def test_p21_is_added_as_a_real_machine():
    ms = {}
    S.add_real_pump(ms)
    p = ms["P21"]
    assert p["kind"] == "Pump" and not p["simulated"] and p["real_recordings"] and p["sim_history"] == []


def test_p21_uses_the_real_model_and_other_pumps_keep_theirs():
    models = [m for m in map(MachineModel.load, MachineModel.available()) if m is not None]
    assert pick_model(models, "P21", "Pump").synthetic is False
    assert pick_model(models, "P17", "Pump").synthetic is True


def test_real_demo_clips_are_marked_real():
    clips = W.demo_clips("P21")
    assert clips == ["1_real_normal.wav", "2_real_fault.wav", "3_real_fault.wav"]
    for c in clips:
        _, source = W._sound("P21", {"demo": c})
        assert source == "real recording"
    _, source = W._sound("L07", {"demo": "2_bearing.wav"})
    assert source == "simulated clip"


def test_real_clips_give_the_recorded_results():
    models = [m for m in map(MachineModel.load, MachineModel.available()) if m is not None]
    want = {"1_real_normal.wav": "Healthy", "2_real_fault.wav": "Fault", "3_real_fault.wav": "Healthy"}
    machine = {"kind": "Pump", "hall": "Utility"}
    for name, status in want.items():
        _, r = check_clip(models, load_audio(W.demo_path("P21", name)), "P21", machine)
        assert r["status"] == status and r["synthetic"] is False
