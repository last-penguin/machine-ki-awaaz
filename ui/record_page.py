"""Record or upload your own normal, abnormal and background clips."""
import os
import streamlit as st

from core import audio as A
from core import state as S
from core.model import list_wavs
from .sound import PHONE_TYPES, record
from .theme import hero
from .train_page import clean_name

KINDS = {"normal": ("Normal", 25, "Machine theek chal rahi hai. Change the speed and move the mic a little between clips."),
         "abnormal": ("Abnormal", 10, "For a fan: let a thin paper strip touch the blade from outside the guard. Keep fingers away and never tape metal to a blade."),
         "background": ("Background", 1, "Machine OFF, same room, same mic place.")}


def next_path(folder, kind):
    used = [int(os.path.splitext(os.path.basename(f))[0].split("_")[-1]) for f in list_wavs(folder)
            if os.path.splitext(os.path.basename(f))[0].split("_")[-1].isdigit()]
    return os.path.join(folder, f"{kind}_{max(used, default=-1) + 1:03d}.wav")


def keep(x, folder, kind):
    """Save a clip if it is good enough. Speech is removed first. Returns (saved?, messages)."""
    c = A.clean_clip(x)
    if not c["ok"] and not (kind == "background" and len(x) >= 3 * A.SR and any("Too quiet" in m for m in c["messages"])):
        return False, c["messages"]
    good = c["evidence"] if c["evidence"] is not None else A.remove_speech(x)[0]      # a silent room is fine as background
    os.makedirs(folder, exist_ok=True)
    with open(next_path(folder, kind), "wb") as fh:
        fh.write(A.to_wav_bytes(good))
    return True, c["messages"]


def page():
    hero("Record Dataset", "Apni machine ki awaaz jama karein, phir AI ko sikhayein. (Collect your machine's sound, then train)")
    c1, c2 = st.columns([1, 1.6], vertical_alignment="bottom")
    name = clean_name(c1.text_input("Name of this set", "my_fan")) or "my_fan"
    root = os.path.join(S.DATA, name)
    count = {k: len(list_wavs(os.path.join(root, k))) for k in KINDS}
    kind = c2.segmented_control("What are you recording now?", list(KINDS), default="normal",
                                format_func=lambda k: f"{KINDS[k][0]} ({count[k]})") or "normal"
    cols = st.columns(3)
    for c, (k, (label, goal, _)) in zip(cols, KINDS.items()):
        c.progress(min(1.0, count[k] / goal), text=f"{label}: {count[k]} of {goal}" + (" ✓" if count[k] >= goal else ""))
    st.info(KINDS[kind][2])
    folder = os.path.join(root, kind)

    last = st.session_state.pop("rec_result", None)
    if last:
        ok, msgs = last
        (st.success if ok else st.error)(("Clip saved. " if ok else "Not saved. ") + " ".join(m for m in msgs if not ok or "✓" not in m))
    n = st.session_state.setdefault("rec_n", 0)
    clip = record(f"ds_{name}_{kind}_{n}", hint=f"{KINDS[kind][0]} clip. It is checked and saved by itself when it stops.")
    if clip:
        st.session_state["rec_result"] = keep(A.load_any(clip, "r.wav"), folder, kind)
        st.session_state["rec_n"] = n + 1
        st.rerun()

    files = list_wavs(folder)
    if files:
        a, b = st.columns([3, 1], vertical_alignment="center")
        a.audio(files[-1])
        if b.button("Delete this last clip", icon=":material/delete:", width="stretch"):
            os.remove(files[-1])
            st.rerun()

    with st.expander("Upload many files at once", icon=":material/upload_file:"):
        ups = st.file_uploader(f"Files for: {KINDS[kind][0]}", accept_multiple_files=True, type=PHONE_TYPES, key=f"bulk_{name}_{kind}_{n}")
        if ups and st.button(f"Add {len(ups)} files to {KINDS[kind][0]}", type="primary"):
            bad = []
            bar = st.progress(0.0)
            for i, u in enumerate(ups):
                try:
                    ok, msgs = keep(A.load_any(u.getvalue(), u.name), folder, kind)
                except Exception:
                    ok, msgs = False, ["could not be opened"]
                if not ok:
                    bad.append(f"{u.name}: {msgs[-1]}")
                bar.progress((i + 1) / len(ups))
            st.session_state["rec_result"] = (len(bad) < len(ups), [f"{len(ups) - len(bad)} of {len(ups)} files added.", *bad])
            st.session_state["rec_n"] = n + 1
            st.rerun()
    if count["normal"] >= 10:
        st.success(f"{count['normal']} normal clips are ready. You can train now on the **Train AI** page with the set “{name}”.")
