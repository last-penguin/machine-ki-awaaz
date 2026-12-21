"""Alert sentences in Roman Urdu (screen), Urdu script and Devanagari (for the reading voice)."""
import re

KIND = {"Loom": ("لوم", "लूम"), "Pump": ("پمپ", "पंप"), "Compressor": ("کمپریسر", "कंप्रेसर"), "Fan": ("پنکھا", "पंखा")}
CAUSE = {
    "bearing": ("Bearing kharab ho sakta hai.", "بیئرنگ خراب ہو سکتا ہے۔", "बेयरिंग ख़राब हो सकता है।"),
    "rubbing": ("Koi purza ragar kha raha hai ya dheela hai.", "کوئی پرزہ رگڑ کھا رہا ہے یا ڈھیلا ہے۔", "कोई पुर्ज़ा रगड़ खा रहा है या ढीला है।"),
    "imbalance": ("Balance ya belt ka masla ho sakta hai.", "بیلنس یا بیلٹ کا مسئلہ ہو سکتا ہے۔", "बैलेंस या बेल्ट का मसला हो सकता है।"),
    "general": ("Wajah saaf nahi, aam muaina karein.", "وجہ صاف نہیں، عام معائنہ کریں۔", "वजह साफ़ नहीं, आम मुआयना करें।"),
}
ACT = {"Warning": ("Aaj hi check karein.", "آج ہی چیک کریں۔", "आज ही चेक करें।"),
       "Fault": ("Foran technician bhejein.", "فوراً ٹیکنیشن بھیجیں۔", "फ़ौरन टेक्नीशियन भेजें।")}


def spoken_name(m):
    """'Loom 07' -> ('Loom 7', 'لوم 7', 'लूम 7')"""
    n = re.search(r"(\d+)$", m["name"])
    n = f" {int(n.group(1))}" if n else ""
    ur, hi = KIND.get(m["kind"], (m["kind"], m["kind"]))
    return m["kind"] + n, ur + n, hi + n


def alert(m, status, cause):
    """The same short alert in (roman, urdu, devanagari)."""
    r, u, h = spoken_name(m)
    if status == "Healthy":
        return f"{r} theek chal rahi hai.", f"{u} ٹھیک چل رہی ہے۔", f"{h} ठीक चल रही है।"
    c, a = CAUSE.get(cause, CAUSE["general"]), ACT[status]
    return (f"{r} ki awaaz normal nahi hai. {c[0]} {a[0]}", f"{u} کی آواز نارمل نہیں ہے۔ {c[1]} {a[1]}",
            f"{h} की आवाज़ नॉर्मल नहीं है। {c[2]} {a[2]}")


REPAIR_OK = ("Repair kamyab. Machine ki awaaz wapas normal hai.", "مرمت کامیاب۔ مشین کی آواز واپس نارمل ہے۔",
             "रिपेयर कामयाब। मशीन की आवाज़ वापस नॉर्मल है।")
REPAIR_BAD = ("Masla abhi baqi hai.", "مسئلہ ابھی باقی ہے۔", "मसला अभी बाक़ी है।")
