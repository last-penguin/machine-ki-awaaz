"""
Speech recognition (Urdu / English) using faster-whisper, if installed.
If it isn't installed, or the model can't download (slow internet), the app
falls back to typing - the demo never breaks.
"""
import re
import os

import numpy as np

from . import audio as A

_MODELS = {}
FOLDER = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "voice_model")
# Example sentences that teach the recogniser our words (loom, bearing, belt...)
LOG_PROMPT = {"ur": "ورکشاپ کی رپورٹ: لوم 4، پمپ 2، کمپریسر 1۔ بیئرنگ، بیلٹ، تیل، گریس، بولٹ، موٹر، صفائی۔ فین کا بولٹ ٹائٹ کیا۔",
              "en": "Workshop report: Loom 4, Pump 2, Compressor 1, Fan 1. Bearing, belt, oil, grease, bolt, motor, cleaning."}
# The safety phrase is left out on purpose: with it in the hint, the recogniser "heard" it in plain hall noise.
COMMAND_PROMPT = "اگلا۔ دوبارہ۔ رکو۔ مدد۔"


def voice_is_clear(wav_bytes, need_db=10):
    """False when the hall is nearly as loud as the speaker. Then the words cannot be trusted."""
    db = A.loudness_db(A.load_any(wav_bytes, "speech.wav"), 0.05)
    return len(db) > 5 and float(np.subtract(*np.percentile(db, [95, 10]))) >= need_db



def best_size():
    """Use the more accurate 'small' model if someone added it, else 'base'."""
    return "small" if os.path.exists(os.path.join(FOLDER, "small", "model.bin")) else "base"


def available():
    try:
        import faster_whisper  # noqa: F401
        return True
    except Exception:
        return False


def transcribe(wav_bytes, size=None, language=None, prompt=None):
    from faster_whisper import WhisperModel
    size = size or best_size()
    if size not in _MODELS:
        local = os.path.join(FOLDER, size)          # already downloaded: works offline
        _MODELS[size] = WhisperModel(local if os.path.exists(os.path.join(local, "model.bin")) else size, device="cpu", compute_type="int8")
    x = A.load_any(wav_bytes, "speech.wav")
    if len(x) < 0.3 * A.SR or np.sqrt(np.mean(x ** 2)) < 0.001:
        return "", language                                  # silence: the recogniser would invent words
    quiet = np.zeros(A.SR // 2, dtype=np.float32)             # short words are missed without a little silence around
    x = np.concatenate([quiet, x / (np.abs(x).max() + 1e-9) * 0.5, quiet]).astype(np.float32)
    segs, info = _MODELS[size].transcribe(x, language=language, beam_size=5, initial_prompt=prompt,
                                          condition_on_previous_text=False)
    text = " ".join(g.text.strip() for g in segs if g.no_speech_prob < 0.6).strip()
    return (text if re.search(r"\w", text) else ""), info.language


# ------------------------------------------------------------------ understanding the words
URDU_DIGITS = str.maketrans("۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩", "01234567890123456789")
WORD_NUMS = {}
for _n, _words in enumerate([
        "ek one aik ایک", "do two دو", "teen three تین ٹین", "char chaar four چار", "panch paanch five پانچ",
        "chhe che chay six چھ چھے", "saat sat seven سات", "aath ath eight آٹھ", "nau no nine نو", "das ten دس",
        "gyarah gyara eleven گیارہ", "barah bara twelve بارہ بارا", "terah tera thirteen تیرہ", "chaudah chauda fourteen چودہ",
        "pandrah pandra fifteen پندرہ", "solah sola sixteen سولہ", "satrah satra seventeen سترہ",
        "atharah athara eighteen اٹھارہ", "unnees nineteen انیس", "bees twenty بیس"], start=1):
    WORD_NUMS.update({w: _n for w in _words.split()})
KINDS = {"loom": "Loom", "looms": "Loom", "lum": "Loom", "لوم": "Loom", "pump": "Pump", "pamp": "Pump", "پمپ": "Pump",
         "compressor": "Compressor", "kampressor": "Compressor", "کمپریسر": "Compressor",
         "fan": "Fan", "فین": "Fan", "pankha": "Fan", "pankhe": "Fan", "پنکھا": "Fan", "پنکھے": "Fan"}
MACHINE = {"machine", "masheen", "mashin", "مشین"}
NUMBER = {"number", "no", "nambar", "num", "نمبر"}


def _words(text):
    t = text.lower().translate(URDU_DIGITS)
    t = re.sub(r"([^\W\d_])(\d)", r"\1 \2", t)                    # "loom7" -> "loom 7"
    return re.findall(r"\d+|[^\W\d_]+", t)


def find_machine(text, machines):
    """
    Which machine is this sentence about? "Loom 7 ka bearing badal diya" -> code of Loom 07.
    Returns None when unsure, so the person picks. A wrong guess would go into the wrong history.
    """
    for c in machines:                                             # the code itself: "L07"
        if re.search(rf"\b{re.escape(c.lower())}\b", text.lower().translate(URDU_DIGITS)):
            return c
    w = _words(text)

    def num(i):
        if not 0 <= i < len(w):
            return None
        return int(w[i]) if w[i].isdigit() else WORD_NUMS.get(w[i])

    def number_near(i):
        """'loom 7', 'loom number 7', '7 number loom', '7 loom'.
        Only numbers touching the machine word count: in 'pump ka bearing badal do', 'do' is not two."""
        j = i + 1
        if j < len(w) and w[j] in NUMBER and num(j + 1) is not None:
            return num(j + 1)
        if num(j) is not None:
            return num(j)
        if w[j:j + 1] == ["ساتھ"] and w[j + 1:j + 2] and w[j + 1] in {"کا", "کی", "کے", "میں"}:
            return 7                                           # "سات" (7) is often written as "ساتھ" (with)
        if i >= 2 and w[i - 1] in NUMBER and num(i - 2) is not None:
            return num(i - 2)
        return int(w[i - 1]) if i >= 1 and w[i - 1].isdigit() else None

    def with_number(codes, n):
        hit = [c for c in codes if re.search(r"(\d+)$", machines[c]["name"])
               and int(re.search(r"(\d+)$", machines[c]["name"]).group(1)) == n]
        return hit[0] if len(hit) == 1 else None

    for i, word in enumerate(w):
        if word in KINDS:
            same = [c for c, m in machines.items() if m["kind"] == KINDS[word]]
            n = number_near(i)
            if n is not None:
                return with_number(same, n)
            if len(same) == 1:
                return same[0]
    for i, word in enumerate(w):
        if word in MACHINE and number_near(i) is not None:
            return with_number(machines, number_near(i))
    return None


NEGATIVE = {"nahi", "nahin", "nhi", "nai", "mat", "na", "not", "dont", "don", "never", "abhi", "نہیں", "مت", "نہ", "ابھی"}
POWER = {"power", "pawar", "bijli", "switch", "supply", "پاور", "بجلی", "سوئچ"}
OFF = {"band", "bund", "off", "بند", "آف"}
COMMANDS = [   # checked in this order: the safest meaning wins
    ("help", {"madad", "help", "مدد"}),
    ("pause", {"ruko", "ruk", "roko", "stop", "pause", "wait", "رکو", "رک", "روکو", "لکو", "لگو"}),
    ("repeat", {"dobara", "dubara", "dobaara", "repeat", "again", "phir", "دوبارہ", "پھر"}),
    ("next", {"agla", "agle", "agli", "aagla", "next", "aage", "اگلا", "اگلے", "اگلی", "آگے"}),
]


def command_from(text):
    """
    Spoken words -> "safe", "help", "pause", "repeat", "next" or None.
    "safe" opens the safety gate, so it needs BOTH a power word and an off word and no "nahi":
    "power band nahi ki" must never unlock the repair steps.
    """
    w = _words(text)
    s = set(w)
    if any(w.count(x) >= 3 for x in s):
        return None                                            # "agla agla agla": the recogniser is stuck in noise
    negative = bool(s & NEGATIVE)
    if s & POWER or s & OFF:
        if negative or not (s & POWER and s & OFF) or s & {"on", "آن", "kya", "کیا"}:
            return None
        return "safe"
    for name, words in COMMANDS:
        if s & words:
            return None if negative and name in ("next", "repeat") else name
    return None


WORK = {   # what was done, from words in either script
    "Bearing": {"bearing", "bearings", "bering", "بیئرنگ", "بیرنگ", "بئرنگ", "بیئرینگ", "بیرینگ"},
    "Belt": {"belt", "belts", "بیلٹ", "بلٹ"},
    "Oil / grease": {"oil", "grease", "greased", "tel", "تیل", "ٹیل", "گریس", "آئل"},
    "Cleaning": {"saaf", "safai", "clean", "cleaned", "صاف", "صفائی", "سفائی", "سفائ"},
    "Bolts": {"bolt", "bolts", "nut", "بولٹ", "بولک", "نٹ"},
    "Motor": {"motor", "موٹر", "موتر"},
}


def find_work(text):
    """Simple tags for the log: 'Loom 7 ka bearing badal diya' -> ['Bearing']"""
    w = set(_words(text))
    return [tag for tag, words in WORK.items() if w & words]
