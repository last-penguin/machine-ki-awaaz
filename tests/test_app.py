"""Open every page the way a user would, and walk through check -> save -> repair."""
import os, shutil
import pytest
from streamlit.testing.v1 import AppTest
from core import state
from ui.sound import DEMO, demo_clips

APP = os.path.join(state.ROOT, "app.py")


@pytest.fixture
def app():
    """Runs on the real app folder, but puts your saved data back afterwards."""
    keep = state.STATE_PATH + ".test-backup"
    had = os.path.exists(state.STATE_PATH)
    if had:
        shutil.copy2(state.STATE_PATH, keep)
    ev = os.path.join(state.DATA, "evidence")
    before = set(os.listdir(ev)) if os.path.isdir(ev) else set()
    state.reset()
    yield AppTest.from_file(APP, default_timeout=180).run()
    for f in (set(os.listdir(ev)) if os.path.isdir(ev) else set()) - before:
        os.remove(os.path.join(ev, f))
    if had:
        os.replace(keep, state.STATE_PATH)
    else:
        os.remove(state.STATE_PATH)


def go(app, word):
    nav = app.sidebar.radio[0]
    nav.set_value(next(o for o in nav.options if word in o)).run()
    assert not app.exception, (word, [e.value for e in app.exception])


def press(app, word):
    next(b for b in app.button if word in b.label).click().run()
    assert not app.exception, [e.value for e in app.exception]


def test_every_page_opens(app):
    for option in app.sidebar.radio[0].options:
        go(app, option)


def choose_demo(app, page_key, code, clip):
    app.session_state[f"src_{page_key}_{code}"] = DEMO
    app.run()
    box = next(b for b in app.selectbox if b.label == "Demo clip")
    box.set_value(next(o for o in demo_clips(code) if clip in o)).run()
    assert not app.exception, [e.value for e in app.exception]


def button(app, word):
    return next(b for b in app.button if word in b.label)


def test_check_save_repair_verify(app):
    go(app, "Walk-around")
    next(b for b in app.selectbox if b.label == "Machine").set_value("L07").run()
    choose_demo(app, "check", "L07", "bearing")
    assert button(app, "Start repair").disabled                  # must save the 'before' first
    press(app, "Save check")
    assert button(app, "Saved").disabled                         # cannot be saved twice
    m = state.load()["machines"]["L07"]
    assert len(m["history"]) == 1 and m["status"] != "Healthy" and m["cause"] == "bearing"
    assert m["simulated"]                                        # a demo clip stays labelled simulated
    assert os.path.exists(os.path.join(state.DATA, "evidence", m["history"][-1]["clip"]))

    press(app, "Start repair")
    assert "Repair" in app.sidebar.radio[0].value
    assert button(app, "Repair shuru").disabled                  # no technician name yet
    next(i for i in app.text_input if "Technician" in i.label).set_value("Aslam").run()
    press(app, "Repair shuru")

    assert button(app, "Steps dikhayein").disabled               # safety gate closed
    app.session_state["said_power_off"] = "L07"                  # spoken: "power band kar di"
    app.run()
    assert app.checkbox(key="gate_power_L07").value and not app.exception
    assert button(app, "Steps dikhayein").disabled               # power alone is not enough
    app.checkbox(key="gate_tag_L07").check().run()
    press(app, "Steps dikhayein")

    press(app, "Agla")
    press(app, "Ruko")
    assert button(app, "Agla").disabled                          # paused
    again = AppTest.from_file(APP, default_timeout=180)          # phone refreshed in the middle
    again.query_params["machine"] = "L07"
    again.run()
    go(again, "Repair")
    app = again
    press(app, "Jaari")
    press(app, "Madad")
    page = " ".join(md.value for md in app.markdown)
    assert "Loom 07" in page and "Step 2/6" in page and "Aslam" in page
    for _ in range(5):
        press(app, "Agla")
    assert button(app, "Power on").disabled                      # guards and people first
    app.checkbox(key="gate_clear_L07").check().run()
    press(app, "Power on")

    choose_demo(app, "after0", "L07", "bearing")                 # still faulty -> back to the safety gate
    press(app, "Dobara repair")
    assert state.load()["active_repairs"]["L07"]["stage"] == "safety"
    assert button(app, "Steps dikhayein").disabled and not app.checkbox(key="gate_power_L07").value
    app.checkbox(key="gate_power_L07").check().run()
    app.checkbox(key="gate_tag_L07").check().run()
    press(app, "Steps dikhayein")
    for _ in range(6):
        press(app, "Agla")
    app.checkbox(key="gate_clear_L07").check().run()
    press(app, "Power on")
    choose_demo(app, "after1", "L07", "after_repair")
    app.multiselect[0].set_value(["Grease"]).run()
    press(app, "Save repair")

    s = state.load()
    r = s["repairs"][-1]
    assert r["verified"] and r["technician"] == "Aslam" and r["parts"] == ["Grease"]
    assert r["rounds"] == 2 and r["help_calls"] == 1 and r["simulated"] and len(r["step_seconds"]) == 6
    assert s["machines"]["L07"]["status"] == "Healthy" and not s["active_repairs"]
    assert state.savings(s)[0] == 1
    go(app, "Factory Floor")


def test_repair_without_before_recording_is_not_counted(app):
    go(app, "Repair")
    next(b for b in app.selectbox if b.label == "Machine").set_value("P17").run()
    next(i for i in app.text_input if "Technician" in i.label).set_value("Bilal").run()
    press(app, "Repair shuru")
    for k in ("power", "tag"):
        app.checkbox(key=f"gate_{k}_P17").check().run()
    press(app, "Steps dikhayein")
    for _ in range(5):
        press(app, "Agla")
    app.checkbox(key="gate_clear_P17").check().run()
    press(app, "Power on")
    choose_demo(app, "after0", "P17", "after_repair")
    press(app, "Save repair")
    s = state.load()
    assert not s["repairs"][-1]["verified"] and state.savings(s) == (0, 0)


def test_every_cause_has_a_clear_alert(app, machines, models):
    import numpy as np
    from core.audio import load_audio
    from core.check import check_clip
    from ui.check_page import alert_text, change_chart, in_plain_words, spectrogram_fig
    from ui.words import alert
    for code in ("L03", "P17", "C19", "F20"):
        for path in demo_clips(code):
            clean, r = check_clip(models, load_audio(path), code, machines[code])
            assert r["status"] == "Healthy" or r["cause"], path
            assert ("healthy" in path or "after" in path) == (r["status"] == "Healthy"), path
            assert all(alert(machines[code], r["status"], r["cause"]))
            assert machines[code]["name"] in alert_text(machines[code], r) and in_plain_words(r)
            change_chart(r["diff"]).to_dict()
        spectrogram_fig(clean["evidence"])


def test_qr_points_to_the_machine(machines):
    from core import qr
    assert qr.machine_url("https://192.168.1.5:8502/", "L07") == "https://192.168.1.5:8502/?machine=L07"
    assert qr.label_sheet(machines, "http://x:8501", "Mill").startswith(b"%PDF")


def test_floor_buttons_open_the_right_machine(app):
    for label, title in (("Check", "Walk-around"), ("Repair", "Repair")):
        go(app, "Factory Floor")
        [b for b in app.button if b.label == label][1].click().run()      # second card = Loom 07
        assert not app.exception
        assert title in app.sidebar.radio[0].value
        box = next(b for b in app.selectbox if "Machine" in b.label)
        assert box.value == "L07"


def test_simulated_history_is_never_evidence():
    s = state._initial()
    for code, m in s["machines"].items():
        if m.get("real_recordings"):            # P21 has real checks only, no simulated days
            assert all(p["data"] == "measured" for p in state.trend(m))
            continue
        t = state.trend(m)
        assert len(t) == 15 and t[-1]["health"] == m["health"] and {p["data"] for p in t} == {"simulated"}
        assert state.before_repair(s, code) is None


def test_small_helpers():
    import datetime as dt
    from ui.theme import how_long, rupees
    now = dt.datetime(2026, 12, 16, 15, 0)
    assert [how_long(t, now) for t in ("2026-12-16 15:00", "2026-12-16 14:20", "2026-12-16 11:20", "2026-12-14 10:00", None)] \
        == ["just now", "40 min", "3 h 40 min", "2 d 5 h", None]
    assert [rupees(n) for n in (0, 50000, 200000, 1250000, 30000000)] \
        == ["Rs 0", "Rs 50,000", "Rs 2 lakh", "Rs 12.5 lakh", "Rs 3 crore"]


def test_fresh_background_fixes_a_louder_hall(app):
    """Hall 1.5x louder than the saved background: a new background clip must reach the check."""
    import numpy as np
    from core import demo_data as D
    m = state.load()["machines"]["L03"]
    go(app, "Walk-around")
    next(b for b in app.selectbox if b.label == "Machine").set_value("L03").run()
    choose_demo(app, "check", "L03", "bearing")
    assert any("louder than usual" in c.value for c in app.caption)
    app.session_state["fresh_bg_L03"] = D.hall_noise(m["hall"], rng=np.random.default_rng(1))
    app.run()
    assert not app.exception and not any("louder than usual today? " in c.value for c in app.caption)
