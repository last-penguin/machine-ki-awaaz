"""Look and feel shared by all pages: colours, tiles, cards, small formatting helpers."""
import base64
import datetime as dt
import html
import streamlit as st

GOOD, WARN, BAD = "#0aac23", "#fbb315", "#dc3c3d"      # used ONLY for machine status
INK, INK2, GRID, BRAND = "#191919", "#666666", "#e7e7e7", "#0b7a75"
COLOR = {"Healthy": GOOD, "Warning": WARN, "Fault": BAD}
SIGN = {"Healthy": "✓", "Warning": "!", "Fault": "✕"}   # status is never shown by colour alone

# cause -> (Roman Urdu, English)
CAUSE = {
    "bearing": ("Bearing ki tez seeti jaisi awaaz", "High whine, likely a worn bearing"),
    "rubbing": ("Koi purza ragar kha raha hai ya dheela hai", "Scraping, likely a rubbing or loose part"),
    "imbalance": ("Machine jhool rahi hai: balance ya belt dekhein", "Uneven swing, likely imbalance or belt"),
    "general": ("Awaaz badli hui hai: aam muaina karein", "Sound has changed, needs a general inspection"),
    None: ("Awaaz badli hui hai", "Sound has changed"),
}

CSS = """
<style>
[data-testid="stMainBlockContainer"]{padding-top:2.2rem;padding-bottom:3rem;max-width:1400px}
.mk{font-family:inherit;color:#191919}
.mk *{box-sizing:border-box}
.mk a{color:inherit;text-decoration:none}
.mk-hero{background:linear-gradient(110deg,#06403d,#0b7a75);color:#fff;border-radius:16px;padding:20px 24px;
  display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap}
.mk-hero h1{font-size:28px;line-height:1.2;margin:0;padding:0;color:#fff;font-weight:700}
.mk-hero p{margin:4px 0 0;font-size:15px;color:#d5ecea}
.mk-live{background:rgba(255,255,255,.14);border-radius:99px;padding:8px 16px;font-size:15px;font-weight:600}
.mk-kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin-top:14px}
.mk-kpi{background:#fff;border:1px solid rgba(11,11,11,.10);border-radius:14px;padding:14px 16px}
.mk-kpi .l{font-size:14px;color:#666}.mk-kpi .v{font-size:30px;font-weight:700;line-height:1.25}
.mk-kpi .s{font-size:13px;color:#666}
.mk-dot{display:inline-flex;width:20px;height:20px;border-radius:50%;align-items:center;justify-content:center;
  font-size:13px;font-weight:800;color:#fff;margin-right:7px;vertical-align:1px;flex:none}
.mk-dot.Healthy{background:#0aac23}.mk-dot.Warning{background:#fbb315;color:#0b0b0b}.mk-dot.Fault{background:#dc3c3d}
.mk-hall{display:flex;align-items:baseline;gap:10px;margin:18px 0 8px;font-size:17px;font-weight:700}
.mk-hall span{font-size:14px;font-weight:400;color:#666}
.mk-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(158px,1fr));gap:12px}
.mk-tile{display:block;border-radius:14px;padding:12px 14px;background:#f1faf2;border:2px solid #bfe6c5;transition:transform .12s}
.mk-tile:hover{transform:translateY(-2px)}
.mk-tile:focus-visible{outline:3px solid #0b7a75;outline-offset:2px}
.mk-tile .t{display:flex;align-items:center;font-size:16px;font-weight:700;white-space:nowrap}
.mk-tile .h{font-size:30px;font-weight:700;line-height:1.2;margin-top:4px}
.mk-tile .h small{font-size:14px;font-weight:400;color:#555}
.mk-tile .m{font-size:13px;color:#555;line-height:1.35}
.mk-tile img{display:block;width:100%;height:26px;margin:4px 0}
.mk-tile.Warning{background:#fff6df;border-color:#fbb315;animation:mkw 1.8s ease-in-out infinite}
.mk-tile.Fault{background:#fdebeb;border-color:#dc3c3d;animation:mkf .9s ease-in-out infinite}
@keyframes mkw{50%{background:#ffdf8f;box-shadow:0 0 0 4px rgba(251,179,21,.30)}}
@keyframes mkf{50%{background:#f8b4b4;box-shadow:0 0 0 5px rgba(220,60,61,.35)}}
@media (prefers-reduced-motion:reduce){.mk-tile{animation:none!important}}
.mk-alert{border:1px solid rgba(11,11,11,.10);border-left:6px solid;border-radius:12px;background:#fff;padding:12px 16px}
.mk-alert.Fault{border-left-color:#dc3c3d}.mk-alert.Warning{border-left-color:#fbb315}
.mk-alert .t{font-size:18px;font-weight:700;display:flex;align-items:center;flex-wrap:wrap}
.mk-alert .u{font-size:16px;margin-top:4px}.mk-alert .e{font-size:14px;color:#666}
.mk-chip{display:inline-block;background:#f0f0f0;border-radius:99px;padding:2px 10px;font-size:13px;color:#444;margin-left:8px;font-weight:500}
.mk-ok{background:#f1faf2;border:1px solid #bfe6c5;border-radius:12px;padding:14px 18px;font-size:17px}
.wa{background:#e7ffdb;border-radius:10px;padding:12px 14px;max-width:520px;font-size:15px;
    box-shadow:0 1px 2px rgba(0,0,0,.2);white-space:pre-wrap;color:#111;font-family:-apple-system,Helvetica,Arial}
.wa-head{background:#075e54;color:#fff;padding:8px 12px;border-radius:10px 10px 0 0;max-width:520px;
    font-family:-apple-system,Helvetica,Arial;font-size:14px}
@media (max-width:640px){.mk-grid{grid-template-columns:1fr 1fr}.mk-hero h1{font-size:23px}.mk-kpis{grid-template-columns:1fr 1fr}}
</style>
"""


def esc(x):
    return html.escape(str(x))


def block(code):
    st.html(f"<div class='mk'>{code}</div>")


def dot(status):
    return f"<span class='mk-dot {status}' aria-hidden='true'>{SIGN[status]}</span>"


def rupees(n):
    """1250000 -> 'Rs 12.5 lakh' (the way people here say it)."""
    n = float(n)
    for size, word in ((1e7, "crore"), (1e5, "lakh")):
        if n >= size:
            return f"Rs {n / size:.2f}".rstrip("0").rstrip(".") + f" {word}"
    return f"Rs {n:,.0f}"


def how_long(since, now=None):
    """'2026-12-16 05:00' -> '3 h 10 min'"""
    try:
        sec = ((now or dt.datetime.now()) - dt.datetime.strptime(since, "%Y-%m-%d %H:%M")).total_seconds()
    except (TypeError, ValueError):
        return None
    m = max(0, int(sec // 60))
    if m < 1:
        return "just now"
    if m < 60:
        return f"{m} min"
    return f"{m // 60} h {m % 60} min" if m < 1440 else f"{m // 1440} d {m % 1440 // 60} h"


def sparkline(values):
    """Tiny trend line for a tile. Fixed 0-100 scale, so tiles can be compared."""
    if len(values) < 2:
        return ""
    n = len(values) - 1
    pts = " ".join(f"{100 * i / n:.1f},{24 - 22 * max(0, min(100, v)) / 100:.1f}" for i, v in enumerate(values))
    svg = (f"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 26' preserveAspectRatio='none'><polyline points='{pts}' "
           "fill='none' stroke='#777' stroke-width='2' stroke-linejoin='round' vector-effect='non-scaling-stroke'/></svg>")
    # as a picture, because Streamlit removes inline svg tags
    return f'<img alt="" src="data:image/svg+xml;base64,{base64.b64encode(svg.encode()).decode()}">'


def whatsapp(title, text):
    """A WhatsApp-style PREVIEW. Nothing is sent."""
    st.markdown(f"<div class='wa-head'>WhatsApp · {esc(title)}</div><div class='wa'>{esc(text).replace(chr(10), '<br>')}"
                f"<div style='text-align:right;font-size:12px;color:#667'>{dt.datetime.now():%I:%M %p} ✓✓</div></div>"
                f"<div style='font-size:13px;color:#666;margin-top:4px'>Preview only, nothing is sent.</div>", unsafe_allow_html=True)


def hero(title, sub, badge=None):
    block(f"<div class='mk-hero'><div><h1>{esc(title)}</h1><p>{esc(sub)}</p></div>"
          f"{f'<div class=mk-live>{esc(badge)}</div>' if badge else ''}</div>")
    st.write("")


def tiles(items):
    """items: (label, value, small text)"""
    block("<div class='mk-kpis' style='margin-top:4px'>" + "".join(
        f"<div class='mk-kpi'><div class='l'>{a}</div><div class='v'>{b}</div><div class='s'>{c}</div></div>" for a, b, c in items) + "</div>")
