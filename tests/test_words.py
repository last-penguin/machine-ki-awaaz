"""Machine names, voice commands and the savings rule."""
import pytest
from core import state
from core.asr import command_from, find_machine


@pytest.mark.parametrize("text, code", [
    ("Loom 7 ka bearing badal diya", "L07"), ("loom number 7 theek hai", "L07"), ("loom saat ka belt", "L07"),
    ("لوم 7 کا بیئرنگ بدل دیا", "L07"), ("لوم نمبر ۷ ٹھیک ہے", "L07"), ("لوم سات", "L07"),
    ("7 number loom band hai", "L07"), ("Loom07 checked", "L07"), ("Loom 12 oil changed", "L12"),
    ("Loom 2 done", "L02"), ("loom barah", "L12"), ("pump do ki seal badli", "P18"), ("Pump 1 leak", "P17"),
    ("compressor ka filter saaf kiya", "C19"), ("pankha saaf kiya", "F20"), ("P17 repaired", "P17"),
    ("لوم ساتھ کا بیرنگ", "L07"), ("پمپ کے ساتھ والی مشین", None), ("لوم بارا کی سفائی", "L12"),
    # unsure -> None, so the person chooses
    ("pump ka bearing badal do", None), ("2 bearing badal diye", None), ("Loom 99 band hai", None),
    ("Pump 7 kharab", None), ("sab theek hai", None), ("", None), ("machine 1 kharab hai", None),
])
def test_find_machine(machines, text, code):
    assert find_machine(text, machines) == code


@pytest.mark.parametrize("text, cmd", [
    ("power band kar di", "safe"), ("Power off kar diya", "safe"), ("bijli band kar di hai", "safe"),
    ("پاور بند کر دی", "safe"), ("agla", "next"), ("Agla step batao", "next"), ("اگلا", "next"),
    ("dobara", "repeat"), ("phir se bolo", "repeat"), ("دوبارہ", "repeat"), ("ruko", "pause"), ("رکو", "pause"),
    ("madad chahiye", "help"), ("ruko, agla nahi", "pause"),
    # must NOT open the safety gate
    ("power band nahi ki", None), ("power on hai", None), ("band", None), ("power", None), ("پاور بند نہیں کی", None),
    ("office mein hoon", None), ("power band kya?", None), ("machine band hai", None), ("husband", None),
    ("power abhi band nahi", None), ("agla nahi", None), ("اگلا۔ اگلا۔ اگلا۔ اگلا۔", None), ("مدد۔ پاور بند کر دی۔", "safe"), ("salaam", None), ("", None),
])
def test_commands(text, cmd):
    assert command_from(text) == cmd


def test_savings_need_before_and_after():
    s = state._initial()
    base = {"verified": True, "health_before": 20, "health_after": 95}
    s["repairs"] = [base, {**base, "health_before": None}, {**base, "verified": False}]
    assert state.savings(s) == (1, s["settings"]["breakdown_cost"])


def test_before_recording_survives_restart(tmp_path, monkeypatch):
    monkeypatch.setattr(state, "STATE_PATH", str(tmp_path / "s.json"))
    s = state.load()
    assert state.before_repair(s, "L07") is None             # simulated status is not a recording
    r = {"score": 5.0, "index": 3.0, "health": 20, "status": "Fault", "cause": "bearing", "synthetic": True}
    state.record_check(s, "L07", r, clip="a.wav")
    assert state.before_repair(state.load(), "L07")["health"] == 20
    state.record_check(s, "L07", {**r, "status": "Healthy", "health": 95, "cause": None}, source="after repair")
    assert state.before_repair(state.load(), "L07") is None
