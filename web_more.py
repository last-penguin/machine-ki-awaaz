"""
What the new app's other pages ask the server: Voice Log, Machine Usage, Shift Report, Record Dataset,
Train AI and Settings. Plain functions that take and return dicts, like web_api.py. The work itself
is the same core/ and ui/ code the classic app uses, so both apps give the same answers.
"""
import base64
import datetime as dt
import json
import os
import threading
import time
import uuid

from core import audio as A
from core import model as M
from core import state as S
from web_api import LOCK, PENDING, Problem, machine, plain


def _wav(body):
    try:
        return base64.b64decode(body.get("data") or "")
    except Exception:
        raise Problem("cannot_open")


# ------------------------------------------------------------------ voice maintenance log
def _voice_ready():
    try:
        from core import asr
        return bool(asr.available())
    except Exception:
        return False


def log_view(q):
    s = S.load()
    code = q.get("code")
    rows = []
    if code in s["machines"]:
        rows = [{"time": t, "type": k, "details": d} for t, k, d in S.timeline(s, code)]
    notes = [v for v in s["voice_logs"]][-12:][::-1]
    return {"voice": _voice_ready(), "history": rows, "notes": notes}


def log_parse(body):
    """Which machine and which work a typed or spoken note mentions."""
    from core import asr
    text = (body.get("text") or "").strip()
    ms = S.load()["machines"]
    return {"machine": asr.find_machine(text, ms) if text else None, "work": asr.find_work(text) if text else []}


def log_listen(body):
    """Spoken note -> text. The voice itself is never stored, only the text."""
    from core import asr
    if not _voice_ready():
        raise Problem("no_voice")
    lang = "en" if body.get("lang") == "en" else "ur"
    wav = _wav(body)
    if not asr.voice_is_clear(wav):
        return {"text": "", "noisy": True, "machine": None, "work": []}
    text, _ = asr.transcribe(wav, language=lang, prompt=asr.LOG_PROMPT[lang])
    return {"text": text, "noisy": False, **log_parse({"text": text})}


def log_save(body):
    from core import asr
    note, code, tech = (body.get("text") or "").strip()[:500], body.get("code"), (body.get("technician") or "").strip()[:40]
    if not note or not tech:
        raise Problem("need_note")
    m = machine(code)
    with LOCK:
        s = S.load()
        s["voice_logs"].append({"time": S.now(), "technician": tech, "machine": m["name"], "code": code,
                                "note": note, "work": asr.find_work(note), "spoken": bool(body.get("spoken"))})
        S.save(s)
    return log_view({"code": code})


# ------------------------------------------------------------------ machine usage and idle time
REASONS = {          # key -> (label kept in the saved record, who it counts against)
    "break": ("Planned break (chai, namaz, khana)", "Planned"),
    "material_change": ("Material change (yarn / beam tabdeeli)", "Planned"),
    "no_material": ("No material (maal nahi aaya)", "Not worker's fault"),
    "broken": ("Machine broken (machine kharab)", "Not worker's fault"),
    "none": ("No reason (koi wajah nahi)", "No reason"),
}
SHIFTS = {}          # id -> the loudness of one analysed shift recording


def usage_analyse(body):
    """Loudness of every second of a shift recording. Only loudness: no words, nothing stored."""
    if body.get("demo"):
        from ui.sound import demo_clips
        with open(demo_clips()[0], "rb") as fh:
            data, name, simulated = fh.read(), "demo.wav", True
    else:
        data, name, simulated = _wav(body), body.get("name") or "shift.wav", False
    try:
        db = A.loudness_of_file(data, name)
    except Exception:
        raise Problem("cannot_open")
    if len(db) < 10:
        raise Problem("too_short")
    unit = 1.0 if simulated else 1 / 60          # the demo squeezes 2 hours into 2 minutes: 1 s = 1 min
    two = bool(A.has_two_levels(db))
    sid = uuid.uuid4().hex[:12]
    SHIFTS[sid] = {"db": db, "unit": unit, "simulated": simulated, "two": two, "t": time.time()}
    for k in [k for k, v in SHIFTS.items() if time.time() - v["t"] > 6 * 3600]:
        SHIFTS.pop(k, None)
    return {"id": sid, "minutes": round(len(db) * unit, 1), "two_levels": two, "simulated": simulated}


def _shift(body):
    from ui.usage_page import minutes_by_kind, segments
    sh = SHIFTS.get(body.get("id"))
    if sh is None:
        raise Problem("shift_gone")
    if sh["two"]:
        running = A.running_from_loudness(sh["db"])[1]
    elif body.get("assume") in ("running", "off"):
        running = [body["assume"] == "running"] * len(sh["db"])
    else:
        return sh, None
    min_gap = max(1, min(60, int(body.get("min_gap") or 5)))
    gaps = A.idle_gaps(running, sh["unit"], min_gap)
    reasons = list(body.get("reasons") or [])
    reasons += [None] * (len(gaps) - len(reasons))
    kinds = [REASONS[r][1] if r in REASONS else "Reason not chosen" for r in reasons[:len(gaps)]]
    segs = segments(running, sh["unit"], gaps, kinds)
    t = minutes_by_kind(segs)
    total = len(running) * sh["unit"]
    use = A.usage_summary(total, t["Running"], t["Planned"], t["Not worker's fault"])
    return sh, {"gaps": [{"start": round(g0, 2), "minutes": round(n, 1), "reason": r, "counts_as": k}
                         for (g0, n), r, k in zip(gaps, reasons, kinds)],
                "segments": [[round(a, 2), round(b, 2), k] for a, b, k in segs],
                "minutes": {k: round(v, 1) for k, v in t.items()}, "total": round(total, 1),
                "utilization": round(use["utilization"]), "fair_utilization": round(use["fair_utilization"])}


def usage_summary(body):
    sh, out = _shift(body)
    return plain({"needs_answer": out is None, "simulated": sh["simulated"], **(out or {})})


def _clock(start, minutes):
    try:
        h, m = (int(x) for x in (start or "08:00").split(":")[:2])
    except ValueError:
        h, m = 8, 0
    return (dt.datetime.combine(dt.date.today(), dt.time(h % 24, m % 60)) + dt.timedelta(minutes=minutes)).strftime("%I:%M %p")


def usage_save(body):
    worker, code = (body.get("worker") or "").strip()[:40], body.get("code")
    if not worker:
        raise Problem("need_worker")
    m = machine(code)
    sh, out = _shift(body)
    if out is None:
        raise Problem("needs_answer")
    t = out["minutes"]
    rows = [{"from": _clock(body.get("start"), g["start"]), "minutes": g["minutes"],
             "reason": REASONS[g["reason"]][0] if g["reason"] in REASONS else None, "counts_as": g["counts_as"]} for g in out["gaps"]]
    with LOCK:
        s = S.load()
        s["worker_sessions"].append({
            "date": S.now(), "worker": worker, "machine": m["name"], "code": code, "shift_min": out["total"],
            "run_min": t["Running"], "utilization": out["utilization"], "fair_utilization": out["fair_utilization"],
            "planned_min": t["Planned"], "not_worker_fault_min": t["Not worker's fault"], "wasted_min": t["No reason"],
            "unknown_min": t["Reason not chosen"], "stops": rows, "simulated": sh["simulated"]})
        S.save(s)
    return usage_list({})


def usage_list(q):
    return {"shifts": S.load()["worker_sessions"][::-1][:30]}


# ------------------------------------------------------------------ end-of-shift report
def report(q):
    from ui.report_page import build, spoken
    s = S.load()
    reps = [{**{k: r.get(k) for k in ("time", "machine", "code", "technician", "health_before", "health_after", "simulated")},
             "proven": S.counts_as_saving(r)} for r in s["repairs"]][::-1]
    n, rupees = S.savings(s)
    return {"text": build(s), "speech": list(spoken(s)), "repairs": reps, "proven": n, "savings": rupees,
            "factory": s["settings"]["factory"]}


# ------------------------------------------------------------------ record dataset
KINDS = {"normal": 25, "abnormal": 10, "background": 1}          # how many clips to aim for


def _set_name(text):
    from ui.train_page import clean_name
    n = clean_name(text or "")
    if not n or n in ("demo_clips", "evidence", "backgrounds"):
        raise Problem("bad_set_name")
    return n


def datasets_view(q):
    from ui.train_page import datasets
    names = sorted(set(datasets()) | ({q["set"]} if q.get("set") else set()))
    out = []
    for n in names:
        try:
            n = _set_name(n)
        except Problem:
            continue
        root = os.path.join(S.DATA, n)
        files = {k: M.list_wavs(os.path.join(root, k)) for k in KINDS}
        out.append({"name": n, "counts": {k: len(v) for k, v in files.items()},
                    "last": {k: os.path.basename(v[-1]) for k, v in files.items() if v}})
    return {"sets": out, "goals": KINDS, "min_normal": M.MIN_NORMAL}


def record_add(body):
    """One clip into a set. Speech is removed and the clip is quality-checked first."""
    from ui.record_page import keep
    name, kind = _set_name(body.get("set")), body.get("kind")
    if kind not in KINDS:
        raise Problem("bad_kind")
    try:
        x = A.load_any(_wav(body), body.get("name") or "clip.wav")
    except Problem:
        raise
    except Exception:
        raise Problem("cannot_open")
    ok, msgs = keep(x, os.path.join(S.DATA, name, kind), kind)
    return {"ok": bool(ok), "messages": [str(m) for m in msgs], **datasets_view({"set": name})}


def record_delete_last(body):
    name, kind = _set_name(body.get("set")), body.get("kind")
    if kind not in KINDS:
        raise Problem("bad_kind")
    files = M.list_wavs(os.path.join(S.DATA, name, kind))
    if files:
        os.remove(files[-1])
    return datasets_view({"set": name})


def dataset_clip(set_name, kind, file):
    """Path of one recorded clip, only inside data/<set>/<kind>/."""
    try:
        name = _set_name(set_name)
    except Problem:
        return None
    if kind not in KINDS or os.path.basename(file or "") != file or not file.endswith(".wav"):
        return None
    p = os.path.join(S.DATA, name, kind, file)
    return p if os.path.isfile(p) else None


# ------------------------------------------------------------------ train AI
JOB = {"running": False}


def _results():
    out = {}
    for n in M.MachineModel.available():
        p = os.path.join(M.MODEL_DIR, f"{n}_metrics.json")
        if os.path.exists(p):
            with open(p) as fh:
                out[n] = json.load(fh)
    return out


def train_view(q):
    res = _results()
    order = sorted(res, key=lambda n: (res[n].get("synthetic", False), n))
    return plain({"results": res, "order": order, "job": dict(JOB), **datasets_view({})})


def train_start(body):
    from ui.train_page import clean_name, train
    code = body.get("code")
    m = machine(code)
    if body.get("folder"):
        root = os.path.expanduser(str(body["folder"]).strip().strip("'\""))
        if not os.path.isdir(os.path.join(root, "normal")):
            raise Problem("no_normal_folder")
        name = clean_name("_".join([p for p in root.split(os.sep) if p][-2:]))
    else:
        name = _set_name(body.get("set"))
        root = os.path.join(S.DATA, name)
    normal, abnormal, background = (M.list_wavs(os.path.join(root, k)) for k in ("normal", "abnormal", "background"))
    if len(normal) < M.MIN_NORMAL:
        raise Problem("need_normal")
    with LOCK:
        if JOB.get("running"):
            raise Problem("busy")
        JOB.clear()
        JOB.update(running=True, progress=0.0, text="", name=name, code=code, error=None, done=False)

    def work():
        try:
            train(name, code, m["kind"], normal, abnormal, background,
                  progress=lambda p, t: JOB.update(progress=float(min(max(p, 0.0), 1.0)), text=str(t)))
            JOB.update(done=True, progress=1.0)
        except Exception as e:                       # shown on the page in plain words
            JOB.update(error=str(e))
        finally:
            JOB["running"] = False
    threading.Thread(target=work, daemon=True).start()
    return {"job": dict(JOB)}


def train_status(q):
    return {"job": dict(JOB)}


def train_remove(body):
    from ui.train_page import remove_model
    res = _results()
    name = body.get("name")
    if name not in res or res[name].get("synthetic"):
        raise Problem("cannot_remove")
    remove_model(name, res[name].get("machines", []))
    return train_view({})


# ------------------------------------------------------------------ settings
def settings_view(q):
    from web_api import phone_address
    s = S.load()
    return {"settings": s["settings"], "address": phone_address(),
            "counts": {"checks": sum(len(m["history"]) for m in s["machines"].values()), "repairs": len(s["repairs"]),
                       "notes": len(s["voice_logs"]), "shifts": len(s["worker_sessions"])}}


def settings_save(body):
    with LOCK:
        s = S.load()
        try:
            cost = int(body.get("breakdown_cost") or s["settings"]["breakdown_cost"])
        except (TypeError, ValueError):
            raise Problem("bad_cost")
        s["settings"].update(factory=(body.get("factory") or "").strip()[:60] or s["settings"]["factory"],
                             breakdown_cost=max(10000, min(10_000_000, cost)),
                             engineer=(body.get("engineer") or "").strip()[:40] or s["settings"].get("engineer", "Imran"))
        S.save(s)
    return settings_view({})


def reset(body):
    """Fresh demo factory. Factory settings, trained models and recorded sets stay."""
    if body.get("confirm") is not True:
        raise Problem("confirm")
    with LOCK:
        keep = S.load()["settings"]
        s = S.reset()
        s["settings"] = keep
        S.save(s)
        PENDING.clear()
    return settings_view({})
