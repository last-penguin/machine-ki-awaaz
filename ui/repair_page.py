"""Voice Repair Assistant: safety gate -> spoken steps -> power-on gate -> proof by sound."""
import os

import altair as alt
import pandas as pd
import streamlit as st

from core import asr
from core import audio as A
from core import repair as R
from core import state as S
from core.check import check_clip, repair_worked
from .check_page import save_evidence, show_messages
from .sound import clip_input, clock, fresh_background, speak
from .theme import CAUSE, COLOR, GRID, INK2, block, dot, esc, how_long, rupees, whatsapp
from .words import REPAIR_BAD, REPAIR_OK, spoken_name

STAGES = [("safety", "Safety"), ("steps", "Repair"), ("power_on", "Power on"), ("verify", "Sound check")]


def change(code, fn, *args):
    """Read the newest data, change this repair, save. Two phones can work on two machines."""
    s = S.load()
    r = s["active_repairs"].get(code)
    if r is not None:
        out = fn(r, *args)
        S.save(s)
        return out


def _bar(r):
    now = [k for k, _ in STAGES].index(r["stage"])
    cells = ""
    for i, (_, name) in enumerate(STAGES):
        bg, ink = ("#0b7a75", "#fff") if i == now else ("#d5ecea", "#06403d") if i < now else ("#f0f0f0", "#666")
        cells += (f"<div style='flex:1;text-align:center;padding:9px 4px;border-radius:10px;background:{bg};color:{ink};"
                  f"font-weight:600;font-size:15px'>{'✓ ' if i < now else ''}{name}</div>")
    block(f"<div style='display:flex;gap:8px;margin:6px 0 4px'>{cells}</div>")


def _big(roman, english, head="", tone="#eef6f5", edge="#0b7a75"):
    block(f"""<div style='background:{tone};border-left:8px solid {edge};border-radius:14px;padding:20px 24px'>
      {f"<div style='font-size:15px;font-weight:700;color:#444;margin-bottom:6px'>{head}</div>" if head else ""}
      <div style='font-size:27px;line-height:1.4;font-weight:600'>{esc(roman)}</div>
      <div style='font-size:17px;line-height:1.45;color:#555;margin-top:8px'>{esc(english)}</div></div>""")


def _say(sentence, r, auto=True):
    """Read a guide sentence. Plays by itself when the step changes, and again on 'Dobara'."""
    roman, _, ur, hi = sentence
    on = st.session_state.get("read_aloud", True) and auto
    speak(roman, ur, hi, label="Sunao", auto=on,
          nonce=f"{r['code']}-{r['stage']}-{r['step']}-{st.session_state.get('say_again', 0)}")


def help_text(m, r, engineer):
    g, b = R.guide_for(r["cause"]), r["before"]
    where = {"safety": "Abhi shuru nahi hui", "power_on": "Sab steps mukammal", "verify": "Repair ke baad awaaz check"}.get(r["stage"])
    if where is None:
        where = f"Step {r['step'] + 1}/{len(g['steps'])}: {g['steps'][r['step']][0]}"
    lines = [f"🆘 {engineer} sahib, madad chahiye", f"Machine: {m['name']} ({m['hall']}, {r['code']})",
             f"Masla: {g['title']} ({g['english']})"]
    if b:
        lines.append(f"Health: {b['health']}/100 ({b['status']}), check {b['time']}")
        if b.get("clip"):
            lines.append(f"Awaaz ka clip: {b['clip']}")
    minutes = (sum(r["times"]) + R.step_seconds(r)) / 60
    lines += [where, f"Ab tak: {minutes:.0f} min", f"Technician: {r['technician']}"]
    return "\n".join(lines)


def _voice(code, r):
    """Optional voice commands. The buttons always do the same."""
    with st.expander("Voice command: agla, dobara, ruko, madad, power band kar di", icon=":material/mic:"):
        if not asr.available():
            st.caption("Speech recognition is not installed, so use the buttons. To add it, open install_voice.command once.")
            return
        n = st.session_state.setdefault("cmd_n", 0)
        clip = st.audio_input("Button dabayein, bolein, phir rokein", key=f"cmd_{n}")
        if st.session_state.get("cmd_heard"):
            st.caption(st.session_state["cmd_heard"])
        if clip is None:
            return
        if not asr.voice_is_clear(clip.getvalue()):
            st.session_state["cmd_heard"] = "Bohat shor hai, button dabayein. (Too noisy to trust the words, use the buttons)"
            st.session_state["cmd_n"] = n + 1
            st.rerun()
        try:
            with st.spinner("Sun raha hoon..."):
                text, _ = asr.transcribe(clip.getvalue(), language="ur", prompt=asr.COMMAND_PROMPT)
        except Exception:
            st.warning("Voice is not ready (the speech model may still need the internet once). Use the buttons.")
            return
        done = run_command(code, r, asr.command_from(text))
        st.session_state["cmd_heard"] = f"Suna: “{text}” → {done or 'samajh nahi aaya, button dabayein (not understood)'}"
        st.session_state["cmd_n"] = n + 1
        st.rerun()


def run_command(code, r, cmd):
    """What a spoken command does. Returns a short description, or None if it does not fit here."""
    if cmd == "safe" and r["stage"] == "safety":
        st.session_state["said_power_off"] = code            # ticked on the next redraw; the tag stays manual
        return "power band, tag bhi confirm karein"
    if cmd == "next" and r["stage"] == "steps":
        return "agla step" if change(code, R.next_step) else "pehle 'Jaari' dabayein (paused)"
    if cmd == "pause" and r["stage"] == "steps" and not R.is_paused(r):
        change(code, R.toggle_pause)
        return "ruk gaye"
    if cmd == "repeat":
        st.session_state["say_again"] = st.session_state.get("say_again", 0) + 1
        return "dobara"
    if cmd == "help":
        st.session_state[f"help_{code}"] = True
        return "madad"
    return None


def _ask_help(code):
    st.session_state[f"help_{code}"] = True
    change(code, lambda r: r["help"].append({"time": S.now(), "stage": r["stage"], "step": r["step"] + 1}))


def _help_box(s, m, r):
    if st.session_state.get(f"help_{r['code']}"):
        with st.container(border=True):
            st.markdown("**Message for the senior engineer**")
            engineer = s["settings"].get("engineer", "Imran")
            whatsapp(f"{engineer} (Senior Engineer)", help_text(m, r, engineer))
            if st.button("Close", key="help_close"):
                st.session_state[f"help_{r['code']}"] = False
                st.rerun()


# ------------------------------------------------------------------ the four stages
def _start(s, code, m):
    before = S.before_repair(s, code)
    with st.container(border=True):
        c1, c2 = st.columns([1.2, 1], gap="large")
        with c1:
            st.markdown("**1. 'Before' recording**")
            if before:
                block(f"<div style='font-size:19px;font-weight:700;display:flex;align-items:center'>{dot(before['status'])}"
                      f"{before['status']}, health {before['health']}/100</div><div style='font-size:14px;color:#666'>Recorded {before['time']}"
                      f"{', simulated clip' if before.get('simulated') else ''}</div>")
                path = os.path.join(S.DATA, "evidence", before.get("clip") or "-")
                if os.path.exists(path):
                    st.audio(path)
            else:
                st.warning("Is kharabi ki awaaz record nahi hui. Pehle check karein, warna repair sabit nahi ho sakegi. "
                           "(No recording of this fault yet. Without it the repair cannot be proven or counted.)")
                if st.button("Record it first", icon=":material/mic:", on_click=st.session_state["goto"], args=("check", code)):
                    st.rerun()
        with c2:
            st.markdown("**2. Technician and fault**")
            tech = st.text_input("Technician name", st.session_state.get("tech", ""), placeholder="Aslam")
            causes = list(R.GUIDES)
            found = (before or {}).get("cause") or m.get("cause") or "general"
            cause = st.selectbox("Repair guide", causes, index=causes.index(found) if found in causes else 3,
                                 format_func=lambda c: f"{R.GUIDES[c]['title']} ({R.GUIDES[c]['english']})",
                                 help="Chosen from the sound. Change it if you know the real fault.")
        st.markdown("**Saath laayein (bring):** " + ", ".join(R.GUIDES[cause]["parts"]))
        if st.button("Repair shuru karein", type="primary", icon=":material/play_arrow:", disabled=not tech.strip(),
                     help=None if tech.strip() else "Write the technician's name first"):
            st.session_state["tech"] = tech.strip()
            s = S.load()
            s["active_repairs"][code] = R.new_session(code, cause, tech.strip(), before)
            S.save(s)
            for k in ("gate_power", "gate_tag", "gate_clear", "help"):
                st.session_state.pop(f"{k}_{code}", None)
            st.rerun()


def _safety(code, r):
    _big(R.SAFETY[0], R.SAFETY[1], "HIFAZAT PEHLE · SAFETY FIRST", "#fff6df", COLOR["Warning"])
    _say(R.SAFETY, r)
    if st.session_state.pop("said_power_off", None) == code:
        st.session_state[f"gate_power_{code}"] = True
    power = st.checkbox("**Power band kar di** (the power is off)", key=f"gate_power_{code}")
    tag = st.checkbox("**Tag laga diya, machine ruk gayi** (tagged, and fully stopped)", key=f"gate_tag_{code}")
    if st.button("Steps dikhayein", type="primary", icon=":material/lock_open:", disabled=not (power and tag)):
        change(code, R.begin, power, tag)
        st.rerun()
    if not (power and tag):
        st.caption("Dono confirm karein, phir steps khulenge. (The steps unlock when both are confirmed)")


def _steps(code, r):
    steps = R.guide_for(r["cause"])["steps"]
    i, paused = r["step"], R.is_paused(r)
    st.progress(i / len(steps), text=f"Step {i + 1} of {len(steps)}")
    _big(*steps[i][:2], head="RUKA HUA · PAUSED" if paused else f"STEP {i + 1}", **({"tone": "#f0f0f0", "edge": "#999"} if paused else {}))
    a, b = st.columns([1, 1], vertical_alignment="center")
    with a:
        _say(steps[i], r, auto=not paused)
    with b:
        clock(R.step_seconds(r), running=not paused)
    c = st.columns([1.5, 1, 1, 1])
    if c[0].button("Agla (next)", type="primary", icon=":material/arrow_forward:", width="stretch", disabled=paused, key="b_next"):
        change(code, R.next_step)
        st.rerun()
    if c[1].button("Dobara", icon=":material/replay:", width="stretch", help="Say it again", key="b_again"):
        st.session_state["say_again"] = st.session_state.get("say_again", 0) + 1
        st.rerun()
    if c[2].button("Jaari" if paused else "Ruko", icon=":material/play_arrow:" if paused else ":material/pause:", width="stretch",
                   help="Continue" if paused else "Pause. Paused time is not counted", key="b_pause"):
        change(code, R.toggle_pause)
        st.rerun()
    if c[3].button("Madad", icon=":material/support_agent:", width="stretch", help="Message for a senior engineer", key="b_help"):
        _ask_help(code)
        st.rerun()
    if i and st.button("Pichla step (back)", type="tertiary", icon=":material/arrow_back:", key="b_back"):
        change(code, R.previous_step)
        st.rerun()


def _power_on(code, r):
    _big(R.POWER_ON[0], R.POWER_ON[1], "POWER ON KARNE SE PEHLE · BEFORE SWITCHING ON", "#fff6df", COLOR["Warning"])
    _say(R.POWER_ON, r)
    ok = st.checkbox("**Guard lag gaye, auzaar hat gaye, sab log door hain** (guards on, tools out, people clear)", key=f"gate_clear_{code}")
    if st.button("Power on, ab awaaz check karein", type="primary", icon=":material/graphic_eq:", disabled=not ok):
        change(code, R.power_restored, ok)
        st.rerun()


def compare_chart(before, after):
    """Both recordings against the machine's normal sound. A repaired machine lies flat on zero."""
    f = A.mel_center_freqs()
    rows = [{"band": i, "hz": f"{f[i]:,.0f} Hz", "db": round(float(d[i]), 1), "Recording": n}
            for n, d in (("Before", before), ("After", after)) if d is not None for i in range(len(f))]
    ticks = [int(abs(f - t).argmin()) for t in (100, 500, 1000, 2000, 4000)]
    names = "{" + ",".join(f"'{t}':'{n}'" for t, n in zip(ticks, ["100 Hz", "500", "1 kHz", "2 kHz", "4 kHz"])) + "}[datum.value]"
    order = ["Before", "After"]
    base = alt.Chart(pd.DataFrame(rows)).encode(
        x=alt.X("band:Q", title=None, scale=alt.Scale(domain=[0, 63], nice=False),
                axis=alt.Axis(values=ticks, labelExpr=names, grid=False, labelColor=INK2, ticks=False, domain=False)))
    line = base.mark_line(strokeWidth=2, interpolate="monotone").encode(
        y=alt.Y("db:Q", title="dB vs normal", axis=alt.Axis(tickCount=5, gridColor=GRID, labelColor=INK2, titleColor=INK2, domain=False, ticks=False)),
        color=alt.Color("Recording:N", sort=order, scale=alt.Scale(domain=order, range=["#f47230", "#257de0"]),
                        legend=alt.Legend(title=None, orient="top", labelColor=INK2, labelFontSize=13)),
        strokeDash=alt.StrokeDash("Recording:N", scale=alt.Scale(domain=order, range=[[6, 3], [1, 0]]), legend=None))
    hit = base.mark_point(size=120, opacity=0).encode(y="db:Q", tooltip=["Recording:N", alt.Tooltip("hz:N", title="Frequency"),
                                                                          alt.Tooltip("db:Q", title="dB vs normal", format="+.1f")])
    return alt.layer(line, hit).properties(height=230).configure_view(strokeWidth=0)


def _before_diff(models, code, m, before):
    path = os.path.join(S.DATA, "evidence", (before or {}).get("clip") or "-")
    if not os.path.exists(path):
        return None
    again = check_clip(models, A.load_audio(path), code, m, fresh_background(code))[1]
    return again["diff"] if again else None


def _score_card(title, e):
    block(f"""<div class='mk-kpi' style='padding:18px 20px'><div class='l'>{title}</div>
      <div style='font-size:46px;font-weight:700;line-height:1.15'>{e['health']}<span style='font-size:18px;color:#666;font-weight:400'> /100</span></div>
      <div style='font-size:18px;font-weight:600;display:flex;align-items:center'>{dot(e['status'])}{e['status']}</div></div>""")


def _verify(models, code, m, r):
    before = r["before"]
    st.markdown("#### Machine ko dobara record karein (record the machine again)")
    st.caption("Same place, same distance as the first recording. Let the machine run for a minute first.")
    x, source = clip_input(f"after{len(r.get('earlier_rounds', []))}", code, demo="after_repair")
    if x is None:
        return
    clean, now = check_clip(models, x, code, m, fresh_background(code))
    show_messages(clean, now is not None)
    if now is None:
        return
    ok, why = repair_worked(before, now)
    name = spoken_name(m)
    if ok:
        block(f"<div class='mk-ok' style='font-size:26px;font-weight:700;padding:20px 24px'>{dot('Healthy')}Repair kamyab!"
              f"<div style='font-size:16px;font-weight:400;color:#444'>{esc(m['name'])} ki awaaz wapas normal hai. (Repair successful, proven by sound)</div></div>")
        speak(f"{name[0]}. {REPAIR_OK[0]}", f"{name[1]}۔ {REPAIR_OK[1]}", f"{name[2]}। {REPAIR_OK[2]}", label="Sunao", auto=True, nonce=f"ok{now['score']}{code}")
    elif why == "still_abnormal":
        block(f"<div class='mk-alert Fault' style='font-size:26px;font-weight:700;padding:20px 24px'>{dot('Fault')}Masla abhi baqi hai"
              f"<div style='font-size:16px;font-weight:400;color:#444'>{CAUSE.get(now['cause'], CAUSE[None])[0]} ({CAUSE.get(now['cause'], CAUSE[None])[1]})</div></div>")
        speak(*REPAIR_BAD, label="Sunao", auto=True, nonce=f"bad{now['score']}{code}")
    else:
        st.info("Machine ki awaaz normal hai. Lekin kharabi ki 'before' recording nahi thi, is liye repair sabit nahi hui. "
                "(Sounds normal, but with no recording of the fault we cannot prove that the repair fixed it)")
    c = st.columns([1, 1, 2], gap="medium", vertical_alignment="center")
    with c[0]:
        if before:
            _score_card("Before (pehle)", before)
        else:
            st.caption("No 'before' recording")
    with c[1]:
        _score_card("After (baad)", now)
    with c[2]:
        st.markdown("**Difference from this machine's normal sound**")
        st.altair_chart(compare_chart(_before_diff(models, code, m, before), now["diff"]), width="stretch")

    g = R.guide_for(r["cause"])
    with st.container(border=True):
        st.markdown("**Repair record**")
        parts = st.multiselect("Parts used", g["parts"], accept_new_options=True, placeholder="Choose, or type a part and press Enter")
        note = st.text_input("Note (optional)")
        _times(r)
        a, b = st.columns(2)
        if a.button("Save repair", type="primary", icon=":material/save:", width="stretch"):
            s = S.load()
            S.record_check(s, code, now, source="after repair", clip=save_evidence(code, clean["evidence"]),
                           simulated=source == "simulated clip")
            s["repairs"].append({
                "time": S.now(), "machine": m["name"], "code": code, "cause": r["cause"], "technician": r["technician"],
                "minutes": R.total_minutes(r), "step_seconds": r["times"], "parts": parts, "note": note.strip(),
                "health_before": before["health"] if before else None, "health_after": now["health"], "verified": bool(ok),
                "help_calls": len(r["help"]), "rounds": 1 + len(r.get("earlier_rounds", [])),
                "simulated": source == "simulated clip" or bool(before and before.get("simulated"))})
            s["active_repairs"].pop(code, None)
            S.save(s)
            st.session_state["repair_saved"] = {"name": m["name"], "ok": bool(ok)}
            st.rerun()
        if why == "still_abnormal" and b.button("Dobara repair karein (repair again)", icon=":material/restart_alt:", width="stretch"):
            for k in ("gate_power", "gate_tag", "gate_clear"):
                st.session_state.pop(f"{k}_{code}", None)
            change(code, R.work_again)
            st.rerun()


def _times(r):
    if r["times"]:
        st.caption("Time per step: " + " · ".join(f"{i + 1}: {t // 60:.0f} min {t % 60:.0f} s" if t >= 60 else f"{i + 1}: {t:.0f} s"
                                                  for i, t in enumerate(r["times"])) + f" · Total {R.total_minutes(r)} min")


def _history(s):
    if not s["repairs"]:
        return
    st.subheader("Repair history")
    df = pd.DataFrame(s["repairs"])[::-1]
    df["Result"] = ["Kamyab" if S.counts_as_saving(r) else "Sabit nahi (not proven)" if r["health_after"] > 60 else "Masla baqi"
                    for r in s["repairs"]][::-1]
    df["Parts"] = [", ".join(p) if isinstance(p, list) else "" for p in df["parts"]]
    df["Data"] = ["simulated" if v is True else "measured" for v in df.get("simulated", pd.Series(False, df.index))]
    df = df.rename(columns={"time": "Time", "machine": "Machine", "technician": "Technician", "minutes": "Minutes",
                            "health_before": "Before", "health_after": "After"})
    st.dataframe(df[["Time", "Machine", "Result", "Before", "After", "Technician", "Minutes", "Parts", "Data"]], hide_index=True)


def page(models, goto):
    st.session_state["goto"] = goto
    s = S.load()
    ms, active = s["machines"], s["active_repairs"]
    block("<div class='mk-hero'><div><h1>Voice Repair Assistant</h1><p>Qadam ba qadam Urdu mein, aakhir mein awaaz se saboot. "
          "(Step by step in Urdu, proven by sound at the end)</p></div></div>")
    st.write("")
    done = st.session_state.get("repair_saved")
    if done:
        n, rs = S.savings(s)
        if done["ok"]:
            st.success(f"{done['name']}: repair saved and proven. Proven repairs: {n}. Estimated savings: {rupees(rs)}.")
        else:
            st.warning(f"{done['name']}: saved, but not proven, so it is not counted in savings.")

    rank = {"Fault": 0, "Warning": 1, "Healthy": 2}
    codes = sorted(ms, key=lambda c: (c not in active, rank[ms[c]["status"]], ms[c]["health"]))
    qp = st.query_params.get("machine")
    c1, c2 = st.columns([3, 1.2], vertical_alignment="bottom")
    code = c1.selectbox("Machine", codes, index=codes.index(qp) if qp in codes else 0,
                        format_func=lambda c: f"{ms[c]['name']} · {ms[c]['hall']} · {ms[c]['status']}, health {ms[c]['health']}"
                        + (" · repair jaari" if c in active else ""))
    if code != qp:
        st.query_params["machine"] = code
        st.session_state.pop("repair_saved", None)
    c2.toggle("Khud parh kar sunao", value=True, key="read_aloud", help="Read every step aloud automatically")
    m, r = ms[code], active.get(code)

    if r is None:
        if m["status"] == "Healthy" and not (done and done["name"] == m["name"]):
            st.info(f"{m['name']} theek hai. (This machine sounds healthy, no repair needed)")
        if not (done and done["name"] == m["name"] and done["ok"]):
            _start(s, code, m)
        _history(s)
        return

    g = R.guide_for(r["cause"])
    t = how_long(m.get("since"))
    block(f"<div style='font-size:21px;font-weight:700;display:flex;align-items:center;flex-wrap:wrap'>{dot(m['status'])}{esc(m['name'])}: {g['title']}"
          f"<span class='mk-chip'>{g['english']}</span><span class='mk-chip'>Technician {esc(r['technician'])}</span>"
          f"{f'<span class=mk-chip>Abnormal for {t}</span>' if t else ''}</div>")
    _bar(r)
    if r["stage"] == "safety":
        _safety(code, r)
    elif r["stage"] == "steps":
        _steps(code, r)
    elif r["stage"] == "power_on":
        _power_on(code, r)
    else:
        _verify(models, code, m, r)
    _help_box(s, m, r)
    if r["stage"] != "verify":
        _voice(code, r)
    st.caption("This guide is general advice. The machine's manual and your senior engineer come first.")
    with st.popover("Repair band karein (cancel)", type="tertiary"):
        st.write("The steps done so far will be forgotten. The 'before' recording stays.")
        if st.button("Yes, cancel this repair"):
            s = S.load()
            s["active_repairs"].pop(code, None)
            S.save(s)
            st.rerun()
