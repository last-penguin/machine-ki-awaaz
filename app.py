"""
Machine ki Awaaz: AI that listens to machines.
Start it by double-clicking start.command. Each page lives in its own file in ui/.
"""
import os
import streamlit as st
import matplotlib
matplotlib.use("Agg")

from core import state as S
from core.demo_data import write_demo_clips
from core.model import MODEL_DIR, MachineModel, train_demo_models
from ui import (check_page, floor, future_page, log_page, record_page, repair_page, report_page, settings_page,
                theme, train_page, usage_page)

st.set_page_config(page_title="Machine ki Awaaz", page_icon=":material/graphic_eq:", layout="wide")
st.markdown(theme.CSS, unsafe_allow_html=True)


@st.cache_resource(show_spinner="Loading AI models...", max_entries=2)
def _load_models(stamp):
    return [m for m in map(MachineModel.load, MachineModel.available()) if m is not None]


def get_models():
    """All models. Each machine is judged by the model that knows it (core.model.pick_model)."""
    def stamp():
        return tuple((n, os.path.getmtime(os.path.join(MODEL_DIR, f"{n}.joblib"))) for n in MachineModel.available())
    machines = S.load()["machines"]
    models = _load_models(stamp())
    if not {m["kind"] for m in machines.values()} <= {m.kind for m in models if m.synthetic}:
        bar = st.progress(0.0, text="First run: preparing the demo AI (one time, 1 to 2 minutes)...")
        train_demo_models(machines, progress=lambda p, t: bar.progress(min(max(p, 0.0), 1.0), text=f"First run · {t}"))
        bar.empty()
        models = _load_models(stamp())
    if not os.path.exists(os.path.join(S.DATA, "demo_clips", "shift_on_off.wav")):
        with st.spinner("Making simulated demo clips..."):
            write_demo_clips(S.DATA, machines)
    return models


FLOOR, CHECK, REPAIR = ":material/factory: Factory Floor", ":material/mic: Walk-around Check", ":material/build: Repair Assistant"


def goto(name, code):
    """Used as a button callback: open a page with this machine already chosen."""
    st.session_state["nav"] = {"check": CHECK, "repair": REPAIR}[name]
    st.session_state["last_code"] = code
    st.query_params["machine"] = code


PAGES = {
    FLOOR: lambda models: floor.page(goto),
    CHECK: lambda models: check_page.page(models, goto),
    REPAIR: lambda models: repair_page.page(models, goto),
    ":material/edit_note: Voice Log": lambda models: log_page.page(),
    ":material/timer: Machine Usage": lambda models: usage_page.page(),
    ":material/summarize: Shift Report": lambda models: report_page.page(),
    ":material/neurology: Train AI": lambda models: train_page.page(),
    ":material/library_music: Record Dataset": lambda models: record_page.page(),
    ":material/settings: Settings": lambda models: settings_page.page(),
    ":material/rocket_launch: Future Scope": lambda models: future_page.page(),
}

st.sidebar.markdown("## :material/graphic_eq: Machine ki Awaaz")
st.sidebar.caption("AI that listens to machines")
# a QR code or a floor tile opens the check page; after that the menu decides
st.session_state.setdefault("nav", st.session_state.pop("reset_nav", None) or (CHECK if st.query_params.get("machine") else FLOOR))
page = st.sidebar.radio("Go to", list(PAGES), key="nav", label_visibility="collapsed")
if page not in (CHECK, REPAIR):
    st.query_params.clear()               # so a browser refresh does not jump to the check page
models = get_models()
real = sum(not m.synthetic for m in models)
st.sidebar.caption(f"AI: {real} model{'s' if real > 1 else ''} trained on real recordings, the rest on **simulated** sound" if real
                   else "AI: demo models trained on **simulated** sound")
st.sidebar.caption(":material/lock: Machine sound only · speech removed · works offline")
PAGES[page](models)
