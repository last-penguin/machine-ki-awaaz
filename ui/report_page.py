"""End-of-shift report for the owner, in Roman Urdu."""
import datetime as dt
import pandas as pd
import streamlit as st

from core import state as S
from .sound import speak
from .theme import CAUSE, hero, how_long, rupees, whatsapp


def build(s, now=None):
    """The message text. Everything in it comes from saved data."""
    now = now or dt.datetime.now()
    today, ms = now.strftime("%Y-%m-%d"), s["machines"]
    n = {k: sum(m["status"] == k for m in ms.values()) for k in ("Healthy", "Warning", "Fault")}
    out = [f"📋 *{s['settings']['factory']}*", f"Shift report, {now:%d %b %Y, %I:%M %p}", "",
           f"🟢 {n['Healthy']} machinein theek", f"🟡 {n['Warning']} warning", f"🔴 {n['Fault']} fault"]
    bad = sorted((m for m in ms.values() if m["status"] != "Healthy"), key=lambda m: m["health"])
    if bad:
        out += ["", "*Tawajjo chahiye:*"]
        for m in bad:
            t = how_long(m.get("since"), now)
            out.append(f"• {m['name']} ({m['hall']}), health {m['health']}/100" + (f", {t} se" if t and t != "just now" else ""))
            out.append(f"   {CAUSE.get(m.get('cause'), CAUSE[None])[0]}")
    reps = [r for r in s["repairs"] if r["time"].startswith(today)]
    proven = [r for r in reps if S.counts_as_saving(r)]
    out += ["", f"🔧 *Aaj ki repair:* {len(reps)}, awaaz se sabit: {len(proven)}"]
    out += [f"• {r['machine']}: health {r['health_before']} se {r['health_after']} ({r['technician']})" for r in proven]
    ws = [w for w in s["worker_sessions"] if w["date"].startswith(today)]
    if ws:
        total = lambda k: sum(w.get(k, 0) for w in ws)
        avail = total("shift_min") - total("planned_min") - total("not_worker_fault_min")
        out += ["", f"⏱️ *Machine ka waqt:* {total('run_min'):.0f} min chali, {total('shift_min') - total('run_min'):.0f} min ruki",
                f"• Planned: {total('planned_min'):.0f} min", f"• Maal ya kharabi (worker ki ghalti nahi): {total('not_worker_fault_min'):.0f} min",
                f"• Be-wajah: {total('wasted_min'):.0f} min"]
        if total("unknown_min"):
            out.append(f"• Wajah nahi batayi: {total('unknown_min'):.0f} min")
        if avail > 0:
            out.append(f"• Fair utilization: {min(100, 100 * total('run_min') / avail):.0f}%")
    notes = [v for v in s["voice_logs"] if v["time"].startswith(today)]
    if notes:
        out += ["", "📝 *Maintenance notes:*"] + [f"• {v['machine']}: {v['note']}" for v in notes[-5:]]
    cost = s["settings"]["breakdown_cost"]
    out += ["", f"💰 *Andazan bachat aaj:* {rupees(len(proven) * cost)}", f"({len(proven)} sabit repair × {rupees(cost)} fi breakdown)"]
    if any(m.get("simulated") for m in ms.values()) or any(x.get("simulated") for x in reps + ws):
        out += ["", "ℹ️ Is report mein demo (simulated) data shamil hai."]
    return "\n".join(out + ["", "Machine ki Awaaz"])


def spoken(s):
    ms = s["machines"].values()
    h, w, f = (sum(m["status"] == k for m in ms) for k in ("Healthy", "Warning", "Fault"))
    return (f"Aaj {h} machinein theek hain, {w} par warning hai, aur {f} mein fault hai.",
            f"آج {h} مشینیں ٹھیک ہیں، {w} پر وارننگ ہے، اور {f} میں فالٹ ہے۔",
            f"आज {h} मशीनें ठीक हैं, {w} पर वॉर्निंग है, और {f} में फ़ॉल्ट है।")


def page():
    s = S.load()
    hero("End-of-shift Report", "Malik ke liye poori shift aik message mein. (The whole shift in one message for the owner)")
    text = build(s)
    c1, c2 = st.columns([1.1, 1], gap="large")
    with c1:
        whatsapp("Factory Owner", text.replace("*", ""))
    with c2:
        speak(*spoken(s), label="Khulasa sunao (hear the summary)")
        st.markdown("**Copy the message**")
        st.caption("Use the copy button at the top right of the box, then paste it into WhatsApp. The stars become bold there.")
        st.code(text, language=None, wrap_lines=True)
    if s["repairs"]:
        st.subheader("Repairs so far")
        df = pd.DataFrame(s["repairs"])[::-1]
        df["proven"] = [S.counts_as_saving(r) for r in s["repairs"]][::-1]
        st.dataframe(df[["time", "machine", "technician", "health_before", "health_after", "proven"]].rename(
            columns=lambda c: c.replace("_", " ").capitalize()), hide_index=True)
