"""Sound cleaning, privacy guard and the running/silent timeline."""
import shutil, subprocess
import numpy as np
import pytest
from core import audio as A, demo_data as D

SENTENCES = ["Aslam bhai, loom number seven ka bearing check karein, awaaz theek nahi hai, jaldi aa jayein",
             "Please check the second machine before lunch, then call me and tell me what you found there"]


@pytest.fixture(scope="module")
def speech(tmp_path_factory):
    """Real spoken sentences from the Mac's built-in voice."""
    if not shutil.which("say"):
        pytest.skip("needs the macOS 'say' voice")
    out = []
    for i, text in enumerate(SENTENCES):
        p = str(tmp_path_factory.mktemp("say") / f"{i}.wav")
        subprocess.run(["say", "-o", p, "--data-format=LEI16@16000", text], check=True)
        x = A.load_audio(p)
        out.append(x / (np.abs(x).max() + 1e-9) * 0.4)
    return out


def test_speech_is_detected(speech):
    flags = np.concatenate([A.speech_segments(x[: len(x) // A.SR * A.SR]) for x in speech])
    print(f"\nspeech seconds caught: {flags.sum()} of {len(flags)}")
    assert flags.mean() >= 0.9


def test_talking_over_a_running_machine(speech, machines):
    rng = np.random.default_rng(6)
    for loud, need in ((1.0, 0.9), (0.4, 0.0)):              # near voice; a voice further away
        caught = total = 0
        for code in ("F20", "P17", "L03", "C19"):
            for x in speech:
                n = len(x) // A.SR
                m = D.make_clip(code, machines[code]["kind"], machines[code]["hall"], n, rng)
                f = A.speech_segments((loud * x[: n * A.SR] + m).astype(np.float32))
                caught, total = caught + f.sum(), total + len(f)
        print(f"\ntalking over machine, voice x{loud}: caught {caught} of {total} seconds")
        assert caught / total >= need


def test_mostly_speech_is_refused_not_scored(speech):
    c = A.clean_clip(speech[0])
    assert not c["ok"] and c["evidence"] is None            # nothing to score, nothing to store


def test_speech_never_reaches_the_evidence_clip(speech):
    rng = np.random.default_rng(0)
    quiet = 0.02 * D.machine_sound(D.voice("F20", "Fan"), 14, rng) / 0.05
    talk = quiet.copy()
    s = speech[1][: 4 * A.SR]
    talk[5 * A.SR: 5 * A.SR + len(s)] += s
    c = A.clean_clip(talk.astype(np.float32))
    assert c["ok"] and c["speech_sec"] >= 4
    assert np.abs(c["evidence"]).max() < 2.5 * np.abs(quiet).max()


def test_machines_are_not_mistaken_for_speech(machines):
    rng = np.random.default_rng(1)
    for code, m in machines.items():
        for cause in [None] + D.CAUSES:
            x = D.make_clip(code, m["kind"], m["hall"], 10, rng, cause, 1.0)
            assert not A.speech_segments(x).any(), (code, cause)


def test_background_subtraction_keeps_the_hum():
    rng = np.random.default_rng(2)
    t = np.arange(A.SR * 6) / A.SR
    hum, noise = 0.1 * np.sin(2 * np.pi * 200 * t), lambda: 0.02 * rng.standard_normal(len(t))
    y = A.remove_background((hum + noise()).astype(np.float32), noise().astype(np.float32))
    mid = slice(A.SR, -A.SR)
    assert np.std(y[mid]) > 0.85 * np.std(hum)                       # hum survives
    assert np.std((y - hum)[mid]) < 0.6 * np.std(noise())            # noise goes down


def test_hall_louder_than_machine_is_refused():
    rng = np.random.default_rng(3)
    c = A.clean_clip((0.05 * rng.standard_normal(80000)).astype(np.float32),
                     (0.05 * rng.standard_normal(80000)).astype(np.float32))
    assert not c["ok"] and "Hall noise hides" in c["messages"][-1]


@pytest.mark.parametrize("x, word", [(np.full(16000, .1), "Too short"), (np.zeros(80000), "Too quiet"),
                                     (np.zeros(0), "Too short")])
def test_bad_recordings_are_refused(x, word):
    c = A.clean_clip(x.astype(np.float32))
    assert not c["ok"] and any(word in m for m in c["messages"])


def test_too_loud_is_reported():
    x = np.clip(3 * np.sin(np.arange(80000) / 5), -1, 1).astype(np.float32)
    assert any("Too loud" in m for m in A.quality_check(x)[1])


# ------------------------------------------------------------ running / silent
def test_timeline_matches_the_truth():
    x, truth = D.shift_recording()
    running = A.on_off_timeline(x)[1]
    assert (running == truth).mean() >= 0.98


def test_timeline_ignores_one_loud_bang():
    x, truth = D.shift_recording()
    x[40 * A.SR: 40 * A.SR + 4000] = 0.99
    assert (A.on_off_timeline(x)[1] == truth).mean() >= 0.97


def test_always_on_and_always_off():
    rng = np.random.default_rng(4)
    off = D.hall_noise("Hall A", 20, rng)
    on = off + D.machine_sound(D.voice("L03", "Loom"), 20, rng)
    room = 20 * np.log10(off.std())
    assert A.on_off_timeline(on, off_level_db=room)[1].all()
    assert not A.on_off_timeline(off, off_level_db=room)[1].any()
    assert len(A.on_off_timeline(np.zeros(0))[1]) == 0


def test_idle_gaps():
    r = np.array([1, 1, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0], bool)
    assert A.idle_gaps(r, 1.0, 3) == [(2, 3), (8, 4)]
    assert A.idle_gaps(r, 1.0, 5) == []
    assert A.idle_gaps(np.zeros(6, bool), 1.0, 5) == [(0, 6)]


def test_fair_utilization():
    u = A.usage_summary(120, 80, planned_min=15, not_worker_min=5)
    assert u["utilization"] == pytest.approx(66.67, abs=.01) and u["fair_utilization"] == pytest.approx(80)
    assert A.usage_summary(0, 0)["fair_utilization"] == 0
