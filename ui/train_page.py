"""Train the AI on real recordings, and show honest test results."""
import json
import os
import re

import altair as alt
import numpy as np
import pandas as pd
import streamlit as st

from core import audio as A
from core import model as M
from core import state as S
from .theme import GRID, INK2, hero, tiles

MAX_CLIPS = 300            # keeps training on a big download such as MIMII to a few minutes
AX = dict(labelColor=INK2, titleColor=INK2, gridColor=GRID, domain=False, ticks=False)


def datasets():
    if not os.path.isdir(S.DATA):
        return []
    return sorted(d for d in os.listdir(S.DATA) if os.path.isdir(os.path.join(S.DATA, d, "normal")))


def clean_name(text):
    """Safe file name. 'demo_' is reserved for the simulated models."""
    n = re.sub(r"[^A-Za-z0-9_-]+", "_", text.strip()).strip("_")
    return "my_" + n if n.startswith("demo_") else n


def _some(files):
    """At most MAX_CLIPS, spread evenly over the whole folder."""
    if len(files) <= MAX_CLIPS:
        return files
    return [files[i] for i in np.linspace(0, len(files) - 1, MAX_CLIPS).astype(int)]


def train(name, code, kind, normal, abnormal, background, progress=None):
    """Train, save, and make this machine use the new model from now on."""
    bg = A.load_audio(background[-1]) if background else None
    model = M.MachineModel(name, kind=kind)
    metrics = model.fit({code: _some(normal)}, {code: _some(abnormal)}, {code: bg}, progress=progress)
    model.save()
    path = os.path.join(S.DATA, "backgrounds", f"{code}.wav")
    if bg is not None:
        os.makedirs(os.path.dirname(path), exist_ok=True)
        with open(path, "wb") as fh:
            fh.write(A.to_wav_bytes(bg))
    elif os.path.exists(path):
        os.remove(path)
    return metrics


def remove_model(name, machines):
    """Go back to the simulated model for these machines. Recordings are kept."""
    for f in (f"{name}.joblib", f"{name}_metrics.json"):
        p = os.path.join(M.MODEL_DIR, f)
        if os.path.exists(p):
            os.remove(p)
    for code in machines:
        p = os.path.join(S.DATA, "backgrounds", f"{code}.wav")
        if os.path.exists(p):
            os.remove(p)


def roc_chart(m):
    df = pd.DataFrame({"fa": np.array(m["roc_fpr"]) * 100, "det": np.array(m["roc_tpr"]) * 100})
    df["order"] = range(len(df))
    guess = alt.Chart(pd.DataFrame({"fa": [0, 100], "det": [0, 100]})).mark_line(color="#999", strokeDash=[4, 4], strokeWidth=1.5).encode(x="fa:Q", y="det:Q")
    text = alt.Chart(pd.DataFrame({"fa": [62], "det": [52], "t": ["guessing"]})).mark_text(color=INK2, fontSize=12, align="left").encode(x="fa:Q", y="det:Q", text="t:N")
    line = alt.Chart(df).mark_line(color="#257de0", strokeWidth=2, interpolate="step-after", point=alt.OverlayMarkDef(size=50, color="#257de0")).encode(
        x=alt.X("fa:Q", title="False alarms (%)", scale=alt.Scale(domain=[0, 100]), axis=alt.Axis(tickCount=5, **AX)),
        y=alt.Y("det:Q", title="Faults caught (%)", scale=alt.Scale(domain=[0, 102], nice=False), axis=alt.Axis(values=[0, 25, 50, 75, 100], **AX)),
        order="order:Q", tooltip=[alt.Tooltip("fa:Q", title="False alarms %", format=".0f"), alt.Tooltip("det:Q", title="Faults caught %", format=".0f")])
    return (guess + text + line).properties(height=270).configure_view(strokeWidth=0)


def histogram(m):
    top = min(max(m["abnormal_index"] + m["normal_index"] + [2.6]), 8)
    edges = np.linspace(min(min(m["normal_index"]), -0.5), top, 22)
    rows = []
    for name, v in (("Normal", m["normal_index"]), ("Abnormal", m["abnormal_index"])):
        h, _ = np.histogram(np.clip(v, edges[0], edges[-1]), edges)
        rows += [{"a": a, "b": b, "Clips": int(c), "Test clips": name} for a, b, c in zip(edges[:-1], edges[1:], h) if c]
    bars = alt.Chart(pd.DataFrame(rows)).mark_bar(opacity=.8, cornerRadiusTopLeft=3, cornerRadiusTopRight=3, stroke="#fff").encode(
        x=alt.X("a:Q", title="Anomaly level (last bar includes everything higher)", axis=alt.Axis(tickCount=8, grid=False, **{k: v for k, v in AX.items() if k != "gridColor"})), x2="b:Q",
        y=alt.Y("Clips:Q", stack=None, scale=alt.Scale(zero=True), axis=alt.Axis(tickMinStep=1, format="d", **AX)), y2=alt.datum(0),
        color=alt.Color("Test clips:N", sort=["Normal", "Abnormal"], scale=alt.Scale(domain=["Normal", "Abnormal"], range=["#257de0", "#f47230"]),
                        legend=alt.Legend(title=None, orient="top", labelColor=INK2, labelFontSize=13)),
        tooltip=["Test clips:N", "Clips:Q", alt.Tooltip("a:Q", title="from", format=".1f"), alt.Tooltip("b:Q", title="to", format=".1f")])
    lines = pd.DataFrame({"x": [1.0, 2.0], "t": ["warning", "fault"]})
    rule = alt.Chart(lines).mark_rule(color="#191919", strokeWidth=1.5, strokeDash=[4, 3]).encode(x="x:Q")
    text = lambda i, side, dx: alt.Chart(lines.iloc[[i]]).mark_text(align=side, dx=dx, color=INK2, fontSize=12, baseline="top").encode(
        x="x:Q", y=alt.value(2), text="t:N")
    return (bars + rule + text(0, "right", -4) + text(1, "left", 4)).properties(height=270).configure_view(strokeWidth=0)


def show(m):
    if m.get("synthetic"):
        st.warning("SIMULATED sounds. These numbers prove that the software works, not that it works in a real mill.")
    rng = lambda r: f"true rate likely {r[0]:.0f} to {r[1]:.0f}%"
    items = []
    if "auc" in m:
        items += [("AUC", f"{m['auc']:.3f}", "1.0 perfect, 0.5 guessing"),
                  ("Faults caught", f"{m['detected']} of {m['test_abnormal']}", rng(m["detected_range"]))]
    items.append(("False alarms", f"{m['false_alarms']} of {m['test_normal']}", rng(m["false_alarm_range"])))
    if m.get("hint_total"):
        items.append(("Likely cause correct", f"{m['hint_correct']} of {m['hint_total']}", "of the faults caught"))
    tiles(items)
    st.caption(f"Three separate sets: {m['train_clips']} clips to learn from, {m['limit_clips']} to set the warning and fault lines, "
               f"and {m['test_normal']} normal + {m['test_abnormal']} abnormal clips used only for this test."
               + (f" {m['skipped_clips']} clips were skipped (too short, too quiet or with talking)." if m.get("skipped_clips") else "")
               + (" Hall noise was subtracted." if m.get("background_used") else ""))
    if "auc" not in m:
        st.info("Add abnormal clips to measure AUC and how many faults are caught.")
        return
    if m["test_normal"] < 10 or m["test_abnormal"] < 10:
        st.caption("⚠️ This is a small test, so the numbers can change a lot with more clips. Say this when you present them.")
    a, b = st.columns(2, gap="large")
    a.markdown("**ROC curve**")
    a.altair_chart(roc_chart(m), width="stretch")
    b.markdown("**How far each test clip is from normal**")
    b.altair_chart(histogram(m), width="stretch")


def page():
    ms = S.load()["machines"]
    hero("Train AI", "AI ko sirf theek machine ki awaaz sikhayein. (Teach it only what normal sounds like)")
    done = st.session_state.pop("trained", None)
    if done:
        st.success(f"Model **{done['name']}** is ready. {ms[done['code']]['name']} is now judged by it, on all pages.")

    with st.container(border=True):
        c1, c2 = st.columns(2)
        codes = list(ms)
        code = c1.selectbox("1. Which machine is this?", codes, index=codes.index("F20") if "F20" in codes else 0,
                            format_func=lambda c: f"{ms[c]['name']} · {ms[c]['hall']} · {c}")
        sets = datasets()
        other = "A folder on this computer..."
        pick = c2.selectbox("2. Which recordings?", sets + [other], help="Sets you made on the Record Dataset page appear here.")
        if pick == other:
            root = st.text_input("Folder that contains 'normal' and, if you have it, 'abnormal' (for example one MIMII machine, such as fan/id_00)",
                                 placeholder="/Users/you/Downloads/fan/id_00").strip().strip("'\"")
            name = clean_name("_".join([p for p in root.split("/") if p][-2:])) if root else ""
        else:
            root, name = os.path.join(S.DATA, pick), clean_name(pick)
        normal, abnormal, background = ([], [], []) if not root else (M.list_wavs(os.path.join(root, k)) for k in ("normal", "abnormal", "background"))
        if root:
            st.markdown(f"Found **{len(normal)}** normal, **{len(abnormal)}** abnormal and **{len(background)}** background clips."
                        + (f" The first {MAX_CLIPS} spread over each folder will be used." if max(len(normal), len(abnormal)) > MAX_CLIPS else ""))
            if len(normal) < M.MIN_NORMAL:
                st.warning(f"At least {M.MIN_NORMAL} normal clips are needed. 25 or more is better.")
            if normal and not background:
                st.caption("No background clip, so hall noise will not be subtracted for this machine.")
        if st.button("3. Train", type="primary", icon=":material/neurology:", disabled=len(normal) < M.MIN_NORMAL or not name):
            bar = st.progress(0.0, text="Starting...")
            try:
                train(name, code, ms[code]["kind"], normal, abnormal, background,
                      progress=lambda p, t: bar.progress(min(max(p, 0.0), 1.0), text=t))
            except ValueError as e:
                st.error(f"Training stopped. {e}")
            except Exception as e:
                st.error(f"Training did not work: {e}")
            else:
                st.session_state["trained"] = {"name": name, "code": code}
                st.rerun()

    st.subheader("Results")
    results = {}
    for n in M.MachineModel.available():
        p = os.path.join(M.MODEL_DIR, f"{n}_metrics.json")
        if os.path.exists(p):
            with open(p) as fh:
                results[n] = json.load(fh)
    if not results:
        return
    order = sorted(results, key=lambda n: (results[n].get("synthetic", False), n))
    # the model just trained stays chosen on later reruns, so "remove" can never hit another model
    if done and done["name"] in order:
        st.session_state["model_pick"] = done["name"]
    if st.session_state.get("model_pick") not in order:
        st.session_state["model_pick"] = "demo_loom" if results[order[0]].get("synthetic") and "demo_loom" in order else order[0]
    n = st.selectbox("Model", order, key="model_pick", label_visibility="collapsed",
                     format_func=lambda n: f"{n} · {'simulated sound' if results[n].get('synthetic') else 'real recordings'}")
    m = results[n]
    show(m)
    if not m.get("synthetic"):
        with st.popover("Stop using this model", type="tertiary"):
            st.write("The machine goes back to the simulated model. Your recordings are kept, so you can train again.")
            if st.button("Yes, remove the model"):
                remove_model(n, m["machines"])
                st.rerun()
    with st.expander("How the AI works"):
        st.markdown("""
1. The sound becomes a picture of 64 frequency bands over time (log-mel spectrogram).
2. An **autoencoder** learns to redraw pictures of *normal* sound. It redraws a strange sound badly.
3. The redrawing mistake in each band is compared with this machine's usual mistake. That gives the anomaly level.
4. Normal clips it has never heard set the lines: 1 is the warning line and 2 is the fault line.
5. The level becomes a health number from 0 to 100.

No broken machine is needed for training. Abnormal clips are only used to test it.""")
