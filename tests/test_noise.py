"""Noisy halls: noise meter, 3-recording 'pakka check' and the repeat rule."""
import numpy as np
from core import demo_data as D
from core.audio import clean_clip
from core.check import alarm_level, combine, noise_meter


def r(index, status=None, cause="bearing"):
    return {"index": index, "status": status or ("Fault" if index >= 2 else "Warning" if index >= 1 else "Healthy"),
            "health": 50, "cause": cause}


def test_one_odd_clip_cannot_decide():
    assert combine([r(0.1), r(5.0), r(0.3)])["status"] == "Healthy"      # one bang among normal clips
    assert combine([r(2.5), r(0.2), r(3.0)])["status"] == "Fault"        # two of three say fault
    assert combine([r(0.2), r(3.0)])["status"] == "Healthy"              # two clips: milder one decides


def test_combined_health_agrees_with_status():
    for idx in np.linspace(-1, 6, 30):
        c = combine([r(idx)] * 3)
        assert (c["status"] == "Healthy") == (c["health"] > 60) or c["health"] == 60
        assert c["clips"] == 3


def test_nothing_to_combine():
    assert combine([None, None]) is None


def test_repeat_rule():
    H, W = {"status": "Healthy"}, {"status": "Warning"}
    assert alarm_level([]) == "ok"
    assert alarm_level([H, H, W]) == "check_again"
    assert alarm_level([W, H, W]) == "alarm"
    assert alarm_level([W, W, H]) == "ok"                                # latest check is healthy


def test_noise_meter():
    rng = np.random.default_rng(3)
    x = D.machine_sound(D.voice("L07", "Loom"), 10, rng).astype(np.float32)
    assert noise_meter(clean_clip(x))[0] == "unknown"                    # no background clip
    quiet = 0.001 * rng.standard_normal(5 * 16000).astype(np.float32)
    assert noise_meter(clean_clip(x + quiet[: len(x)] if len(quiet) >= len(x) else x, quiet))[0] == "clear"
    loud = 30 * x.std() * rng.standard_normal(len(x)).astype(np.float32)
    mix = (x + loud) / np.abs(x + loud).max() * 0.5                     # keep it below clipping
    level, share = noise_meter(clean_clip(mix, (loud / np.abs(x + loud).max() * 0.5)[: 5 * 16000]))
    assert level in ("noisy", "too_noisy") and share < 0.6
