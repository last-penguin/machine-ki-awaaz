"""Future scope: a list only. Nothing on this page is built."""
import streamlit as st
from .theme import block, hero

IDEAS = [
    ("Clip-on sensor kit", "Vibration, temperature and current sensors for machines that fail quietly. Same AI, more signals."),
    ("Fault type classification", "Needs many labelled recordings of real faults. Today the app gives a rule-based hint only."),
    ("Sound source location", "Several microphones together could point to the part of the machine that makes the noise."),
    ("TinyML on a Rs 1,500 chip", "The AI runs on a small chip on the machine, with no phone or laptop needed."),
    ("Multi-factory view", "One screen for an owner with several mills."),
    ("Federated learning", "Mills improve a shared AI without sending their recordings to anyone."),
    ("Sound and fabric quality", "Study whether a change in loom sound comes before fabric defects."),
    ("Generator monitoring", "The same method for diesel generators, which every mill depends on."),
    ("Trained voice-activity detector", "Replaces today's simple speech check, so quiet voices are removed too."),
]


def page():
    hero("Future Scope", "Aage ka mansooba. (Plans only, not built yet)")
    st.caption("Nothing on this page works today. It shows where the project can go next.")
    cards = "".join(f"<div class='mk-kpi' style='padding:18px 20px'><div style='font-size:18px;font-weight:700'>{a}</div>"
                    f"<div style='font-size:15px;color:#555;line-height:1.45;margin-top:6px'>{b}</div></div>" for a, b in IDEAS)
    block(f"<div style='display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:14px'>{cards}</div>")
