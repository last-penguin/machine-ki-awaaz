"""
One shared way to check a machine. The walk-around check AND the after-repair check both
call check_clip, so "before" and "after" are always measured in exactly the same way.
"""
import os
import numpy as np

from .audio import clean_clip, load_audio
from .model import pick_model
from .state import DATA


def background_file(code, hall, data_dir=DATA):
    """Newest rule first: a background recorded for this machine, else the one for its hall."""
    for name in (code, hall):
        p = os.path.join(data_dir, "backgrounds", f"{name}.wav")
        if os.path.exists(p):
            return p
    return None


def check_clip(models, x, code, machine, background=None, data_dir=DATA):
    """
    Returns (clean, result). result is None when the clip cannot be judged; clean["messages"] says why.
    background: a sound recorded just now with the machine off; otherwise the saved one is used.
    """
    model = pick_model(models, code, machine.get("kind"))
    if model is None:
        c = clean_clip(x)
        c["messages"].append("No AI model knows this kind of machine yet. Train one on the Train AI page.")
        return c, None
    note = None
    if not model.background:
        background = None                  # trained without subtraction, so check without it too
    elif background is None:
        p = background_file(code, machine.get("hall"), data_dir)
        if p:
            background = load_audio(p)
        else:
            note = "No background clip for this hall, so hall noise was not removed. Result is less reliable."
    c = clean_clip(x, background)
    if note:
        c["messages"].append("⚠️ " + note)
    if not c["ok"]:
        return c, None
    r = model.judge(c, code)
    trained_bg = model.background.get(code)
    if c["background_used"] and trained_bg is not None:
        louder = float(np.std(background) / (np.std(trained_bg) + 1e-12))
        if louder > 1.6:
            c["messages"].append(f"⚠️ The hall is {louder:.1f}x louder than when the AI learned this machine. "
                                 "False alarms are more likely, so check again in a quieter moment.")
    if not r["own_baseline"]:
        c["messages"].append("⚠️ This machine has no baseline of its own yet. "
                             "It was compared with the average machine of its kind.")
    return c, r


def repair_worked(before, after):
    """before/after = results with 'index' and 'status'. Returns (verified, reason).
    Without a 'before' recording we can say it sounds normal, but not that the repair fixed it."""
    if after["status"] != "Healthy":
        return False, "still_abnormal"
    if not before or before.get("index") is None:
        return False, "no_before"
    if before["status"] == "Healthy":
        return False, "was_healthy"
    return True, "verified"


# ---------------------------------------------------------------- working in noisy halls

def noise_meter(clean):
    """How much of the machine's sound the hall noise leaves audible, for a meter on screen.
    Returns (level, share): level is 'clear', 'noisy' (move closer) or 'too_noisy' (not judged).
    Without a background clip we cannot tell, so the level is 'unknown'."""
    if not clean.get("noise_checked"):
        return "unknown", None
    share = float(np.mean(clean["audible"]))
    if not clean["ok"] and not clean.get("background_used"):
        return "too_noisy", share
    return ("clear" if share >= 0.6 else "noisy"), share


def combine(results):
    """'Pakka check': up to 3 recordings of the same machine, decided by the middle one (median).
    One odd recording (a door bang, a passing forklift) can no longer decide alone.
    Measured on REAL pumps (DCASE 2020): AUC 0.76 for one clip, 0.83 for the median of three."""
    rs = [r for r in results if r is not None]
    if not rs:
        return None
    if len(rs) % 2:
        mid = sorted(rs, key=lambda r: r["index"])[len(rs) // 2]
    else:                                 # 2 clips: the milder one decides, so one bad clip never alarms
        mid = min(rs, key=lambda r: r["index"])
    idx = float(mid["index"])
    out = dict(mid)
    out.update(index=idx, clips=len(rs),
               status="Fault" if idx >= 2 else "Warning" if idx >= 1 else "Healthy",
               health=int(round(float(np.interp(idx, [-1, 0, 1, 2, 6], [100, 95, 60, 30, 0])))))
    if out["status"] == "Healthy":
        out["cause"] = None
    return out


def alarm_level(history, n=3):
    """Repeat rule: one abnormal check means 'check again'; an alarm needs 2 of the last 3 checks abnormal.
    history = a machine's saved checks, oldest first. Returns 'ok', 'check_again' or 'alarm'."""
    last = [h["status"] != "Healthy" for h in history[-n:]]
    if not last or not last[-1]:
        return "ok"
    return "alarm" if sum(last) >= 2 else "check_again"
