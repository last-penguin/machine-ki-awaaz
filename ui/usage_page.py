"""Machine usage and idle time, from loudness alone."""
import datetime as dt
import altair as alt
import numpy as np
import pandas as pd
import streamlit as st

from core import audio as A
from core import state as S
from .sound import DEMO, PHONE_TYPES, RECORD, UPLOAD, demo_clips, record
from .theme import INK2, hero, tiles

# reason -> who it counts against
REASONS = {
    "Planned break (chai, namaz, khana)": "Planned",
    "Material change (yarn / beam tabdeeli)": "Planned",
    "No material (maal nahi aaya)": "Not worker's fault",
    "Machine broken (machine kharab)": "Not worker's fault",
    "No reason (koi wajah nahi)": "No reason",
}
KINDS = ["Running", "Planned", "Not worker's fault", "No reason", "Short pause", "Reason not chosen"]
COLORS = ["#00b894", "#257de0", "#f47230", "#333333", "#d4d4d4", "#a3a3a3"]


@st.cache_data(show_spinner="Measuring loudness...", max_entries=3)
def _loudness(data, name):
    return A.loudness_of_file(data, name)


def _sound():
    """Returns (loudness per second, source)."""
    src = st.segmented_control("Sound from", [UPLOAD, RECORD, DEMO], default=UPLOAD, key="src_shift", label_visibility="collapsed") or UPLOAD
    if src == UPLOAD:
        up = st.file_uploader("Shift recording (leave a phone recording beside the machine)", type=PHONE_TYPES)
        data, name = (up.getvalue(), up.name) if up else (None, None)
    elif src == RECORD:
        data, name = record("shift", 120, hint="Choti recording: machine ko chala kar aur band kar ke dekhein."), "r.wav"
    else:
        st.caption("This shift is **simulated**: 2 hours squeezed into 2 minutes, so 1 second of sound = 1 minute.")
        with open(demo_clips()[0], "rb") as fh:
            data, name = fh.read(), "demo.wav"
    if data is None:
        return None, src
    try:
        return _loudness(data, name), src
    except Exception:
        st.error("Yeh file nahi khul saki. (Could not open this sound file)")
        return None, src


def segments(running, unit, gaps, kinds):
    """Merge seconds into blocks for the timeline: (start minute, end minute, kind)."""
    out, i = [], 0
    long_gap = {round(g[0], 6): k for g, k in zip(gaps, kinds)}
    while i < len(running):
        j = i
        while j < len(running) and running[j] == running[i]:
            j += 1
        out.append((i * unit, j * unit, "Running" if running[i] else long_gap.get(round(i * unit, 6), "Short pause")))
        i = j
    return out


def minutes_by_kind(segs):
    t = dict.fromkeys(KINDS, 0.0)
    for a, b, k in segs:
        t[k] += b - a
    return t


def _chart(segs, t0):
    at = lambda m: t0 + dt.timedelta(minutes=m)
    df = pd.DataFrame([{"from": at(a), "to": at(b), "Kind": k, "Minutes": round(b - a, 1)} for a, b, k in segs])
    used = [k for k in KINDS if k in set(df["Kind"])]
    return alt.Chart(df).mark_bar(height=54, cornerRadius=3, stroke="#fff", strokeWidth=1.5).encode(
        x=alt.X("from:T", title=None, axis=alt.Axis(format="%I:%M %p", grid=False, labelColor=INK2, domainColor="#c2c2c2", tickColor="#c2c2c2", tickCount=8)),
        x2="to:T",
        color=alt.Color("Kind:N", scale=alt.Scale(domain=used, range=[COLORS[KINDS.index(k)] for k in used]),
                        legend=alt.Legend(title=None, orient="top", labelColor=INK2, labelFontSize=13)),
        tooltip=["Kind:N", alt.Tooltip("from:T", format="%I:%M %p", title="From"), alt.Tooltip("to:T", format="%I:%M %p", title="To"), "Minutes:Q"],
    ).properties(height=170).configure_view(strokeWidth=0)


def page():
    s = S.load()
    ms = s["machines"]
    hero("Machine Usage and Idle Time", "Machine kab chali, kab ruki, aur kyun. (When it ran, when it stopped, and why)")
    st.caption(":material/lock: Only the loudness of each second is measured. The recording itself is not stored and no one's words are read.")
    c = st.columns(4)
    code = c[0].selectbox("Machine", list(ms), format_func=lambda k: ms[k]["name"])
    worker = c[1].text_input("Worker name", placeholder="Ahmed")
    start = c[2].time_input("Recording started at", dt.time(8, 0))
    min_gap = c[3].number_input("Ask for a reason after (minutes)", 1, 60, 5)
    db, src = _sound()
    if db is None:
        return
    if len(db) < 10:
        st.warning("Recording bohat choti hai. (Too short, at least 10 seconds are needed)")
        return
    unit = 1.0 if src == DEMO else 1 / 60
    if A.has_two_levels(db):
        running = A.running_from_loudness(db)[1]
    else:
        ans = st.radio("The whole recording is equally loud, so sound alone cannot tell. Was the machine running?",
                       ["It was running", "It was off"], index=None, horizontal=True)
        if ans is None:
            return
        running = np.full(len(db), ans == "It was running")

    gaps = A.idle_gaps(running, unit, min_gap)
    t0 = dt.datetime.combine(dt.date.today(), start)
    holder = st.container()
    st.subheader("Why did it stop?")
    kinds, rows = [], []
    if not gaps:
        st.success(f"Koi lamba waqfa nahi. (No stop longer than {min_gap} minutes)")
    else:
        st.caption("The worker picks the reason. Breaks, missing material and broken machines are never counted against the worker.")
    for k, (g0, length) in enumerate(gaps):
        a, b = t0 + dt.timedelta(minutes=g0), t0 + dt.timedelta(minutes=g0 + length)
        why = st.selectbox(f"{a:%I:%M %p} to {b:%I:%M %p}, {length:.0f} minutes", list(REASONS), index=None,
                           placeholder="Wajah chunein (choose a reason)", key=f"gap_{code}_{src}_{g0:.2f}_{length:.2f}")
        kinds.append(REASONS.get(why, "Reason not chosen"))
        rows.append({"from": f"{a:%I:%M %p}", "minutes": round(length, 1), "reason": why, "counts_as": kinds[-1]})

    segs = segments(running, unit, gaps, kinds)
    t = minutes_by_kind(segs)
    total = len(running) * unit
    use = A.usage_summary(total, t["Running"], t["Planned"], t["Not worker's fault"])
    n = lambda v: f"{v:.0f} min" if v >= 10 or v == 0 else f"{v:.1f} min"
    with holder:
        st.altair_chart(_chart(segs, t0), width="stretch")
        tiles([("Recording", n(total), "total time"), ("Machine ran", n(t["Running"]), "from sound"),
               ("Utilization", f"{use['utilization']:.0f}%", "ran ÷ total time"),
               ("Fair utilization", f"{use['fair_utilization']:.0f}%", "without planned and not-worker stops"),
               ("No reason", n(t["No reason"]), "really wasted")])
    waiting = kinds.count("Reason not chosen")
    if waiting:
        st.info(f"{waiting} stop{'s' if waiting > 1 else ''} still need a reason. Until then they lower the fair utilization.")
    if st.button("Save shift", type="primary", icon=":material/save:", disabled=not worker.strip(),
                 help=None if worker.strip() else "Write the worker's name first"):
        s = S.load()
        s["worker_sessions"].append({
            "date": S.now(), "worker": worker.strip(), "machine": ms[code]["name"], "code": code, "shift_min": round(total, 1),
            "run_min": round(t["Running"], 1), "utilization": round(use["utilization"]), "fair_utilization": round(use["fair_utilization"]),
            "planned_min": round(t["Planned"], 1), "not_worker_fault_min": round(t["Not worker's fault"], 1),
            "wasted_min": round(t["No reason"], 1), "unknown_min": round(t["Reason not chosen"], 1), "stops": rows, "simulated": src == DEMO})
        S.save(s)
        st.success("Shift saved. It will appear in the Shift Report.")
    if S.load()["worker_sessions"]:
        st.subheader("Saved shifts")
        df = pd.DataFrame(S.load()["worker_sessions"])[::-1]
        df["data"] = ["simulated" if v is True else "measured" for v in df["simulated"]]
        st.dataframe(df[["date", "worker", "machine", "shift_min", "run_min", "utilization", "fair_utilization", "planned_min",
                         "not_worker_fault_min", "wasted_min", "data"]].rename(columns=lambda c: c.replace("_", " ").replace(" min", " (min)").capitalize()),
                     hide_index=True)
