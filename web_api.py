"""
What the new app's Check and Repair pages ask the server. Plain functions that take and return
dicts, so they can be tested without a browser. The audio and AI work is the same core/ code
the classic app uses, so both apps always give the same answer for the same sound.
"""
import base64
import datetime as dt
import glob
import os
import threading
import time
import uuid

import numpy as np

from core import audio as A
from core import qr
from core import repair as R
from core import state as S
from core.check import alarm_level, check_clip, combine, noise_meter, repair_worked
from core.model import MODEL_DIR, MachineModel, train_demo_models
from ui.words import REPAIR_BAD, REPAIR_OK, alert, spoken_name

LOCK = threading.RLock()                 # one change to data/state.json at a time
PENDING = {}                             # checks heard but not saved yet: id -> what to save
MAX_CLIPS = 3
WEB_PORT, PHONE_WEB_PORT = 8600, 8601
CERT = os.path.join(S.ROOT, ".phone", "cert.pem"), os.path.join(S.ROOT, ".phone", "key.pem")


class Problem(Exception):
    """A request the app should explain to the user (shown on screen, not a crash)."""


# ------------------------------------------------------------------ models
_models = {"stamp": None, "list": []}


def models():
    """All AI models, reloaded when one is retrained. The first run makes the demo models (1 to 2 minutes)."""
    with LOCK:
        machines = S.load()["machines"]
        stamp = lambda: tuple((n, os.path.getmtime(os.path.join(MODEL_DIR, f"{n}.joblib"))) for n in MachineModel.available())
        if _models["stamp"] != stamp():
            _models["list"] = [m for m in map(MachineModel.load, MachineModel.available()) if m is not None]
            _models["stamp"] = stamp()
        if not {m["kind"] for m in machines.values()} <= {m.kind for m in _models["list"] if m.synthetic}:
            train_demo_models(machines)
            _models["stamp"] = None
            return models()
        if not os.path.exists(os.path.join(S.DATA, "demo_clips", "shift_on_off.wav")):
            from core.demo_data import write_demo_clips
            write_demo_clips(S.DATA, machines)
        return _models["list"]


# ------------------------------------------------------------------ small helpers
def plain(v):
    """numpy -> JSON-friendly values."""
    if isinstance(v, dict):
        return {k: plain(x) for k, x in v.items()}
    if isinstance(v, (list, tuple)):
        return [plain(x) for x in v]
    if isinstance(v, np.ndarray):
        return plain(v.tolist())
    if isinstance(v, np.generic):
        return v.item()
    if isinstance(v, float) and not np.isfinite(v):
        return None
    return v


def machine(code):
    ms = S.load()["machines"]
    if code not in ms:
        raise Problem("unknown_machine")
    return ms[code]


def demo_clips(code):
    return [os.path.basename(p) for p in sorted(glob.glob(os.path.join(S.DATA, "demo_clips", code, "*.wav")))]


def _sound(code, item):
    """One clip from the browser. Returns (sound, source). A demo clip is read here by name only,
    and a file whose name says 'simulated' (the ready-made samples) is marked simulated too."""
    if item.get("demo"):
        name = os.path.basename(item["demo"])
        path = os.path.join(S.DATA, "demo_clips", code, name)
        if name not in demo_clips(code):
            raise Problem("no_such_demo")
        return A.load_audio(path), "real recording" if "real" in name else "simulated clip"
    try:
        x = A.load_any(base64.b64decode(item["data"]), item.get("name") or "clip.wav")
    except Exception:
        raise Problem("cannot_open")
    simulated = "simulated" in (item.get("name") or "").lower()
    return x, "simulated clip" if simulated else item.get("source", "recorded")


def demo_path(code, name):
    name = os.path.basename(name or "")
    return os.path.join(S.DATA, "demo_clips", code, name) if code and name in demo_clips(code) else None


def picture(x, frames=220):
    """Spectrogram for the screen: 64 bands x up to 220 time steps, 0 (quiet) to 255 (loud)."""
    M = A.log_mel(x)
    n = M.shape[1]
    if n > frames:
        edges = np.linspace(0, n, frames + 1).astype(int)
        M = np.stack([M[:, a:b].mean(axis=1) for a, b in zip(edges[:-1], edges[1:])], axis=1)
    top = np.percentile(M, 99.5)
    q = np.clip((M - (top - 60)) / 60, 0, 1) * 255
    return {"bands": int(M.shape[0]), "frames": int(M.shape[1]), "seconds": round(len(x) / A.SR, 1),
            "values": q.round().astype(int).ravel().tolist()}


def _judge(code, items, background=None):
    """Check 1 to 3 clips of one machine. Returns (answer for the screen, what to save)."""
    m = machine(code)
    if not 1 <= len(items) <= MAX_CLIPS:
        raise Problem("one_to_three")
    ms = models()
    heard, results, keep = [], [], []
    for item in items:
        x, source = _sound(code, item)
        clean, r = check_clip(ms, x, code, m, background)
        level, share = noise_meter(clean)
        heard.append({"ok": r is not None, "messages": clean["messages"], "noise": level,
                      "audible_share": share, "source": source, "seconds": round(len(x) / A.SR, 1),
                      "speech_removed_sec": clean.get("speech_sec", 0),
                      **({k: r[k] for k in ("health", "status", "index")} if r else {})})
        if r is not None:
            results.append(r)
            keep.append((clean, r, source))
    answer = {"code": code, "clips": heard, "result": None}
    if not results:
        return answer, None
    best = combine(results)
    clean, r, source = min(keep, key=lambda k: abs(k[1]["index"] - best["index"]))   # the clip that decided
    simulated = all(k[2] == "simulated clip" for k in keep)
    pid = uuid.uuid4().hex
    save = {"code": code, "result": best, "evidence": clean["evidence"], "simulated": simulated, "time": time.time()}
    answer.update(id=pid, simulated=simulated, speech=alert(m, best["status"], best["cause"]), freqs=A.mel_center_freqs(), picture=picture(clean["evidence"]),
                  result={k: best[k] for k in ("health", "status", "index", "cause", "synthetic", "own_baseline", "diff", "clips")})
    return answer, (pid, save)


def _remember(pending):
    if pending:
        pid, save = pending
        with LOCK:
            for k in [k for k, v in PENDING.items() if time.time() - v["time"] > 3600]:
                del PENDING[k]                 # forget checks nobody saved within an hour
            PENDING[pid] = save


def save_evidence(code, x):
    folder = os.path.join(S.DATA, "evidence")
    os.makedirs(folder, exist_ok=True)
    name = f"{code}_{dt.datetime.now():%Y%m%d_%H%M%S}_{uuid.uuid4().hex[:4]}.wav"
    with open(os.path.join(folder, name), "wb") as fh:
        fh.write(A.to_wav_bytes(x))
    return name


def evidence_path(name):
    """A saved clip, or None. Only plain file names inside data/evidence."""
    name = os.path.basename(name or "")
    p = os.path.join(S.DATA, "evidence", name)
    return p if name.endswith(".wav") and os.path.isfile(p) else None


# ------------------------------------------------------------------ walk-around check
def machine_info(code):
    """The machine, its saved checks and its demo clips, for the Check page."""
    m = machine(code)
    s = S.load()
    bg = os.path.exists(os.path.join(S.DATA, "backgrounds", f"{code}.wav"))
    hall_bg = os.path.exists(os.path.join(S.DATA, "backgrounds", f"{m['hall']}.wav"))
    return plain({
        "code": code, "name": m["name"], "kind": m["kind"], "hall": m["hall"], "health": m["health"],
        "status": m["status"], "cause": m.get("cause"), "simulated": bool(m.get("simulated")),
        "alarm": alarm_level(m["history"]) if m["history"] else None,
        "history": [{k: h.get(k) for k in ("time", "health", "status", "cause", "source", "clip", "simulated")}
                    for h in m["history"][-8:]][::-1],
        "demo_clips": demo_clips(code), "background": "machine" if bg else "hall" if hall_bg else None,
        "active_repair": code in s["active_repairs"],
    })


def check(body):
    answer, pending = _judge(body.get("code"), body.get("clips") or [])
    _remember(pending)
    return plain(answer)


def save_check(body):
    with LOCK:
        p = PENDING.pop(body.get("id"), None)
        if p is None:
            raise Problem("already_saved")
        s = S.load()
        entry = S.record_check(s, p["code"], p["result"], source=f"walk-around ({p['result']['clips']} clip"
                               + ("s)" if p["result"]["clips"] > 1 else ")"),
                               clip=save_evidence(p["code"], p["evidence"]), simulated=p["simulated"])
        return plain({"saved": entry, "alarm": alarm_level(s["machines"][p["code"]]["history"])})


def background(body):
    """Today's hall sound with this machine OFF. Saved for this machine, so the check after a repair uses it too."""
    code = body.get("code")
    machine(code)
    x, _ = _sound(code, body)
    x = A.remove_speech(x)[0]
    if len(x) < A.SR:
        raise Problem("background_short")
    folder = os.path.join(S.DATA, "backgrounds")
    os.makedirs(folder, exist_ok=True)
    with open(os.path.join(folder, f"{code}.wav"), "wb") as fh:
        fh.write(A.to_wav_bytes(x))
    return {"saved": True, "seconds": round(len(x) / A.SR, 1)}


def phone_address():
    """Where a phone on the same Wi-Fi opens the app. The microphone needs https (start_phone.command)."""
    ip = qr.lan_ip()
    if not ip:
        return {"base": f"http://localhost:{WEB_PORT}", "mic": False, "wifi": False}
    made_for = open(os.path.join(S.ROOT, ".phone", "ip")).read().strip() if os.path.exists(os.path.join(S.ROOT, ".phone", "ip")) else ""
    if all(map(os.path.exists, CERT)) and made_for == ip:       # a certificate for today's Wi-Fi address
        return {"base": f"https://{ip}:{PHONE_WEB_PORT}", "mic": True, "wifi": True}
    return {"base": f"http://{ip}:{WEB_PORT}", "mic": False, "wifi": True}


def qr_png(code):
    machine(code)
    return qr.png(qr.qr_image(f"{phone_address()['base']}/#/check/{code}", 8))


def qr_sheet():
    """A4 labels to print. Each QR opens this app's Check page with the machine chosen."""
    s = S.load()
    old = qr.machine_url
    qr.machine_url = lambda base, code: f"{base}/#/check/{code}"
    try:
        return qr.label_sheet(s["machines"], phone_address()["base"], s["settings"]["factory"])
    finally:
        qr.machine_url = old


# ------------------------------------------------------------------ repair assistant
def repair_view(code):
    s = S.load()
    m = machine(code)
    r = s["active_repairs"].get(code)
    before = S.before_repair(s, code)
    view = {"code": code, "name": m["name"], "kind": m["kind"], "hall": m["hall"], "status": m["status"],
            "health": m["health"], "cause": m.get("cause"), "since": m.get("since"), "simulated": bool(m.get("simulated")),
            "before": before, "engineer": s["settings"].get("engineer", "Imran"),
            "guides": R.GUIDES, "safety": R.SAFETY, "power_on": R.POWER_ON, "active": None,
            "voice": _voice_ready(), "demo_clips": demo_clips(code), "savings": dict(zip(("proven", "rupees"), S.savings(s))),
            "history": [{k: x.get(k) for k in ("time", "machine", "technician", "health_before", "health_after",
                                               "verified", "minutes", "parts", "simulated")}
                        for x in s["repairs"] if x["code"] == code][-5:][::-1]}
    if r:
        view["active"] = {**r, "step_seconds": round(R.step_seconds(r), 1), "paused": R.is_paused(r),
                          "total_minutes": R.total_minutes(r), "rounds": 1 + len(r.get("earlier_rounds", []))}
    return plain(view)


def _voice_ready():
    try:
        from core import asr
        return bool(asr.available())
    except Exception:
        return False


ACTIONS = {
    "begin": lambda r, b: R.begin(r, bool(b.get("power")), bool(b.get("tag"))),
    "next": lambda r, b: R.next_step(r),
    "back": lambda r, b: R.previous_step(r),
    "pause": lambda r, b: R.toggle_pause(r),
    "power_on": lambda r, b: R.power_restored(r, bool(b.get("clear"))),
    "work_again": lambda r, b: R.work_again(r),
    "help": lambda r, b: r["help"].append({"time": S.now(), "stage": r["stage"], "step": r["step"] + 1}),
}


def repair_action(body):
    code, action = body.get("code"), body.get("action")
    with LOCK:
        s = S.load()
        m = machine(code)
        if action == "start":
            tech = (body.get("technician") or "").strip()[:40]
            cause = body.get("cause") if body.get("cause") in R.GUIDES else (m.get("cause") or "general")
            if not tech:
                raise Problem("need_name")
            s["active_repairs"][code] = R.new_session(code, cause, tech, S.before_repair(s, code))
        elif action == "cancel":
            s["active_repairs"].pop(code, None)
        elif action in ACTIONS:
            r = s["active_repairs"].get(code)
            if r is None:
                raise Problem("no_repair")
            ACTIONS[action](r, body)
        else:
            raise Problem("unknown_action")
        S.save(s)
    return repair_view(code)


def repair_verify(body):
    """The 'after' recording, measured exactly like the check before the repair."""
    code = body.get("code")
    r = S.load()["active_repairs"].get(code)
    if r is None or r["stage"] != "verify":
        raise Problem("no_repair")
    answer, pending = _judge(code, body.get("clips") or [])
    if pending:
        _remember(pending)
        ok, why = repair_worked(r["before"], answer["result"])
        n = spoken_name(machine(code))
        speech = ([f"{n[0]}. {REPAIR_OK[0]}", f"{n[1]}۔ {REPAIR_OK[1]}", f"{n[2]}। {REPAIR_OK[2]}"]
                  if answer["result"]["status"] == "Healthy" else list(REPAIR_BAD))
        answer.update(verified=ok, reason=why, before=r["before"], before_diff=_before_diff(code, r["before"]), speech=speech)
    return plain(answer)


def _before_diff(code, before):
    p = evidence_path((before or {}).get("clip"))
    if not p:
        return None
    _, again = check_clip(models(), A.load_audio(p), code, machine(code))
    return again["diff"] if again else None


def repair_save(body):
    code = body.get("code")
    with LOCK:
        p = PENDING.pop(body.get("id"), None)
        s = S.load()
        r = s["active_repairs"].get(code)
        if p is None or r is None or p["code"] != code:
            raise Problem("already_saved")
        m = s["machines"][code]
        before, now = r["before"], p["result"]
        ok, _ = repair_worked(before, now)
        S.record_check(s, code, now, source="after repair", clip=save_evidence(code, p["evidence"]), simulated=p["simulated"])
        parts = [str(x)[:40] for x in (body.get("parts") or [])][:12]
        s["repairs"].append({
            "time": S.now(), "machine": m["name"], "code": code, "cause": r["cause"], "technician": r["technician"],
            "minutes": R.total_minutes(r), "step_seconds": r["times"], "parts": parts, "note": (body.get("note") or "").strip()[:300],
            "health_before": before["health"] if before else None, "health_after": now["health"], "verified": bool(ok),
            "help_calls": len(r["help"]), "rounds": 1 + len(r.get("earlier_rounds", [])),
            "simulated": p["simulated"] or bool(before and before.get("simulated"))})
        s["active_repairs"].pop(code, None)
        S.save(s)
        n, rupees = S.savings(s)
    return {"verified": bool(ok), "proven": n, "rupees": rupees, "simulated": s["repairs"][-1]["simulated"]}


def voice_command(body):
    """Spoken command (agla, dobara, ruko, madad, power band kar di) -> one word the page acts on."""
    from core import asr
    if not asr.available():
        raise Problem("no_voice")
    wav = base64.b64decode(body.get("data") or "")
    if not asr.voice_is_clear(wav):
        return {"text": "", "command": None, "noisy": True}
    text, _ = asr.transcribe(wav, language="ur", prompt=asr.COMMAND_PROMPT)
    return {"text": text, "command": asr.command_from(text), "noisy": False}
