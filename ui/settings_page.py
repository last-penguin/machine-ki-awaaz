"""Factory details, QR labels, reset."""
import streamlit as st

from core import qr
from core import state as S
from .theme import hero, rupees


def page():
    s = S.load()
    hero("Settings", "Factory ki maloomat, QR labels aur demo reset")
    if st.session_state.pop("reset_done", False):
        st.success("Demo factory is fresh again.")
    with st.form("factory"):
        c1, c2, c3 = st.columns(3)
        name = c1.text_input("Factory name", s["settings"]["factory"])
        cost = c2.number_input("Cost of one breakdown (Rs)", 10000, 10000000, int(s["settings"]["breakdown_cost"]), step=10000,
                               help="Your own estimate: lost production + parts + labour. Savings are this × proven repairs.")
        eng = c3.text_input("Senior engineer (gets the help messages)", s["settings"].get("engineer", "Imran"))
        if st.form_submit_button("Save", type="primary", icon=":material/save:"):
            s = S.load()
            s["settings"].update(factory=name.strip() or s["settings"]["factory"], breakdown_cost=int(cost), engineer=eng.strip() or "Imran")
            S.save(s)
            st.success(f"Saved. One breakdown = {rupees(cost)}.")

    st.subheader("QR labels")
    auto, mic = qr.app_address()
    base = st.text_input("Address inside the QR codes", auto, help="Filled in from this laptop's Wi-Fi address.")
    st.caption("The Wi-Fi address can change, so print the labels on the network you will use."
               + ("" if mic else " For the phone's microphone, open start_phone.command first."))
    st.download_button("Download label sheet (PDF, A4)", lambda: qr.label_sheet(s["machines"], base, s["settings"]["factory"]),
                       "machine_qr_labels.pdf", "application/pdf", icon=":material/print:", type="primary")
    with st.expander("See all QR codes"):
        cols = st.columns(5)
        for i, (code, m) in enumerate(s["machines"].items()):
            cols[i % 5].image(qr.png(qr.qr_image(qr.machine_url(base, code), 4)), caption=f"{m['name']} · {code}", width=130)

    st.subheader("Reset the demo")
    st.caption("Use this before a presentation. It clears checks, repairs, notes and shifts. Trained models and recorded sets stay.")
    with st.popover("Reset demo data", icon=":material/restart_alt:"):
        st.write(f"This permanently clears {sum(len(m['history']) for m in s['machines'].values())} checks, {len(s['repairs'])} repairs, "
                 f"{len(s['voice_logs'])} notes and {len(s['worker_sessions'])} shifts. Factory settings stay.")
        if st.button("Yes, reset", type="primary"):
            keep = s["settings"]
            s = S.reset()
            s["settings"] = keep
            S.save(s)
            nav = st.session_state.get("nav")
            st.session_state.clear()
            st.session_state.update(reset_done=True, reset_nav=nav)
            st.rerun()
