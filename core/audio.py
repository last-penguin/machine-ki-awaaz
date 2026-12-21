"""
Audio processing for Machine ki Awaaz.

Everything here uses only numpy + scipy so it installs easily on any laptop.
- load_audio        : read a WAV file/bytes, convert to mono 16 kHz
- log_mel           : log-mel spectrogram (the "picture" of a sound)
- remove_background : subtract a recorded background-noise profile
- remove_speech     : privacy guard - drop segments that look like human speech
- quality_check     : is this recording good enough to judge?
- clean_clip        : the one shared path (quality -> privacy -> background)
- on_off_timeline   : is the machine running or silent, second by second?
"""
import io
import warnings
import numpy as np
from scipy.io import wavfile
from scipy.signal import resample_poly, stft, istft, butter, sosfilt, medfilt
from math import gcd

SR = 16000          # all audio is converted to 16 kHz
N_FFT = 1024
HOP = 512
N_MELS = 64


# ----------------------------------------------------------------- loading
def load_any(data, filename="clip.wav"):
    """Load WAV directly; for phone formats (m4a, mp3, aac...) convert first.
    macOS has a built-in converter (afconvert), so no extra install is needed on a Mac."""
    import os, subprocess, tempfile, shutil
    if filename.lower().endswith(".wav") or data[:4] == b"RIFF":
        return load_audio(data)
    with tempfile.TemporaryDirectory() as d:
        src = os.path.join(d, "in" + os.path.splitext(filename)[1])
        dst = os.path.join(d, "out.wav")
        open(src, "wb").write(data)
        if shutil.which("afconvert"):
            subprocess.run(["afconvert", "-f", "WAVE", "-d", "LEI16@16000", src, dst], check=True)
        elif shutil.which("ffmpeg"):
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", src, "-ac", "1", "-ar", "16000", dst], check=True)
        else:
            raise ValueError("This file type needs converting. Please upload a .wav file.")
        return load_audio(open(dst, "rb").read())


def load_audio(src):
    """src can be a file path, raw bytes, or a file-like object. Returns float32 mono @16 kHz."""
    if isinstance(src, (bytes, bytearray)):
        src = io.BytesIO(src)
    with warnings.catch_warnings():
        warnings.simplefilter("ignore")           # phones add extra notes inside wav files
        sr, x = wavfile.read(src)
    dt = x.dtype
    x = x.astype(np.float32)
    if dt == np.int16:
        x /= 32768.0
    elif dt == np.int32:
        x /= 2147483648.0
    elif dt == np.uint8:
        x = (x - 128.0) / 128.0
    if x.ndim > 1:                       # stereo -> mono
        x = x.mean(axis=1)
    if sr != SR:
        g = gcd(int(sr), SR)
        x = resample_poly(x, SR // g, int(sr) // g).astype(np.float32)
    return x


def to_wav_bytes(x, sr=SR):
    buf = io.BytesIO()
    wavfile.write(buf, sr, (np.clip(x, -1, 1) * 32767).astype(np.int16))
    return buf.getvalue()


# ----------------------------------------------------------------- mel features
def _mel_filterbank(sr=SR, n_fft=N_FFT, n_mels=N_MELS, fmin=50, fmax=None):
    fmax = fmax or sr / 2
    hz2mel = lambda f: 2595 * np.log10(1 + f / 700)
    mel2hz = lambda m: 700 * (10 ** (m / 2595) - 1)
    mels = np.linspace(hz2mel(fmin), hz2mel(fmax), n_mels + 2)
    hz = mel2hz(mels)
    bins = np.floor((n_fft + 1) * hz / sr).astype(int)
    fb = np.zeros((n_mels, n_fft // 2 + 1), dtype=np.float32)
    for i in range(1, n_mels + 1):
        l, c, r = bins[i - 1], bins[i], bins[i + 1]
        c = max(c, l + 1); r = max(r, c + 1)
        fb[i - 1, l:c] = (np.arange(l, c) - l) / (c - l)
        fb[i - 1, c:r] = (r - np.arange(c, r)) / (r - c)
    return fb


_FB = _mel_filterbank()
_HP = butter(4, 1500, 'high', fs=SR, output='sos')


def mel_center_freqs(sr=SR, n_mels=N_MELS, fmin=50):
    hz2mel = lambda f: 2595 * np.log10(1 + f / 700)
    mel2hz = lambda m: 700 * (10 ** (m / 2595) - 1)
    return mel2hz(np.linspace(hz2mel(fmin), hz2mel(sr / 2), n_mels + 2))[1:-1]


FLOOR_DB = -30.0


def level_normalise(M):
    """Remove overall loudness, so holding the phone nearer or further away does not
    change the score. Bands more than 30 dB below the average are treated as silence:
    there we would only be listening to the hall, not to the machine."""
    P = 10 ** (M / 10)
    return 10 * np.log10(P / (P.mean() + 1e-20) + 10 ** (FLOOR_DB / 10))


def sound_stats(x):
    """Simple measurable facts about a clip, used for the 'likely cause' hint.
    impulse  : how spiky the high frequencies are (scraping / knocking)
    wobble   : how strongly loudness swings 12-30 times a second (shaft speed)"""
    hp = sosfilt(_HP, x)[SR // 10:]
    kurt = float(np.mean(hp ** 4) / (np.mean(hp ** 2) ** 2 + 1e-20))
    frame = int(0.01 * SR)                                  # loudness at 100 frames/s
    k = len(x) // frame
    rms = np.sqrt((x[: k * frame].reshape(k, frame) ** 2).mean(axis=1) + 1e-12)
    env = rms / (rms.mean() + 1e-12) - 1
    spec = np.abs(np.fft.rfft(env * np.hanning(k))) / k
    fr = np.fft.rfftfreq(k, 0.01)
    band = spec[(fr >= 12) & (fr <= 30)]
    return {"impulse": float(np.log(kurt)),
            "wobble": float(band.max()) if len(band) else 0.0}


def power_spec(x):
    _, _, Z = stft(x, fs=SR, nperseg=N_FFT, noverlap=N_FFT - HOP, boundary=None)
    return np.abs(Z) ** 2                      # (freq, time)


def log_mel(x):
    """Returns (n_mels, frames) log-mel spectrogram in dB."""
    P = power_spec(x)
    M = _FB @ P
    return 10 * np.log10(M + 1e-10)


# ----------------------------------------------------------------- noise filter
def remove_background(x, background):
    """
    Spectral subtraction using a SEPARATELY recorded background clip
    (factory/room sound with the target machine OFF).
    Why not normal noise-reduction? A machine's hum is itself a steady sound,
    so ordinary 'stationary noise' filters would delete the machine.
    """
    f, t, Z = stft(x, fs=SR, nperseg=N_FFT, noverlap=N_FFT - HOP)
    _, _, B = stft(background, fs=SR, nperseg=N_FFT, noverlap=N_FFT - HOP)
    noise_mag = np.mean(np.abs(B), axis=1, keepdims=True)
    mag = np.abs(Z)
    clean = np.maximum(mag - 1.2 * noise_mag, 0.05 * mag)   # keep a small floor
    Zc = clean * np.exp(1j * np.angle(Z))
    _, y = istft(Zc, fs=SR, nperseg=N_FFT, noverlap=N_FFT - HOP)
    return y[: len(x)].astype(np.float32)


def audible_bands(x, background):
    """Which of the 64 bands does the machine clearly win over the hall?
    True = machine is at least twice as strong as the background there."""
    raw, bg = (_FB @ power_spec(x)).mean(axis=1), (_FB @ power_spec(background)).mean(axis=1)
    return raw > 3 * bg                    # raw = machine + hall, so 3x means machine = 2x hall


# ----------------------------------------------------------------- privacy guard
FPS = 100                                    # envelope frames per second
SPEECH_RHYTHM = 0.3                          # share of loudness change that is syllable-slow
SPEECH_DEPTH = 0.35                          # how strongly loudness must rise and fall
MACHINE_BEAT = 0.78                          # more regular than this = a machine, not a person


def _speech_envelope(x):
    """Log loudness of the speech band (300-3400 Hz), 100 values per second."""
    f, _, Z = stft(x, fs=SR, nperseg=400, noverlap=240, boundary=None)
    band = (f >= 300) & (f <= 3400)
    return 0.5 * np.log((np.abs(Z[band]) ** 2).sum(axis=0) + 1e-12)


def _beat_strength(e):
    """1.0 = repeats exactly like a machine beat, near 0 = irregular like talking."""
    e = e - e.mean()
    ac = np.correlate(e, e, "full")[len(e) - 1:]
    ac = ac / (ac[0] + 1e-12) * len(e) / np.arange(len(e), 0, -1)     # unbiased
    lags = ac[8:len(e) * 2 // 3]                                        # 80 ms and slower
    return float(lags.max()) if len(lags) else 0.0


def speech_segments(x, seg_sec=1.0):
    """
    Very light speech check based on syllable rhythm (NOT a trained model;
    in production a trained voice-activity detector would replace it).
    Speech gets louder and softer about 2-8 times a second, irregularly.
    Machine sound is steady, or beats with an exact rhythm (a loom).
    Returns a boolean array: True = this 1-second segment looks like speech.
    """
    env = _speech_envelope(x)
    n = int(seg_sec * FPS)
    flags = []
    for i in range(0, max(len(env) - n // 2, 1), n):
        e = env[i:i + n]
        if len(e) < n // 2:
            break
        c = max(0, min(i - n // 2, len(env) - 2 * n))     # 2-second context for the rhythm test
        ctx = env[c:c + 2 * n]
        e = e - e.mean()
        spec = np.abs(np.fft.rfft(e * np.hanning(len(e)))) ** 2
        fr = np.fft.rfftfreq(len(e), 1 / FPS)
        syll = spec[(fr >= 1.5) & (fr <= 8)].sum() / (spec[fr > 0.5].sum() + 1e-12)
        flags.append(bool(syll > SPEECH_RHYTHM and e.std() > SPEECH_DEPTH and _beat_strength(ctx) < MACHINE_BEAT))
    return np.array(flags, dtype=bool)


def remove_speech(x, seg_sec=1.0):
    """Drops speech-like seconds before anything is stored or scored.
    A neighbour of a speech second is dropped too, because words spill over."""
    flags = speech_segments(x, seg_sec)
    wide = flags.copy()
    wide[1:] |= flags[:-1]
    wide[:-1] |= flags[1:]
    n = int(seg_sec * SR)
    keep = [x[i * n:(i + 1) * n] for i, fl in enumerate(wide) if not fl]
    if not wide[-1:].any():
        keep.append(x[len(wide) * n:])
    out = np.concatenate(keep) if keep else x[:0]
    return out.astype(np.float32), int(wide.sum()), len(wide)


# ----------------------------------------------------------------- one shared path
MIN_CLEAN_SEC = 3.0
MIN_AUDIBLE = 12          # of 64 bands; fewer than this = hall too noisy to judge


def clean_clip(x, background=None, privacy=True):
    """
    The ONE cleaning path used everywhere: training, walk-around check and the
    after-repair check. (If they were cleaned differently, the comparison would be unfair.)
    Returns a dict:
      ok        False if the clip cannot be judged
      x         sound for the AI (speech removed, background subtracted)
      evidence  sound that may be stored (speech removed, otherwise untouched)
      messages  what happened, for the screen
      audible   which bands the hall noise does not hide (all, if no background clip)
    """
    ok, msgs = quality_check(x)
    out = {"ok": ok, "x": x, "evidence": None, "messages": msgs, "speech_sec": 0, "background_used": False,
           "audible": np.ones(N_MELS, dtype=bool)}
    if not ok:
        return out
    if privacy:
        x, n_sp, n_all = remove_speech(x)
        out["speech_sec"] = n_sp
        if n_sp:
            msgs.append(f"🔒 Privacy guard: {n_sp} of {n_all} seconds sounded like people talking and were removed.")
        if len(x) < MIN_CLEAN_SEC * SR:
            out.update(ok=False, x=x[:0])
            msgs.append("Recording mein baat-cheet zyada hai — khamoshi mein dobara record karein. "
                        "(Too much talking, please record again)")
            return out
    out["evidence"] = x
    if background is not None and len(background) >= SR:
        out["audible"] = audible_bands(x, background)
        out["noise_checked"] = True
        if out["audible"].sum() < MIN_AUDIBLE:
            out.update(ok=False)
            msgs.append("Hall ka shor machine ki awaaz ko chhupa raha hai — phone machine ke qareeb layein. "
                        "(Hall noise hides the machine, move closer)")
            return out
        x = remove_background(x, background)
        out["background_used"] = True
        msgs.append("🎚️ Background (machine off) sound subtracted.")
    out["x"] = x
    return out


# ----------------------------------------------------------------- quality check
def quality_check(x):
    """Returns (ok, list_of_messages_in_urdu_and_english)."""
    msgs, ok = [], True
    dur = len(x) / SR
    rms = float(np.sqrt(np.mean(x ** 2))) if len(x) else 0.0
    clip = float(np.mean(np.abs(x) > 0.98)) if len(x) else 0.0
    if dur < 3:
        ok = False
        msgs.append(f"Recording bohat choti hai ({dur:.1f}s). Kam az kam 5 second record karein. (Too short)")
    if rms < 0.003:
        ok = False
        msgs.append("Awaaz bohat halki hai — phone ko machine ke qareeb layein. (Too quiet / too far)")
    if clip > 0.01:
        msgs.append("Awaaz phat rahi hai (clipping) — phone thora door rakhein. (Too loud)")
    if ok and not msgs:
        msgs.append(f"Recording theek hai ✓ ({dur:.1f}s, level OK)")
    return ok, msgs


# ----------------------------------------------------------------- on/off timeline
def loudness_db(x, win_sec=1.0):
    """Loudness of every second. This is ALL the usage page needs: no words, no voices."""
    n = int(win_sec * SR)
    k = len(x) // n
    if k == 0:
        return np.array([])
    return 20 * np.log10(np.sqrt((np.asarray(x[: k * n], dtype=np.float64).reshape(k, n) ** 2).mean(axis=1)) + 1e-9)


def loudness_of_file(data, filename="shift.wav"):
    """loudness_db for a whole-shift recording (hours). Read piece by piece, so it needs little memory."""
    import os, subprocess, tempfile, shutil
    with tempfile.TemporaryDirectory() as d:
        src, dst = os.path.join(d, "in" + os.path.splitext(filename)[1].lower()), os.path.join(d, "out.wav")
        with open(src, "wb") as fh:
            fh.write(data)
        if shutil.which("afconvert"):
            subprocess.run(["afconvert", "-f", "WAVE", "-d", f"LEI16@{SR}", "-c", "1", src, dst], check=True, capture_output=True)
            sr, x = wavfile.read(dst, mmap=True)
        else:
            return loudness_db(load_any(data, filename))
        step = 600 * SR
        parts = [loudness_db(x[i:i + step].astype(np.float32) / 32768.0) for i in range(0, len(x), step)]
        return np.concatenate(parts) if parts else np.array([])


def has_two_levels(db):
    """False when the whole recording is equally loud, so sound alone cannot tell on from off."""
    return len(db) > 0 and float(np.subtract(*np.percentile(db, [98, 2]))) >= 6


def on_off_timeline(x, win_sec=1.0, off_level_db=None):
    """
    Machine running or silent, per window, from loudness alone.
    Returns (rms_db array, running bool array, threshold_db).
    """
    return running_from_loudness(loudness_db(x, win_sec), off_level_db)


def running_from_loudness(db, off_level_db=None):
    """
    The line between "quiet" and "loud" is found automatically (Otsu's method).
    off_level_db: loudness of the room with the machine OFF, if known. It settles
    the case where the whole recording is one level (always on or always off).
    """
    k = len(db)
    if k == 0:
        return db, np.array([], dtype=bool), 0.0
    # one door slam or one dropout must not move the line, so ignore the extreme 2%
    lo, hi = np.percentile(db, [2, 98])
    v = np.clip(db, lo, hi)
    if not has_two_levels(db):                        # no real loud/quiet difference
        th = off_level_db + 6 if off_level_db is not None else -45.0
        running = np.full(k, bool(np.median(db) > th))
    else:
        best_var, best = -1.0, []
        for t in np.linspace(lo, hi, 100)[1:-1]:
            a, b = v[v <= t], v[v > t]
            if len(a) == 0 or len(b) == 0:
                continue
            var = len(a) * len(b) * (a.mean() - b.mean()) ** 2
            if var > best_var * (1 + 1e-9):
                best_var, best = var, [t]
            elif var >= best_var * (1 - 1e-9):
                best.append(t)
        th = float(np.mean(best))          # middle of the empty gap between the two groups
        running = db > th
    if k >= 3:                             # remove 1-window blips
        padded = np.r_[running[0], running, running[-1]].astype(float)
        running = medfilt(padded, 3)[1:-1] > 0.5
    return db, running, float(th)


def idle_gaps(running, minutes_per_window=1 / 60, min_gap=5):
    """List of (start_minute, length_minutes) where the machine was silent for min_gap or longer."""
    gaps, start = [], None
    for i, on in enumerate(list(running) + [True]):
        if not on and start is None:
            start = i
        elif on and start is not None:
            if (i - start) * minutes_per_window >= min_gap:
                gaps.append((start * minutes_per_window, (i - start) * minutes_per_window))
            start = None
    return gaps


def usage_summary(total_min, run_min, planned_min=0.0, not_worker_min=0.0):
    """Utilization, and 'fair' utilization that leaves out stops the worker could not avoid."""
    if total_min <= 0:
        return {"utilization": 0.0, "fair_utilization": 0.0}
    available = max(total_min - planned_min - not_worker_min, 1e-9)
    return {"utilization": 100 * run_min / total_min,
            "fair_utilization": min(100.0, 100 * run_min / available)}
