"""Getting sound in (record, upload, demo clip) and reading text aloud."""
import base64
import glob
import json
import os
import streamlit as st
import streamlit.components.v1 as components

from core import audio as A
from core.state import DATA

_recorder = components.declare_component("machine_recorder", path=os.path.join(os.path.dirname(os.path.abspath(__file__)), "recorder"))
RECORD, UPLOAD, DEMO = ":material/mic: Record", ":material/upload_file: Upload", ":material/library_music: Demo clip"
PHONE_TYPES = ["wav", "m4a", "mp3", "aac", "caf", "3gp", "amr", "mp4", "flac", "aiff"]


def record(key, seconds=10, label=None, hint="Phone ya laptop machine ke qareeb rakhein, phir button dabayein."):
    """Raw microphone recording as wav bytes, or None. (st.audio_input is not used for machines:
    it lets the browser remove steady hum, which is the machine itself.)"""
    v = _recorder(seconds=seconds, label=label or f"Record {seconds} s", hint=hint, key=key, default=None)
    if not v:
        return None
    if v.get("cleaned"):
        st.caption("⚠️ This browser still filtered the microphone, so the result may be less reliable.")
    return base64.b64decode(v["wav"])


def fresh_background(code):
    """Today's background clip for this machine, if one was given in this session."""
    bg = st.session_state.get(f"fresh_bg_{code}")
    return bg if bg is not None and len(bg) >= A.SR else None


def demo_clips(code=None):
    """Simulated clips of one machine, or the shift recording when no machine is given."""
    return sorted(glob.glob(os.path.join(DATA, "demo_clips", code or "", "*.wav")))


def _clip_label(path):
    name = os.path.splitext(os.path.basename(path))[0]
    return name.lstrip("0123456789_").replace("_", " ").capitalize()


def clip_input(key, code=None, demo=None, seconds=10):
    """One sound from the chosen source. Returns (sound, source) or (None, None).
    Only the source that is selected counts, so an old upload can never be judged by mistake."""
    k = f"{key}_{code}"
    src = st.segmented_control("Sound from", [RECORD, UPLOAD, DEMO], default=RECORD, key=f"src_{k}", label_visibility="collapsed") or RECORD
    data = name = None
    if src == RECORD:
        data, name = record(f"rec_{k}", seconds), "rec.wav"
    elif src == UPLOAD:
        up = st.file_uploader("Sound file from your phone or computer", type=PHONE_TYPES, key=f"up_{k}")
        if up is not None:
            data, name = up.getvalue(), up.name
    else:
        clips = demo_clips(code)
        st.caption("These sounds are **simulated**, made by the computer.")
        start = next((i for i, c in enumerate(clips) if demo and demo in c), None)
        pick = st.selectbox("Demo clip", clips, index=start, format_func=_clip_label, key=f"demo_{k}",
                            placeholder="Choose a sound", label_visibility="collapsed")
        if pick:
            with open(pick, "rb") as fh:
                data, name = fh.read(), "demo.wav"
    if data is None:
        return None, None
    try:
        # the ready-made sample files say SIMULATED in their name, so they are never shown as a real measurement
        fake = src == DEMO or (src == UPLOAD and "simulated" in name.lower())
        if fake and src == UPLOAD:
            st.caption("This is a **simulated** sample sound, made by the computer.")
        return A.load_any(data, name), "simulated clip" if fake else {RECORD: "recorded", UPLOAD: "uploaded"}[src]
    except Exception:
        st.error("Yeh file nahi khul saki. Dobara record karein ya .wav / .m4a file chunein. (Could not open this sound file)")
        return None, None


def _frame(code, height):
    if hasattr(st, "iframe"):
        st.iframe(code, height=height)
    else:
        components.html(code, height=height)


def speak(roman, ur=None, hi=None, label="Sunao (read aloud)", auto=False, nonce=""):
    """Button that reads a sentence aloud in the browser, offline.
    Spoken Urdu and Hindi are nearly the same, and a voice reads its own script best, so we give it:
    an Urdu voice -> Urdu script, a Hindi voice (built into Macs) -> Devanagari, otherwise -> Roman Urdu.
    auto=True also reads it once by itself; a new nonce makes it read again."""
    text = json.dumps({"ur": ur, "hi": hi, "roman": roman}).replace("</", "<\\/")
    _frame(f"""
    <button id='b' style='font:600 16px "Source Sans Pro",-apple-system,Helvetica,sans-serif;padding:10px 20px;border-radius:99px;border:1px solid #0b7a75;background:#fff;color:#0b7a75;cursor:pointer'>🔊 {label}</button>
    <script>
    const T={text}, NONCE={json.dumps(str(nonce))};
    // speak from the main page when possible: browsers allow automatic speech only where the user has clicked
    let W=window; try{{ if(window.parent.speechSynthesis) W=window.parent; }}catch(e){{}}
    const S=W.speechSynthesis; S.getVoices();
    function say(){{
      const v=S.getVoices(), by=l=>v.find(x=>x.lang.replace('_','-').toLowerCase().startsWith(l));
      const ur=T.ur&&by('ur'), hi=T.hi&&by('hi'), en=by('en-in');
      const u=new W.SpeechSynthesisUtterance(ur?T.ur:hi?T.hi:T.roman), voice=ur||hi||en;
      if(voice){{u.voice=voice;u.lang=voice.lang;}} u.rate=0.92; S.cancel(); S.speak(u); W.__mkUtterance=u;
    }}
    document.getElementById('b').onclick=say;
    if({str(bool(auto)).lower()} && W.__mkSpoken!==NONCE){{ W.__mkSpoken=NONCE; setTimeout(say, S.getVoices().length?150:700); }}
    if(!{str(bool(auto)).lower()}) S.cancel();
    </script>""", 56)


def clock(seconds, running=True):
    """Time spent on this step. Counts in the browser, so the page does not need to reload."""
    _frame(f"""<div style='font:400 16px "Source Sans Pro",-apple-system,Helvetica,sans-serif;color:#666;padding-top:12px'>
    Is step par waqt: <b id='t' style='color:#191919;font-size:20px;font-variant-numeric:tabular-nums'></b></div><script>
    const base={float(seconds):.1f}, t0=Date.now(), run={str(bool(running)).lower()};
    const show=()=>{{const s=Math.floor(base+(run?(Date.now()-t0)/1000:0));document.getElementById('t').textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');}};
    show(); if(run) setInterval(show,500);</script>""", 56)
