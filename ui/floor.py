"""Factory Floor: the whole mill at a glance. Refreshes by itself every 5 seconds."""
import datetime as dt
import altair as alt
import pandas as pd
import streamlit as st

from core import state as S
from .theme import (CAUSE, COLOR, GRID, INK, INK2, block, dot, esc, how_long, rupees, sparkline)

ORDER = {"Fault": 0, "Warning": 1, "Healthy": 2}


def _header(s):
    ms = s["machines"].values()
    n = {k: sum(m["status"] == k for m in ms) for k in COLOR}
    bad = n["Warning"] + n["Fault"]
    sim = sum(bool(m.get("simulated")) for m in ms)
    repairs, saved = S.savings(s)
    demo = sum(S.counts_as_saving(r) and r.get("simulated", False) for r in s["repairs"])
    live = f"{bad} machine{'s' if bad > 1 else ''} ko tawajjo chahiye" if bad else "Sab machinein theek hain"
    block(f"""<div class='mk-hero'><div><h1>Factory Floor</h1><p>{esc(s['settings']['factory'])}</p></div>
      <div class='mk-live'>{live}</div></div>
    <div class='mk-kpis'>
      <div class='mk-kpi'><div class='l'>{dot('Healthy')}Healthy</div><div class='v'>{n['Healthy']}</div><div class='s'>of {len(ms)} machines</div></div>
      <div class='mk-kpi'><div class='l'>{dot('Warning')}Warning</div><div class='v'>{n['Warning']}</div><div class='s'>check today</div></div>
      <div class='mk-kpi'><div class='l'>{dot('Fault')}Fault</div><div class='v'>{n['Fault']}</div><div class='s'>check now</div></div>
      <div class='mk-kpi'><div class='l'>Proven repairs</div><div class='v'>{repairs}</div><div class='s'>{f'{demo} with demo clips' if demo else 'checked by sound'}</div></div>
      <div class='mk-kpi'><div class='l'>Estimated savings</div><div class='v'>{rupees(saved)}</div><div class='s'>{repairs} × {rupees(s['settings']['breakdown_cost'])} per breakdown</div></div>
    </div>""")
    if sim:
        st.caption(f"{sim} of {len(ms)} machines show **simulated** readings. A machine's reading becomes a measured one "
                   "after the first Walk-around Check with real sound.")


def _attention(s, goto):
    bad = sorted(((c, m) for c, m in s["machines"].items() if m["status"] != "Healthy"),
                 key=lambda cm: (ORDER[cm[1]["status"]], cm[1]["health"]))
    st.subheader("Needs attention")
    if not bad:
        block("<div class='mk-ok'>✓ Koi masla nahi. Sab machinein normal awaaz de rahi hain. (No problems)</div>")
        return
    again = False
    for code, m in bad:
        ur, en = CAUSE.get(m.get("cause"), CAUSE[None])
        t = how_long(m.get("since"))
        c = st.columns([6, 1.3, 1.3], vertical_alignment="center")
        with c[0]:
            block(f"""<div class='mk-alert {m['status']}'><div class='t'>{dot(m['status'])}{esc(m['name'])}
              <span class='mk-chip'>{esc(m['hall'])}</span><span class='mk-chip'>Health {m['health']}/100</span>
              {f"<span class='mk-chip'>Abnormal for {t}</span>" if t else ""}
              {"<span class='mk-chip'>simulated</span>" if m.get('simulated') else ""}</div>
              <div class='u'>{ur}</div><div class='e'>{en}</div></div>""")
        again |= c[1].button("Check", key=f"fc_{code}", icon=":material/mic:", width="stretch",
                             on_click=goto, args=("check", code), help=f"Record {m['name']} now")
        again |= c[2].button("Repair", key=f"fr_{code}", icon=":material/build:", width="stretch", type="primary",
                             on_click=goto, args=("repair", code), help=f"Start the repair guide for {m['name']}")
    if again:
        st.rerun()                      # leave this auto-refreshing part and open the other page


def _tile(code, m):
    if m.get("simulated"):
        when = f"simulated clip, {how_long(m['last_check'])}" if m["history"] else "simulated"
    else:
        t = how_long(m["last_check"])
        when = "checked just now" if t == "just now" else f"checked {t} ago"
    return (f"<a class='mk-tile {m['status']}' href='?machine={esc(code)}' target='_self' "
            f"aria-label='{esc(m['name'])}, {m['status']}, health {m['health']}. Open check'>"
            f"<div class='t'>{dot(m['status'])}{esc(m['name'])}</div>"
            f"<div class='h'>{m['health']}<small> /100 · {m['status']}</small></div>"
            f"{sparkline([p['health'] for p in S.trend(m)][-15:])}"
            f"<div class='m'>{esc(code)} · {when}</div></a>")


def _grid(s, hall):
    ms = s["machines"]
    if hall == "Only problems":
        items = {c: m for c, m in ms.items() if m["status"] != "Healthy"}
    else:
        items = {c: m for c, m in ms.items() if hall in (None, "All halls", m["hall"])}
    if not items:
        block("<div class='mk-ok'>✓ No machines with problems.</div>")
    out = ""
    for h in sorted({m["hall"] for m in items.values()}):
        group = {c: m for c, m in items.items() if m["hall"] == h}
        avg = sum(m["health"] for m in group.values()) / len(group)
        out += (f"<div class='mk-hall'>{esc(h)}<span>{len(group)} machine{'s' if len(group) > 1 else ''}, "
                f"average health {avg:.0f}</span></div>"
                f"<div class='mk-grid'>{''.join(_tile(c, m) for c, m in group.items())}</div>")
    if out:
        block(out)


def _ranking(s):
    st.subheader("Ranking board")
    st.caption("Worst machine first. Click a column name to sort another way.")
    rows = []
    for code, m in s["machines"].items():
        t = S.trend(m)
        week = dt.datetime.now() - dt.timedelta(days=7)
        old = [p["health"] for p in t if dt.datetime.strptime(p["time"], "%Y-%m-%d %H:%M") <= week]
        rows.append({"Machine": m["name"], "Hall": m["hall"], "Status": m["status"], "Health": m["health"],
                     "7-day change": m["health"] - old[-1] if old else None,
                     "Trend": [p["health"] for p in t][-15:],
                     "Data": "simulated" if m.get("simulated") else "measured"})
    df = pd.DataFrame(rows).sort_values("Health", kind="stable").reset_index(drop=True)
    df.insert(0, "#", df.index + 1)
    st.dataframe(df, hide_index=True, height=388, column_config={
        "#": st.column_config.NumberColumn(width="small"),
        "Health": st.column_config.ProgressColumn(min_value=0, max_value=100, format="%d"),
        "7-day change": st.column_config.NumberColumn(format="%+d"),
        "Trend": st.column_config.LineChartColumn("Last 14 days", y_min=0, y_max=100)})


def trend_chart(m):
    """Health over time. Simulated points are hollow on a dashed line, measured points are solid."""
    df = pd.DataFrame(S.trend(m))
    df["time"] = pd.to_datetime(df["time"])
    df["status"] = ["Fault" if h <= 30 else "Warning" if h <= 60 else "Healthy" for h in df["health"]]
    last = df["time"].max()
    df["end"] = last
    x = alt.X("time:T", title=None, axis=alt.Axis(format="%d %b", tickCount=7, grid=False, labelColor=INK2,
                                                  domainColor="#c2c2c2", tickColor="#c2c2c2", labelFontSize=13))
    y = alt.Y("health:Q", title="Health", scale=alt.Scale(domain=[0, 100]),
              axis=alt.Axis(values=[0, 30, 60, 100], gridColor=GRID, labelColor=INK2, titleColor=INK2,
                            domain=False, ticks=False, labelFontSize=13))
    tip = [alt.Tooltip("time:T", title="Time", format="%d %b %Y, %I:%M %p"), alt.Tooltip("health:Q", title="Health"),
           alt.Tooltip("status:N", title="Status"), alt.Tooltip("data:N", title="Data")]
    kind = alt.Scale(domain=["simulated", "measured"], range=[[5, 4], [1, 0]])
    rules = pd.DataFrame({"y": [60, 30], "t": ["Warning below 60", "Fault below 30"], "c": [COLOR["Warning"], COLOR["Fault"]],
                          "x": [df["time"].min()] * 2})
    base = alt.Chart(df)
    hover = alt.selection_point(nearest=True, on="pointerover", fields=["time"], empty=False, clear="pointerout")
    layers = [
        alt.Chart(rules).mark_rule(strokeWidth=1.5).encode(y="y:Q", color=alt.Color("c:N", scale=None)),
        alt.Chart(rules).mark_text(align="left", dy=9, dx=2, color=INK2, fontSize=12).encode(x="x:T", y="y:Q", text="t:N"),
        base.mark_line(color=INK, strokeWidth=2).encode(x=x, y=y, strokeDash=alt.StrokeDash("data:N", scale=kind, legend=None)),
        base.mark_point(size=70, strokeWidth=2, stroke=INK, opacity=1).encode(
            x=x, y=y, fill=alt.Fill("data:N", scale=alt.Scale(domain=["simulated", "measured"], range=["#ffffff", INK]),
                                    legend=None)),
        base.mark_rule(color="#999").encode(x=x, opacity=alt.condition(hover, alt.value(.6), alt.value(0)), tooltip=tip).add_params(hover),
    ]
    return alt.layer(*layers).properties(height=290).configure_view(strokeWidth=0)


def _trend(s):
    ms = s["machines"]
    st.subheader("Health trend")
    codes = sorted(ms, key=lambda c: ms[c]["health"])
    pick = st.selectbox("Machine", codes, format_func=lambda c: f"{ms[c]['name']} · {ms[c]['hall']} · health {ms[c]['health']}",
                        key="trend_pick", label_visibility="collapsed")
    st.altair_chart(trend_chart(ms[pick]), width="stretch")
    st.caption("○ dashed = simulated day   ● solid = measured by a real check")
    real = ms[pick]["history"]
    if real:
        with st.expander(f"Measured checks of {ms[pick]['name']} ({len(real)})"):
            st.dataframe(pd.DataFrame(real)[["time", "health", "status", "cause", "source"]][::-1], hide_index=True)


def page(goto):
    """goto(page, machine code) opens another page with that machine already chosen."""
    @st.fragment(run_every=5)
    def live():
        if "Factory Floor" not in st.session_state.get("nav", "Factory Floor"):
            st.rerun()                  # another page was chosen while this part was refreshing
        s = S.load()
        _header(s)
        _attention(s, goto)
        st.subheader("All machines")
        halls = sorted({m["hall"] for m in s["machines"].values()})
        hall = st.pills("Filter by hall", ["All halls"] + halls + ["Only problems"], default="All halls",
                        key="hall", label_visibility="collapsed")
        st.caption("Tap a machine to check it.")
        _grid(s, hall)

    live()
    s = S.load()
    _trend(s)
    _ranking(s)
