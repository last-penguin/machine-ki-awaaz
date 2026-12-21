#!/bin/bash
# Optional: adds Urdu/English speech recognition (about 250 MB in total, one time).
# After this it works without the internet.
cd "$(dirname "$0")" || exit 1
fail() { echo "$1 The app still works, you type instead of speaking."; read -r -p "Press Enter to close"; exit 1; }
[ -x .venv/bin/python ] || fail "Run start.command once first."
.venv/bin/python -m pip install --only-binary=:all: -r requirements-voice.txt || fail "Could not install."
if [ ! -f voice_model/base/model.bin ]; then
  echo "Downloading the speech model (145 MB)..."
  .venv/bin/python -c "from faster_whisper import download_model; download_model('base', output_dir='voice_model/base')" || fail "Could not download the speech model."
fi
echo "Voice features are ready. Close and reopen start.command."
read -r -p "Press Enter to close"
