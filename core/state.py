"""Simple JSON storage (works offline - no database server needed)."""
import os
import json
import datetime as dt
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "data")
STATE_PATH = os.path.join(DATA, "state.json")


def now():
    return dt.datetime.now().strftime("%Y-%m-%d %H:%M")


def ago(**kw):
    return (dt.datetime.now() - dt.timedelta(**kw)).strftime("%Y-%m-%d %H:%M")


def _simulated_days(code, health, days=14):
    """Made-up daily health readings that end at today's value. Kept apart from 'history',
    which holds real checks only, so simulated numbers can never count as evidence."""
    rng = np.random.default_rng(sum(map(ord, code)) * 31)
    start = health if health > 60 else 93
    y = start + rng.normal(0, 2.0, days + 1)
    if health <= 60:                                   # problem machines slide down at the end
        n = 6 if health > 30 else 3
        y[-n:] = np.linspace(y[-n - 1], health, n + 1)[1:] + np.r_[rng.normal(0, 1.5, n - 1), 0]
    y[-1] = health
    return [{"time": ago(days=days - i), "health": int(np.clip(round(v), 5, 99))} for i, v in enumerate(y)]


def trend(m):
    """Simulated days first, then every real check."""
    return ([{**p, "data": "simulated"} for p in m.get("sim_history", [])]
            + [{"time": p["time"], "health": p["health"], "data": "simulated" if p.get("simulated") else "measured"} for p in m["history"]])


def _initial():
    """20 machines. Their starting status is SIMULATED so the floor map looks
    like a real factory; every real check you run replaces it."""
    rng = np.random.default_rng(7)
    machines = {}
    layout = [("Loom", 12, "Hall A"), ("Loom", 4, "Hall B"), ("Pump", 2, "Utility"), ("Compressor", 1, "Utility"), ("Fan", 1, "Hall B")]
    i = 0
    for kind, count, hall in layout:
        for k in range(1, count + 1):
            i += 1
            code = f"{kind[0]}{i:02d}"
            h = int(rng.integers(82, 99))
            machines[code] = {"name": f"{kind} {k:02d}" if kind != "Loom" else f"Loom {i:02d}",
                              "kind": kind, "hall": hall, "health": h, "status": "Healthy",
                              "since": None, "cause": None, "last_check": "simulated",
                              "simulated": True, "history": []}
    # two machines that need attention, so the demo has something to show
    machines["L07"].update(health=48, status="Warning", since=ago(days=2, hours=5), cause="bearing")
    machines["P17"].update(health=22, status="Fault", since=ago(hours=3, minutes=40), cause="imbalance")
    for code, m in machines.items():
        m["sim_history"] = _simulated_days(code, m["health"])
    add_real_pump(machines)
    return {"machines": machines, "voice_logs": [], "repairs": [], "active_repairs": {}, "worker_sessions": [],
            "settings": {"breakdown_cost": 200000, "engineer": "Imran", "factory": "Al-Noor Textile Mills, Faisalabad"}}


REAL_PUMP_META = os.path.join(ROOT, "models", "real_pump_p21_meta.json")


def add_real_pump(machines):
    """Machine P21 is judged by an AI trained on REAL pump recordings (DCASE 2020, made by
    tools/make_real_pump.py). It starts from one real check: a real normal recording it never heard."""
    if not os.path.exists(REAL_PUMP_META) or "P21" in machines:
        return
    with open(REAL_PUMP_META) as fh:
        start = json.load(fh)["start"]
    machines["P21"] = {"name": "Pump 03 (real)", "kind": "Pump", "hall": "Utility", "health": start["health"],
                       "status": start["status"], "since": None, "cause": None, "last_check": now(),
                       "simulated": False, "real_recordings": True, "sim_history": [],
                       "history": [{"time": now(), "score": start["score"], "index": start["index"],
                                    "health": start["health"], "status": start["status"], "cause": None,
                                    "source": "real recording (DCASE)", "clip": None, "synthetic": False,
                                    "simulated": False}]}


def load():
    if not os.path.exists(STATE_PATH):
        s = _initial()
        save(s)
        return s
    with open(STATE_PATH) as fh:
        s = json.load(fh)
    s.setdefault("active_repairs", {})
    for code, m in s["machines"].items():              # file saved by an older version of the app
        m.setdefault("sim_history", _simulated_days(code, m["health"]) if m.get("simulated") else [])
    return s


def save(s):
    os.makedirs(os.path.dirname(STATE_PATH), exist_ok=True)
    tmp = STATE_PATH + ".tmp"
    with open(tmp, "w") as fh:
        json.dump(s, fh, indent=1, default=float)
    os.replace(tmp, STATE_PATH)


def reset():
    if os.path.exists(STATE_PATH):
        os.remove(STATE_PATH)
    return load()


def record_check(s, code, result, source="walk-around", clip=None, simulated=False):
    """Save one check. result comes from core.check.check_clip.
    simulated=True when the sound was a demo clip: it stays labelled that way everywhere."""
    m = s["machines"][code]
    health, status, cause = result["health"], result["status"], result["cause"]
    if status != "Healthy" and (m["status"] == "Healthy" or not m.get("since")):
        m["since"] = now()
    if status == "Healthy":
        m["since"] = None
    m.update(health=health, status=status, cause=cause if status != "Healthy" else None,
             last_check=now(), simulated=bool(simulated))
    entry = {"time": now(), "score": result["score"], "index": result["index"], "health": health,
             "status": status, "cause": cause, "source": source, "clip": clip, "synthetic": result["synthetic"],
             "simulated": bool(simulated)}
    m["history"].append(entry)
    save(s)
    return entry


def before_repair(s, code):
    """The 'before' recording for a repair: the machine's latest real check, if it was abnormal.
    Kept on disk, so it survives closing the browser."""
    h = s["machines"][code]["history"]
    return h[-1] if h and h[-1]["status"] != "Healthy" else None


def timeline(s, code):
    """Everything that happened to one machine, newest first: checks, repairs and spoken notes."""
    m = s["machines"][code]
    rows = [(h["time"], "Check", f"{h['status']}, health {h['health']}" + (", simulated clip" if h.get("simulated") else "")) for h in m["history"]]
    rows += [(r["time"], "Repair", f"{r['technician']}: " + ("proven by sound" if counts_as_saving(r) else "not proven")
              + (f", parts: {', '.join(r['parts'])}" if r.get("parts") else "")) for r in s["repairs"] if r["code"] == code]
    rows += [(v["time"], "Note", f"{v['technician']}: {v['note']}") for v in s["voice_logs"] if v.get("code") == code]
    return sorted(rows, key=lambda r: r[0], reverse=True)


def counts_as_saving(repair):
    """A repair counts only if sound proved it: abnormal BEFORE, healthy AFTER."""
    return bool(repair.get("verified") and repair.get("health_before") is not None
                and repair.get("health_after") is not None)


def savings(s):
    """(number of proven repairs, estimated rupees saved)"""
    n = sum(counts_as_saving(r) for r in s["repairs"])
    return n, n * s["settings"]["breakdown_cost"]
