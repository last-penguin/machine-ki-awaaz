"""Walk-around Check: hold a phone or laptop near a machine for 10 seconds."""
import datetime as dt
import hashlib
import os

import altair as alt
import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
import streamlit as st

from core import audio as A
from core import qr
from core import state as S
from core.check import check_clip
from .sound import clip_input, fresh_background, PHONE_TYPES, record, speak
from .theme import CAUSE, COLOR, GRID, INK2, block, dot, whatsapp
from .words import alert


def spectrogram_fig(x):
    """Sound picture: one blue-green ramp, darker = louder."""
    M = A.log_mel(x)
    f = A.mel_center_freqs()
    fig, ax = plt.subplots(figsize=(7, 2.7))
    top = np.percentile(M, 99.5)
    im = ax.imshow(M, origin="lower", aspect="auto", cmap="GnBu", vmin=top - 60, vmax=top,
                   extent=[0, len(x) / A.SR, 0, len(f)])
    marks = [100, 500, 1000, 2000, 4000]
    ax.set_yticks([np.interp(m, f, np.arange(len(f))) + .5 for m in marks])
    ax.set_yticklabels(["100 Hz", "500", "1 kHz", "2 kHz", "4 kHz"])
    ax.set_xlabel("seconds", color=INK2)
    ax.tick_params(colors=INK2, length=0)
    for s in ax.spines.values():
        s.set_visible(False)
    cb = fig.colorbar(im, ax=ax, pad=.015, ticks=[top - 58, top - 2])
    cb.ax.set_yticklabels(["quiet", "loud"], color=INK2)
    cb.ax.tick_params(length=0)
    cb.outline.set_visible(False)
    fig.tight_layout()
    return fig


def change_chart(diff):
    """Louder or quieter than this machine's normal sound, per frequency band."""
    f = A.mel_center_freqs()
    df = pd.DataFrame({"band": range(len(f)), "hz": [f"{v:,.0f} Hz" for v in f], "db": np.round(diff, 1)})
    df["what"] = np.where(df["db"] >= 3, "Clearly louder", "Near normal")
    ticks = [int(np.abs(f - t).argmin()) for t in (100, 500, 1000, 2000, 4000)]
    names = "{" + ",".join(f"'{t}':'{n}'" for t, n in zip(ticks, ["100 Hz", "500", "1 kHz", "2 kHz", "4 kHz"])) + "}[datum.value]"
    lim = max(10.0, float(np.abs(diff).max()) + 1)
    return alt.Chart(df).mark_bar(size=7, cornerRadiusEnd=3).encode(
        x=alt.X("band:Q", title=None, scale=alt.Scale(domain=[-1, 64], nice=False),
                axis=alt.Axis(values=ticks, labelExpr=names, grid=False, labelColor=INK2, ticks=False, domain=False)),
        y=alt.Y("db:Q", title="dB vs normal", scale=alt.Scale(domain=[-lim, lim]),
                axis=alt.Axis(tickCount=5, gridColor=GRID, labelColor=INK2, titleColor=INK2, domain=False, ticks=False)),
        color=alt.Color("what:N", scale=alt.Scale(domain=["Clearly louder", "Near normal"], range=[COLOR["Fault"], "#a9b8b7"]),
                        legend=alt.Legend(title=None, orient="top", labelColor=INK2)),
        tooltip=[alt.Tooltip("hz:N", title="Frequency"), alt.Tooltip("db:Q", title="dB vs normal", format="+.1f")],
    ).properties(height=210).configure_view(strokeWidth=0)


def in_plain_words(r):
    """What changed, in one sentence a supervisor can repeat."""
    d, f = r["diff"], A.mel_center_freqs()
    if r["status"] == "Healthy":
        return "Awaaz is machine ki normal awaaz jaisi hai. (Sounds like this machine's normal sound)"
    if r["cause"] == "imbalance":
        return "Koi nayi tez awaaz nahi, lekin awaaz har chakkar mein upar neeche ho rahi hai. (Loudness swings with every turn)"
    i = int(np.argmax(d))
    if d[i] < 3:
        return "Awaaz ka andaaz badla hua hai, kisi ek jagah nahi. (The pattern changed, not one single tone)"
    where = f"{f[i] / 1000:.1f} kHz" if f[i] >= 1000 else f"{f[i]:.0f} Hz"
    return f"{where} ke qareeb awaaz normal se {d[i]:.0f} dB zyada hai. ({d[i]:.0f} dB louder than normal near {where})"


def alert_text(m, r):
    if r["status"] == "Healthy":
        return f"✅ {m['name']} ({m['hall']}) theek chal rahi hai.\nHealth: {r['health']}/100\n— Machine ki Awaaz"
    head, act = (("🚨 FAULT", "Foran technician bhejein.") if r["status"] == "Fault" else ("⚠️ WARNING", "Aaj hi check karein."))
    return (f"{head}: {m['name']} ({m['hall']})\nAwaaz normal nahi hai.\nHealth: {r['health']}/100\n"
            f"Mumkina wajah: {CAUSE.get(r['cause'], CAUSE[None])[0]}\n{act}\n— Machine ki Awaaz")


def _ring(r):
    c, h = COLOR[r["status"]], r["health"]
    block(f"""<div style='display:flex;align-items:center;gap:20px;flex-wrap:wrap'>
      <div style='width:136px;height:136px;border-radius:50%;background:conic-gradient({c} {h * 3.6}deg,#ececec 0);display:flex;align-items:center;justify-content:center;flex:none'>
        <div style='width:106px;height:106px;border-radius:50%;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center'>
          <div style='font-size:38px;font-weight:700;line-height:1'>{h}</div><div style='font-size:13px;color:#666'>of 100</div></div></div>
      <div><div style='font-size:26px;font-weight:700;display:flex;align-items:center'>{dot(r['status'])}{r['status']}</div>
        <div style='font-size:14px;color:#666;margin-top:4px'>Anomaly level {r['index']:.1f}<br>Warning from 1.0, fault from 2.0</div></div></div>""")


def _qr_box(code, m):
    with st.popover("Open on phone", icon=":material/qr_code_2:", width="stretch"):
        base, mic = qr.app_address()
        url = qr.machine_url(base, code)
        st.image(qr.png(qr.qr_image(url, 8)), width=230)
        st.markdown(f"**{m['name']}** · `{url}`")
        if "localhost" in base:
            st.warning("The laptop is not on Wi-Fi, so a phone cannot open this yet.")
        elif mic:
            st.caption("Same Wi-Fi needed. The phone shows a certificate warning: choose Advanced, then Proceed.")
        else:
            st.caption("Same Wi-Fi needed. Phones block the microphone on this address, so record with the phone's own "
                       "recorder app and choose **Upload**. To use the phone's mic directly, also open **start_phone.command**.")


def _evidence(m):
    old = [h for h in m["history"] if h.get("clip") and os.path.exists(os.path.join(S.DATA, "evidence", h["clip"]))]
    if not old:
        return
    with st.expander(f"Saved evidence of {m['name']} ({len(old)})"):
        h = st.selectbox("Saved check", old[::-1], label_visibility="collapsed",
                         format_func=lambda h: f"{h['time']} · {h['status']} · health {h['health']} · {h['source']}")
        st.audio(os.path.join(S.DATA, "evidence", h["clip"]))


def save_evidence(code, x):
    """Keep the speech-free clip. Returns its file name."""
    folder = os.path.join(S.DATA, "evidence")
    os.makedirs(folder, exist_ok=True)
    name = f"{code}_{dt.datetime.now():%Y%m%d_%H%M%S}.wav"
    with open(os.path.join(folder, name), "wb") as fh:
        fh.write(A.to_wav_bytes(x))
    return name


def show_messages(clean, judged):
    """Everything the cleaning step has to say: problems loudly, normal notes in one quiet line."""
    for msg in clean["messages"]:
        if not judged or "⚠️" in msg or "Too" in msg or "Privacy" in msg:
            (st.warning if judged else st.error)(msg)
    if judged:
        notes = [msg for msg in clean["messages"] if not ("⚠️" in msg or "Too" in msg or "Privacy" in msg)]
        st.caption(" · ".join(notes))


def page(models, goto):
    s = S.load()
    ms = s["machines"]
    codes = list(ms)
    block("<div class='mk-hero'><div><h1>Walk-around Check</h1><p>10 second suno, nateeja foran. "
          "(Listen for 10 seconds, get the result at once)</p></div></div>")
    st.write("")
    c1, c2 = st.columns([4, 1.2], vertical_alignment="bottom")
    qp = st.query_params.get("machine")
    code = c1.selectbox("Machine", codes, index=codes.index(qp) if qp in codes else 0,
                        format_func=lambda c: f"{ms[c]['name']} · {ms[c]['hall']} · {c}")
    if code != qp:
        st.query_params["machine"] = code               # a refresh keeps the same machine
    m = ms[code]
    with c2:
        _qr_box(code, m)

    x, source = clip_input("check", code)
    with st.expander("Hall noise"):
        st.caption("The hall's saved background sound (machine off) is subtracted automatically. "
                   "If the hall is louder than usual today, switch this machine off and give a new one here.")
        new = record(f"bgrec_{code}", 5, "Record background (5 s)", "This machine OFF, the rest of the hall as it is.")
        up = st.file_uploader("Or upload it", type=PHONE_TYPES, key=f"bg_{code}")
        if new or up is not None:
            try:
                bg = A.load_any(new or up.getvalue(), "bg.wav" if new else up.name)
                st.session_state[f"fresh_bg_{code}"] = A.remove_speech(bg)[0]
            except Exception:
                st.warning("This background clip could not be opened, so the saved one is used.")
        if fresh_background(code) is not None:
            st.success("Today's background is used for this machine, also after its repair.")
    if x is None:
        _evidence(m)
        return
    clean, r = check_clip(models, x, code, m, fresh_background(code))
    show_messages(clean, r is not None)
    if r and r["status"] != "Healthy" and clean["background_used"] and fresh_background(code) is None:
        st.caption("💡 Is the hall louder than usual today? Then first record a new background under “Hall noise”. "
                   "Extra hall noise can look like a fault.")
    if r is None:
        _evidence(m)
        return

    tags = (["simulated sound"] if source == "simulated clip" else []) + (["AI trained on simulated sound"] if r["synthetic"] else [])
    with st.container(border=True):
        a, b = st.columns([1, 1.25], gap="large", vertical_alignment="center")
        with a:
            _ring(r)
        with b:
            ur, en = CAUSE.get(r["cause"], CAUSE[None])
            if r["status"] != "Healthy":
                block(f"<div style='font-size:14px;color:#666'>Likely cause (hint)</div><div style='font-size:21px;font-weight:700'>{ur}</div>"
                      f"<div style='font-size:15px;color:#666'>{en}</div>")
            st.markdown(in_plain_words(r))
            speak(*alert(m, r["status"], r["cause"]))
        if tags:
            block("".join(f"<span class='mk-chip' style='margin:0 8px 0 0'>{t}</span>" for t in tags))
    if r["synthetic"] and source != "simulated clip":
        st.warning("This is a real sound, but the AI for this machine has only heard simulated sound, so the result means little. "
                   "Record this machine's normal sound and train on it first (Record Dataset, then Train AI).")

    clip_id = hashlib.md5(x.tobytes()).hexdigest() + code
    saved = st.session_state.get("saved_check") == clip_id
    b1, b2, _ = st.columns([1.4, 1.4, 2])
    if saved:
        b1.button("Saved", icon=":material/check:", disabled=True, width="stretch")
    elif b1.button("Save check", icon=":material/save:", type="primary", width="stretch"):
        S.record_check(S.load(), code, r, clip=save_evidence(code, clean["evidence"]),
                       simulated=source == "simulated clip")
        st.session_state["saved_check"] = clip_id
        st.session_state["last_code"] = code
        st.rerun()
    if r["status"] != "Healthy":
        b2.button("Start repair", icon=":material/build:", width="stretch", disabled=not saved, on_click=goto, args=("repair", code),
                  help=None if saved else "Save the check first. It is the 'before' recording for the repair.")

    g1, g2 = st.columns(2, gap="large")
    with g1:
        st.markdown("**What changed compared with normal**")
        st.altair_chart(change_chart(r["diff"]), width="stretch")
    with g2:
        st.markdown("**Sound picture (spectrogram)**")
        st.pyplot(spectrogram_fig(clean["evidence"]))
    w1, w2 = st.columns(2, gap="large")
    with w1:
        st.markdown("**WhatsApp message preview**")
        whatsapp("Maintenance Group", alert_text(m, r))
    with w2:
        st.markdown("**Listen to the clip** (speech removed)")
        st.audio(A.to_wav_bytes(clean["evidence"]), format="audio/wav")
        _evidence(S.load()["machines"][code])
