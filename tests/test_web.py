"""The new app's server: answers the Factory Floor and serves the built pages."""
import json
import threading
import urllib.request
from http.server import ThreadingHTTPServer

import web_server as W


def test_overview_matches_the_saved_state():
    o = W.overview()
    n = len(W.S.load()["machines"])             # 20 simulated machines, plus P21 when the real pump AI exists
    assert n in (20, 21) and len(o["machines"]) == n and sum(o["counts"].values()) == n
    m = next(m for m in o["machines"] if m["code"] == "L07")
    assert {"health", "status", "cause", "trend", "simulated", "hall"} <= set(m)
    assert all(p["data"] in ("simulated", "measured") for p in m["trend"])


def test_server_serves_pages_and_api():
    srv = ThreadingHTTPServer(("127.0.0.1", 0), W.Handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    base = f"http://127.0.0.1:{srv.server_address[1]}"
    try:
        assert "machines" in json.load(urllib.request.urlopen(base + "/api/overview"))
        page = urllib.request.urlopen(base + "/floor").read().decode()      # any page -> the one-page app
        assert '<div id="root">' in page
        assert urllib.request.urlopen(base + "/../../core/state.py").read().decode() == page   # no peeking outside
    finally:
        srv.shutdown()
