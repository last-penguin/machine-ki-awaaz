"""Voice Maintenance Log: speak a note, it lands in the right machine's history."""
import hashlib
import pandas as pd
import streamlit as st

from core import asr
from core import state as S
from .theme import block, hero


def _listen():
    """Speech -> text. Returns the recognised text (or "") and never stops the page if it fails."""
    if not asr.available():
        st.info("Speech recognition is not installed, so type the note below. To add it, open install_voice.command once.")
        return ""
    c1, c2 = st.columns([3, 1.2], vertical_alignment="center")
    lang = c2.radio("Zubaan (language)", ["ur", "en"], format_func={"ur": "Urdu", "en": "English"}.get, horizontal=True)
    with c1:
        n = st.session_state.setdefault("log_n", 0)
        clip = st.audio_input("Button dabayein, bolein, phir rokein", key=f"log_{n}")
    if clip is None:
        return ""
    data = clip.getvalue()
    key = hashlib.md5(data).hexdigest() + lang
    if st.session_state.get("log_key") != key:
        with st.spinner("Likh raha hoon... (writing it down)"):
            try:
                text, _ = asr.transcribe(data, language=lang, prompt=asr.LOG_PROMPT[lang])
            except Exception:
                st.warning("Awaaz samajh nahi aayi, neeche likh dein. (Speech recognition failed, please type the note)")
                return ""
        st.session_state.update(log_key=key, log_text=text)
        st.session_state["log_note"] = text
    return st.session_state.get("log_text", "")


def page():
    s = S.load()
    ms = s["machines"]
    hero("Voice Maintenance Log", "Bol kar likhein: “Loom 7 ka bearing badal diya”. (Speak, and it becomes a written record)")
    saved = st.session_state.pop("log_saved", None)
    if saved:
        st.success(f"Note saved in {saved}'s history.")
    heard = _listen()
    note = st.text_area("Note (check it, and correct it if needed)", key="log_note", height=90, placeholder="Loom 7 ka bearing badal diya")
    if heard:
        st.caption("Written by speech recognition, so it can contain mistakes. Your voice is not stored, only this text.")

    guess = asr.find_machine(note, ms) if note.strip() else None
    codes = list(ms)
    c1, c2 = st.columns(2)
    code = c1.selectbox("Machine", codes, index=codes.index(guess) if guess else None, placeholder="Choose the machine",
                        format_func=lambda c: f"{ms[c]['name']} · {ms[c]['hall']}", key=f"log_machine_{guess}")
    tech = c2.text_input("Technician name", st.session_state.get("tech", ""), placeholder="Aslam")
    if note.strip():
        work = asr.find_work(note)
        found = f"Machine found in the note: <b>{ms[guess]['name']}</b>" if guess else "No machine found in the note, please choose it"
        block(f"<div style='font-size:15px'>{found} {''.join(f'<span class=mk-chip>{w}</span>' for w in work)}</div>")
    ready = bool(note.strip() and code and tech.strip())
    if st.button("Save note", type="primary", icon=":material/save:", disabled=not ready,
                 help=None if ready else "Needs a note, a machine and a name"):
        s = S.load()
        s["voice_logs"].append({"time": S.now(), "technician": tech.strip(), "machine": ms[code]["name"], "code": code,
                                "note": note.strip(), "work": asr.find_work(note), "spoken": bool(heard)})
        S.save(s)
        st.session_state.update(tech=tech.strip(), log_saved=ms[code]["name"], log_n=st.session_state.get("log_n", 0) + 1, log_show=code)
        for k in ("log_note", "log_text", "log_key"):
            st.session_state.pop(k, None)
        st.rerun()

    st.subheader("Machine history")
    show = code or st.session_state.get("log_show") or codes[0]
    show = st.selectbox("Machine history", codes, index=codes.index(show), format_func=lambda c: ms[c]["name"], label_visibility="collapsed")
    rows = S.timeline(S.load(), show)
    if rows:
        st.dataframe(pd.DataFrame(rows, columns=["Time", "Type", "Details"]), hide_index=True)
    else:
        st.caption(f"Nothing recorded for {ms[show]['name']} yet. Checks, repairs and notes will appear here.")
