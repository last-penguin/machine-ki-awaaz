#!/bin/bash
# Double-click this file to start Machine ki Awaaz.
cd "$(dirname "$0")" || exit 1
export PATH="/opt/homebrew/bin:/usr/local/bin:$HOME/.local/bin:$PATH"
echo "=== Machine ki Awaaz ==="

stop() { echo ""; echo "PROBLEM: $1"; read -r -p "Press Enter to close"; exit 1; }

# One-time setup. Python 3.11 to 3.13 is preferred because the voice feature supports it.
if ! .venv/bin/python -c "import sys" >/dev/null 2>&1; then
  PY=""
  for v in python3.12 python3.11 python3.13 python3.14 python3; do
    if command -v $v >/dev/null 2>&1 && $v -c "import sys; sys.exit(sys.version_info < (3,11))" 2>/dev/null; then PY=$v; break; fi
  done
  [ -z "$PY" ] && stop "Python 3.11 or newer is not installed. Get it from python.org, then try again."
  echo "First-time setup with $PY (needs internet, a few minutes)..."
  rm -rf .venv
  $PY -m venv .venv || stop "Could not create the Python environment."
fi
# Only use the internet when something is missing, so normal starts work offline.
if ! .venv/bin/python -c "import streamlit, numpy, scipy, sklearn, matplotlib, pandas, joblib, qrcode, PIL" >/dev/null 2>&1; then
  echo "Installing packages (one time, needs internet)..."
  .venv/bin/python -m pip install --only-binary=:all: -r requirements.txt || stop "Could not install packages. Check the internet and try again."
fi
echo "Opening the app in your browser. Keep this window open while you use it."
# Only the new app (port 8600). The classic Streamlit version is a backup: start_classic.command.
(sleep 4; open "http://localhost:8600") &
.venv/bin/python web_server.py || stop "The app stopped."
