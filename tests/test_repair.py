"""Repair session rules: safety gate, pause, timing, voice commands."""
import pytest
from core import repair as R


def session(cause="bearing"):
    r = R.new_session("L07", cause, "Aslam", None, now=0)
    R.begin(r, True, True, now=100)
    return r


@pytest.mark.parametrize("power, tag", [(False, False), (True, False), (False, True)])
def test_gate_stays_closed(power, tag):
    r = R.new_session("L07", "bearing", "Aslam", None, now=0)
    assert not R.begin(r, power, tag) and r["stage"] == "safety"
    assert not R.next_step(r) and r["step"] == 0                # cannot skip past safety


def test_time_per_step_without_pauses():
    r = session()
    R.next_step(r, now=160)                                      # 60 s of work
    R.toggle_pause(r, now=170)                                   # 10 s, then tea
    assert R.is_paused(r) and not R.next_step(r, now=500)
    R.toggle_pause(r, now=1000)
    R.next_step(r, now=1020)                                     # 20 s more
    assert r["times"] == [60, 30]


def test_back_keeps_the_time():
    r = session()
    R.next_step(r, now=160)
    R.previous_step(r, now=165)
    assert r["step"] == 0 and R.step_seconds(r, now=170) == 70
    assert not R.previous_step(r)


@pytest.mark.parametrize("cause", list(R.GUIDES) + [None, "unknown"])
def test_whole_path(cause):
    r = session(cause)
    n = len(R.guide_for(cause)["steps"])
    for i in range(n):
        assert r["stage"] == "steps" and R.next_step(r, now=100 + 60 * (i + 1))
    assert r["stage"] == "power_on" and len(r["times"]) == n and R.total_minutes(r) == n
    assert not R.power_restored(r, False) and R.power_restored(r, True) and r["stage"] == "verify"
    R.work_again(r)
    assert r["stage"] == "safety" and R.total_minutes(r) == n    # earlier work still counts


def test_every_sentence_has_all_four_scripts():
    for s in [R.SAFETY, R.POWER_ON] + [s for g in R.GUIDES.values() for s in g["steps"]]:
        roman, english, urdu, hindi = s
        assert roman.isascii() and english.isascii()
        assert any("\u0600" <= c <= "\u06ff" for c in urdu) and any("\u0900" <= c <= "\u097f" for c in hindi)
        assert not any("\u0600" <= c <= "\u06ff" for c in hindi) and not any("\u0900" <= c <= "\u097f" for c in urdu)


def test_voice_commands_respect_the_gate(monkeypatch):
    from ui import repair_page as P
    r = R.new_session("L07", "bearing", "Aslam", None, now=0)
    calls = []
    monkeypatch.setattr(P, "change", lambda code, fn, *a: calls.append(fn.__name__) or fn(r, *a))
    monkeypatch.setattr(P.st, "session_state", {})
    assert P.run_command("L07", r, "next") is None and not calls          # "agla" cannot jump the gate
    P.run_command("L07", r, "safe")
    assert P.st.session_state == {"said_power_off": "L07"} and r["stage"] == "safety"   # the tag is still needed
    R.begin(r, True, True)
    assert P.run_command("L07", r, "next") == "agla step" and r["step"] == 1
    P.run_command("L07", r, "pause")
    assert R.is_paused(r) and "paused" in P.run_command("L07", r, "next") and r["step"] == 1
