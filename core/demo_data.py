"""
SIMULATED sounds, so the app works before you record anything real.

Each machine gets its own "voice" (speed, hum, tone) from its code, so Loom 07 and
Loom 08 sound alike but not the same. Each hall has its own background noise.
Faults can be mild or severe (severity 0 to 1).

These sounds are made by formulas. A good score on them proves that the software
works, NOT that it works in a real mill.
"""
import os
import zlib
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, lfilter, sosfilt

SR = 16000
CAUSES = ["bearing", "rubbing", "imbalance"]


def _rng_for(text):
    return np.random.default_rng(zlib.crc32(text.encode()))


def _band_noise(n, lo, hi, rng):
    y = sosfilt(butter(2, [lo, hi], "band", fs=SR, output="sos"), rng.standard_normal(n + 800))[800:]
    return y / (y.std() + 1e-12)


def _pulses(n, rate, rng, jitter=0.0):
    """Sample positions of a repeating event (a loom beat, a piston stroke)."""
    k = int(n / SR * rate) + 2
    t = (np.arange(k) + rng.uniform(0, 1)) / rate + rng.normal(0, jitter / rate, k)
    p = (t * SR).astype(int)
    return p[(p >= 0) & (p < n)]


def _strike(n, pos, shape):
    y = np.zeros(n)
    y[pos] = 1
    return lfilter(shape, [1.0], y)


def voice(code, kind):
    """The fixed personality of one machine."""
    r = _rng_for("voice-" + code)
    shaft = {"Loom": r.uniform(15, 17), "Pump": r.uniform(23.5, 24.8),
             "Compressor": r.uniform(16, 18), "Fan": r.uniform(19, 21)}[kind]
    return {"code": code, "kind": kind, "shaft": shaft, "beat": r.uniform(7.0, 9.5),
            "tone": r.uniform(600, 1100), "hum": r.uniform(0.7, 1.3), "air": r.uniform(0.7, 1.3),
            "body": r.uniform(250, 450)}


def machine_sound(v, sec=10, rng=None):
    """Healthy machine, without hall noise."""
    rng = rng or np.random.default_rng()
    n = int(sec * SR)
    t = np.arange(n) / SR
    sp = rng.uniform(0.985, 1.015)                        # speed is never exactly the same
    f = v["shaft"] * sp
    ph = lambda: rng.uniform(0, 2 * np.pi)
    sin = lambda fr, a: a * np.sin(2 * np.pi * fr * t + ph())
    x = sin(100, 0.030 * v["hum"]) + sin(200, 0.018 * v["hum"])          # motor hum
    x += 0.010 * v["air"] * _band_noise(n, 150, 2500, rng)
    kind = v["kind"]
    if kind == "Loom":                                    # sharp beat several times a second
        pos = _pulses(n, v["beat"] * sp, rng, 0.004)
        d = np.arange(int(0.05 * SR))
        shape = np.exp(-d / (0.010 * SR)) * np.sin(2 * np.pi * v["body"] * d / SR)
        knock = np.exp(-d / (0.006 * SR)) * _band_noise(len(d), 500, 4000, _rng_for("knock-" + v["code"]))
        x += _strike(n, pos, 0.16 * shape + 0.035 * knock) + sin(v["tone"] * sp, 0.006)
    elif kind == "Pump":
        x += sin(f, 0.020) + sin(5 * f, 0.035) + sin(10 * f, 0.015)
        x += 0.016 * v["air"] * _band_noise(n, 400, 1800, rng)
    elif kind == "Compressor":
        pos = _pulses(n, f / 2, rng, 0.003)
        d = np.arange(int(0.08 * SR))
        x += _strike(n, pos, 0.11 * np.exp(-d / (0.022 * SR)) * np.sin(2 * np.pi * 75 * d / SR))
        x += 0.012 * v["air"] * _band_noise(n, 800, 3000, rng) + sin(v["tone"] * sp, 0.008)
    else:                                                 # Fan: blade-pass tone + airflow
        x += sin(3 * f, 0.040) + sin(6 * f, 0.015)
        x += 0.018 * v["air"] * _band_noise(n, 100, 1200, rng)
    return x


def add_fault(x, v, cause, severity=1.0, rng=None):
    rng = rng or np.random.default_rng()
    n = len(x)
    t = np.arange(n) / SR
    level = x.std()
    f = v["shaft"] * rng.uniform(0.985, 1.015)
    if cause == "bearing":                                # high whine that swells once per turn
        f0 = rng.uniform(2600, 4600)
        whine = np.sin(2 * np.pi * f0 * t + 1.5 * np.sin(2 * np.pi * 5 * t))
        return x + level * 0.22 * severity * whine * (1 + 0.3 * np.sin(2 * np.pi * f * t))
    if cause == "rubbing":                                # scrape once per turn
        pos = _pulses(n, f, rng, 0.02)
        d = np.arange(int(0.012 * SR))
        shape = np.exp(-d / (0.003 * SR)) * _band_noise(len(d), 1500, 6500, rng)
        return x + level * 1.6 * severity * _strike(n, pos, shape)
    if cause == "imbalance":                              # heavy swing at shaft speed
        swing = 1 + 0.75 * severity * np.sin(2 * np.pi * f * t + rng.uniform(0, 6))
        return x * swing + level * 0.9 * severity * np.sin(2 * np.pi * 2 * f * t)
    raise ValueError(cause)


def hall_noise(hall, sec=10, rng=None, loud=1.0):
    """The hall with THIS machine switched off."""
    rng = rng or np.random.default_rng()
    r = _rng_for("hall-" + hall)
    n = int(sec * SR)
    lo, hi = r.uniform(200, 500), r.uniform(1500, 3500)
    t = np.arange(n) / SR
    x = 0.005 * _band_noise(n, lo, hi, rng) + 0.0015 * rng.standard_normal(n)
    x += 0.004 * np.sin(2 * np.pi * r.uniform(280, 520) * t + rng.uniform(0, 6))
    return loud * x


def make_clip(code, kind, hall, sec=10, rng=None, cause=None, severity=1.0, loud=None):
    """One phone recording: machine (+ fault) at a random phone distance, plus hall noise."""
    rng = rng or np.random.default_rng()
    v = voice(code, kind)
    x = machine_sound(v, sec, rng)
    if cause:
        x = add_fault(x, v, cause, severity, rng)
    x = x * rng.uniform(0.7, 1.4)                         # phone a little nearer or further
    x = x + hall_noise(hall, sec, rng, (1.0 if loud is None else loud) * rng.uniform(0.8, 1.2))
    return np.clip(x, -0.99, 0.99).astype(np.float32)


def shift_recording(rng=None, code="L03", kind="Loom", hall="Hall A"):
    """Machine switching ON and OFF. In the demo, 1 second of sound = 1 minute of shift.
    Returns (sound, truth) where truth says for each second whether it was running."""
    rng = rng or np.random.default_rng(3)
    plan = [(1, 25), (0, 8), (1, 30), (0, 15), (1, 20), (0, 4), (1, 18)]
    parts = [hall_noise(hall, s, rng) + (machine_sound(voice(code, kind), s, rng) if on else 0) for on, s in plan]
    truth = np.concatenate([np.full(s, bool(on)) for on, s in plan])
    return np.concatenate(parts).astype(np.float32), truth


def write_wav(path, x):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    wavfile.write(path, SR, (np.clip(x, -1, 1) * 32767).astype(np.int16))


def training_set(machines, n_normal=12, n_abnormal=3, sec=8, seed=0):
    """Simulated normal and faulty clips for a group of machines {code: {"kind","hall"}}.
    Faults come in mixed severities, including mild ones."""
    rng = np.random.default_rng(seed)
    normal, abnormal, background = {}, {}, {}
    for code, m in machines.items():
        background[code] = hall_noise(m["hall"], 6, rng).astype(np.float32)
        normal[code] = [make_clip(code, m["kind"], m["hall"], sec, rng) for _ in range(n_normal)]
        abnormal[code] = [(CAUSES[(i + zlib.crc32(code.encode())) % 3],
                           make_clip(code, m["kind"], m["hall"], sec, rng,
                                     CAUSES[(i + zlib.crc32(code.encode())) % 3], rng.uniform(0.2, 1.0)))
                          for i in range(n_abnormal)]
    return normal, abnormal, background


def write_demo_clips(data_dir, machines):
    """Clips to pick on screen, and one background clip per hall."""
    rng = np.random.default_rng(42)
    demo = os.path.join(data_dir, "demo_clips")
    for hall in sorted({m["hall"] for m in machines.values()}):
        write_wav(os.path.join(data_dir, "backgrounds", f"{hall}.wav"), hall_noise(hall, 8, rng))
    for code, m in machines.items():
        if m.get("real_recordings"):              # P21 plays real recordings only (tools/make_real_pump.py)
            continue
        one = lambda cause=None, sev=1.0: make_clip(code, m["kind"], m["hall"], 10, rng, cause, sev)
        base = os.path.join(demo, code)
        write_wav(os.path.join(base, "1_healthy.wav"), one())
        write_wav(os.path.join(base, "2_bearing.wav"), one("bearing", 0.8))
        write_wav(os.path.join(base, "3_rubbing.wav"), one("rubbing", 0.8))
        write_wav(os.path.join(base, "4_imbalance.wav"), one("imbalance", 0.8))
        write_wav(os.path.join(base, "5_after_repair.wav"), one())
    write_wav(os.path.join(demo, "shift_on_off.wav"), shift_recording()[0])
