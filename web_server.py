"""
The server for the new app (React + 3D). Plain Python, no extra packages: it serves the
ready-built pages in web/dist and answers the app's questions from data/state.json.

Run:  .venv/bin/python web_server.py      then open http://localhost:8600
"""
import datetime as dt
import json
import mimetypes
import os
import sys
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlparse

ROOT = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, ROOT)
from core import state as S          # noqa: E402
from core.check import alarm_level   # noqa: E402
import web_api as W                   # noqa: E402
import web_more as X                  # noqa: E402

DIST = os.path.join(ROOT, "web", "dist")
PORT = int(os.environ.get("MKA_PORT", 8600))
CLASSIC_PORT = 8501
mimetypes.add_type("font/woff2", ".woff2")
mimetypes.add_type("text/javascript", ".js")


def _hours_since(t):
    try:
        return round((dt.datetime.now() - dt.datetime.strptime(t, "%Y-%m-%d %H:%M")).total_seconds() / 3600, 1)
    except (TypeError, ValueError):
        return None


def overview():
    """Everything the Factory Floor needs, in one answer."""
    s = S.load()
    machines = []
    for code, m in s["machines"].items():
        machines.append({
            "code": code, "name": m["name"], "kind": m["kind"], "hall": m["hall"],
            "health": m["health"], "status": m["status"], "cause": m.get("cause"),
            "hours_abnormal": _hours_since(m.get("since")) if m["status"] != "Healthy" else None,
            "simulated": bool(m.get("simulated")), "last_check": m.get("last_check"),
            "checks": len(m["history"]), "alarm": alarm_level(m["history"]) if m["history"] else None,
            "trend": S.trend(m)[-15:],
        })
    n, rupees = S.savings(s)
    count = lambda st: sum(m["status"] == st for m in machines)
    return {
        "factory": s["settings"]["factory"], "breakdown_cost": s["settings"]["breakdown_cost"],
        "machines": machines, "halls": sorted({m["hall"] for m in machines}),
        "counts": {"Healthy": count("Healthy"), "Warning": count("Warning"), "Fault": count("Fault")},
        "simulated": sum(m["simulated"] for m in machines),
        "proven_repairs": n, "savings": rupees, "classic_port": CLASSIC_PORT,
    }


def results():
    """Measured accuracy on real recordings, if the test has been run on this laptop."""
    p = os.path.join(ROOT, "real_data", "results_pump.json")
    if not os.path.exists(p):
        return {"measured": False}
    r = json.load(open(p))["pumps"]
    mean = lambda k: round(sum(v[k] for v in r.values()) / len(r), 3)
    return {"measured": True, "auc_one": mean("auc"), "auc_three": mean("vote3_auc"),
            "caught_one": round(sum(v["one_clip_at_5pct"]["faults_caught"] for v in r.values()) / len(r), 2),
            "caught_three": round(sum(v["three_clips_median_at_5pct"]["faults_caught"] for v in r.values()) / len(r), 2),
            "per_pump": {k: v["auc"] for k, v in r.items()}}


API = {"/api/overview": lambda q: overview(), "/api/results": lambda q: results(),
       "/api/machine": lambda q: W.machine_info(q.get("code")), "/api/repair": lambda q: W.repair_view(q.get("code")),
       "/api/phone": lambda q: W.phone_address(), "/api/log": X.log_view, "/api/usage": X.usage_list,
       "/api/report": X.report, "/api/datasets": X.datasets_view, "/api/train": X.train_view,
       "/api/train/status": X.train_status, "/api/settings": X.settings_view}
POST = {"/api/check": W.check, "/api/check/save": W.save_check, "/api/background": W.background,
        "/api/repair": W.repair_action, "/api/repair/verify": W.repair_verify, "/api/repair/save": W.repair_save,
        "/api/voice": W.voice_command, "/api/log/parse": X.log_parse, "/api/log/listen": X.log_listen,
        "/api/log/save": X.log_save, "/api/usage/analyse": X.usage_analyse, "/api/usage/summary": X.usage_summary,
        "/api/usage/save": X.usage_save, "/api/record": X.record_add, "/api/record/delete": X.record_delete_last,
        "/api/train": X.train_start, "/api/train/remove": X.train_remove, "/api/settings": X.settings_save,
        "/api/reset": X.reset}
MAX_BODY = 60 * 1024 * 1024          # three long phone recordings fit easily


class Handler(BaseHTTPRequestHandler):
    def _send(self, code, body, ctype):
        self.send_response(code)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(body)))
        # built files have a fingerprint in their name, so they may be kept; the page and data must be fresh
        keep = "/assets/" in self.path and not ctype.startswith("application/json")
        self.send_header("Cache-Control", "max-age=86400" if keep else "no-store")
        self.end_headers()
        self.wfile.write(body)

    def _json(self, fn, *args):
        try:
            return self._send(200, json.dumps(fn(*args), default=float).encode(), "application/json")
        except W.Problem as e:                                        # something to explain on screen
            return self._send(400, json.dumps({"problem": str(e)}).encode(), "application/json")
        except Exception as e:                                        # show the problem, never crash the server
            return self._send(500, json.dumps({"error": str(e)}).encode(), "application/json")

    def do_POST(self):
        path = urlparse(self.path).path
        n = int(self.headers.get("Content-Length") or 0)
        if path not in POST or n > MAX_BODY:
            return self._send(404 if path not in POST else 413, b"{}", "application/json")
        try:
            body = json.loads(self.rfile.read(n) or b"{}")
        except ValueError:
            return self._send(400, b'{"problem": "bad_request"}', "application/json")
        return self._json(POST[path], body)

    def do_GET(self):
        url = urlparse(self.path)
        path, q = url.path, {k: v[0] for k, v in parse_qs(url.query).items()}
        if path in API:
            return self._json(API[path], q)
        try:
            if path == "/api/qr":
                return self._send(200, W.qr_png(q.get("code")), "image/png")
            if path == "/api/qr/labels.pdf":
                return self._send(200, W.qr_sheet(), "application/pdf")
            if path.startswith("/api/clip/"):                          # /api/clip/<set>/<kind>/<file>
                parts = path.split("/")[3:]
                f = X.dataset_clip(*parts) if len(parts) == 3 else None
                if not f:
                    return self._send(404, b"", "text/plain")
                with open(f, "rb") as fh:
                    return self._send(200, fh.read(), "audio/wav")
            if path.startswith("/api/evidence/") or path.startswith("/api/demo/"):
                f = (W.evidence_path(path.rsplit("/", 1)[-1]) if "/evidence/" in path
                     else W.demo_path(q.get("code"), path.rsplit("/", 1)[-1]))
                if not f:
                    return self._send(404, b"", "text/plain")
                with open(f, "rb") as fh:
                    return self._send(200, fh.read(), "audio/wav")
        except W.Problem as e:
            return self._send(404, str(e).encode(), "text/plain")
        file = os.path.normpath(os.path.join(DIST, path.lstrip("/")))
        if not file.startswith(DIST) or not os.path.isfile(file):
            file = os.path.join(DIST, "index.html")                   # one-page app: every page is index.html
        if not os.path.isfile(file):
            return self._send(500, b"The app is not built. Run: cd web && npm run build", "text/plain")
        with open(file, "rb") as fh:
            self._send(200, fh.read(), mimetypes.guess_type(file)[0] or "application/octet-stream")

    def log_message(self, *a):
        pass


def serve_phones():
    """https for phones on the same Wi-Fi (they allow the microphone only on https). False if not possible."""
    import ssl
    import threading
    if not all(map(os.path.exists, W.CERT)):
        return False
    try:
        phone = ThreadingHTTPServer(("0.0.0.0", W.PHONE_WEB_PORT), Handler)
    except OSError:                                   # already served by the other window
        return True
    ctx = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
    ctx.load_cert_chain(*W.CERT)
    phone.socket = ctx.wrap_socket(phone.socket, server_side=True)
    threading.Thread(target=phone.serve_forever, daemon=True).start()
    print(f"Phones on the same Wi-Fi: {W.phone_address()['base']}", flush=True)
    return True


if __name__ == "__main__":
    import sys
    import time
    if "--phone" in sys.argv:                         # start_phone.command: https only
        if not serve_phones():
            sys.exit("No certificate. Run start_phone.command.")
        while True:
            time.sleep(3600)
    print(f"Machine ki Awaaz (new app): http://localhost:{PORT}", flush=True)
    serve_phones()
    try:
        server = ThreadingHTTPServer(("0.0.0.0", PORT), Handler)
    except OSError:
        sys.exit(f"Port {PORT} is busy: the app is probably already open in another window.")
    server.serve_forever()
