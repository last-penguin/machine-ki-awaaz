"""
Repair guides and the repair 'session' (which step, how long, paused or not).

Every sentence is stored four ways: Roman Urdu (screen), English (screen),
Urdu script and Devanagari (for the voice that reads it aloud).
The guides are general good practice. The machine's own manual and the senior
engineer always come first, and the screen says so.
"""
import time

SAFETY = ("Sab se pehle machine ki power band karein, aur switch par 'KAAM JAARI HAI' ka tag lagayein. Machine ke poori tarah rukne ka intezar karein.",
          "First switch off the power and put a 'WORK IN PROGRESS' tag on the switch. Wait until the machine has fully stopped.",
          "سب سے پہلے مشین کی پاور بند کریں، اور سوئچ پر کام جاری ہے کا ٹیگ لگائیں۔ مشین کے پوری طرح رکنے کا انتظار کریں۔",
          "सबसे पहले मशीन की पावर बंद करें, और स्विच पर काम जारी है का टैग लगाएँ। मशीन के पूरी तरह रुकने का इंतज़ार करें।")

POWER_ON = ("Kaam mukammal. Guard wapas lagayein, auzaar hatayein, aur sab logon ko machine se door karein. Phir power on karein.",
            "Work finished. Refit the guards, remove all tools and move everyone away. Then switch the power on.",
            "کام مکمل۔ گارڈ واپس لگائیں، اوزار ہٹائیں، اور سب لوگوں کو مشین سے دور کریں۔ پھر پاور آن کریں۔",
            "काम मुकम्मल। गार्ड वापस लगाएँ, औज़ार हटाएँ, और सब लोगों को मशीन से दूर करें। फिर पावर ऑन करें।")

GUIDES = {
    "bearing": {
        "title": "Bearing ki kharabi", "english": "Worn bearing",
        "parts": ["Bearing (same size)", "Grease", "Bearing puller"],
        "steps": [
            ("Haath bearing ke qareeb le jayein, chhuein nahi. Dekhein kaunsi taraf zyada garam hai.",
             "Hold your hand near each bearing without touching it. Find the hotter side. It can burn you.",
             "ہاتھ بیئرنگ کے قریب لے جائیں، چھوئیں نہیں۔ دیکھیں کون سی طرف زیادہ گرم ہے۔",
             "हाथ बेयरिंग के क़रीब ले जाएँ, छुएँ नहीं। देखें कौन सी तरफ़ ज़्यादा गर्म है।"),
            ("Thanda hone ke baad shaft ko haath se ghumayein. Khar khar ho ya atke, to bearing kharab hai.",
             "When it has cooled, turn the shaft by hand. If it grinds or catches, the bearing is worn.",
             "ٹھنڈا ہونے کے بعد شافٹ کو ہاتھ سے گھمائیں۔ کھر کھر ہو یا اٹکے، تو بیئرنگ خراب ہے۔",
             "ठंडा होने के बाद शाफ़्ट को हाथ से घुमाएँ। खर खर हो या अटके, तो बेयरिंग ख़राब है।"),
            ("Belt ya coupling kholein, phir bearing ka cover hatayein.",
             "Remove the belt or coupling, then the bearing cover.",
             "بیلٹ یا کپلنگ کھولیں، پھر بیئرنگ کا کور ہٹائیں۔",
             "बेल्ट या कपलिंग खोलें, फिर बेयरिंग का कवर हटाएँ।"),
            ("Puller se purana bearing nikalein. Hathora seedha bearing par na maarein.",
             "Pull the old bearing off with a puller. Never hit it directly with a hammer.",
             "پلر سے پرانا بیئرنگ نکالیں۔ ہتھوڑا سیدھا بیئرنگ پر نہ ماریں۔",
             "पुलर से पुराना बेयरिंग निकालें। हथौड़ा सीधा बेयरिंग पर न मारें।"),
            ("Same number ka naya bearing lagayein. Grease thori bharein, poora na bharein.",
             "Fit a new bearing with the same number. Add grease but do not fill it completely.",
             "اسی نمبر کا نیا بیئرنگ لگائیں۔ گریس تھوڑی بھریں، پورا نہ بھریں۔",
             "उसी नंबर का नया बेयरिंग लगाएँ। ग्रीस थोड़ी भरें, पूरा न भरें।"),
            ("Cover aur belt wapas lagayein. Shaft haath se ghuma kar tasalli karein ke aaram se ghoomta hai.",
             "Refit the cover and belt. Turn the shaft by hand and make sure it moves smoothly.",
             "کور اور بیلٹ واپس لگائیں۔ شافٹ ہاتھ سے گھما کر تسلی کریں کہ آرام سے گھومتا ہے۔",
             "कवर और बेल्ट वापस लगाएँ। शाफ़्ट हाथ से घुमाकर तसल्ली करें कि आराम से घूमता है।"),
        ]},
    "rubbing": {
        "title": "Ragar ya dheela purza", "english": "Rubbing or loose part",
        "parts": ["Spanner set", "Thread-lock", "Bolts"],
        "steps": [
            ("Guard aur cover dekhein. Koi hissa dheela ya tedha to nahi?",
             "Look at the guards and covers. Is anything loose or bent?",
             "گارڈ اور کور دیکھیں۔ کوئی حصہ ڈھیلا یا ٹیڑھا تو نہیں؟",
             "गार्ड और कवर देखें। कोई हिस्सा ढीला या टेढ़ा तो नहीं?"),
            ("Ghoomne wala hissa haath se ahista ghumayein. Ragar ka nishaan ya chamak talash karein.",
             "Turn the rotating part slowly by hand. Look for rub marks or shiny spots.",
             "گھومنے والا حصہ ہاتھ سے آہستہ گھمائیں۔ رگڑ کا نشان یا چمک تلاش کریں۔",
             "घूमने वाला हिस्सा हाथ से आहिस्ता घुमाएँ। रगड़ का निशान या चमक तलाश करें।"),
            ("Dheele bolt kas dein. Zaroorat ho to thread-lock lagayein.",
             "Tighten the loose bolts. Use thread-lock if needed.",
             "ڈھیلے بولٹ کس دیں۔ ضرورت ہو تو تھریڈ لاک لگائیں۔",
             "ढीले बोल्ट कस दें। ज़रूरत हो तो थ्रेड लॉक लगाएँ।"),
            ("Tedha guard ya cover seedha karein, ya badal dein.",
             "Straighten the bent guard or cover, or replace it.",
             "ٹیڑھا گارڈ یا کور سیدھا کریں، یا بدل دیں۔",
             "टेढ़ा गार्ड या कवर सीधा करें, या बदल दें।"),
            ("Dobara haath se ghumayein aur tasalli karein ke ab kuch nahi ragarta.",
             "Turn it by hand again and make sure nothing rubs now.",
             "دوبارہ ہاتھ سے گھمائیں اور تسلی کریں کہ اب کچھ نہیں رگڑتا۔",
             "दोबारा हाथ से घुमाएँ और तसल्ली करें कि अब कुछ नहीं रगड़ता।"),
        ]},
    "imbalance": {
        "title": "Balance ya belt ka masla", "english": "Imbalance or belt problem",
        "parts": ["Belt (spare)", "Straight edge", "Spanner set"],
        "steps": [
            ("Foundation ke bolt check karein. Koi dheela ho to kas dein.",
             "Check the foundation bolts. Tighten any loose one.",
             "فاؤنڈیشن کے بولٹ چیک کریں۔ کوئی ڈھیلا ہو تو کس دیں۔",
             "फ़ाउंडेशन के बोल्ट चेक करें। कोई ढीला हो तो कस दें।"),
            ("Pankhe ya rotor par jama mitti aur dhaaga saaf karein. Is se bhi balance kharab hota hai.",
             "Clean dust and thread off the fan or rotor. Build-up also causes imbalance.",
             "پنکھے یا روٹر پر جمع مٹی اور دھاگا صاف کریں۔ اس سے بھی بیلنس خراب ہوتا ہے۔",
             "पंखे या रोटर पर जमा मिट्टी और धागा साफ़ करें। इससे भी बैलेंस ख़राब होता है।"),
            ("Belt dekhein. Ghisa hua ya phata ho to badal dein.",
             "Look at the belt. Replace it if it is worn or cracked.",
             "بیلٹ دیکھیں۔ گھسا ہوا یا پھٹا ہو تو بدل دیں۔",
             "बेल्ट देखें। घिसा हुआ या फटा हो तो बदल दें।"),
            ("Belt ka tension machine ke manual ke mutabiq karein. Na bohat dheela, na bohat sakht.",
             "Set the belt tension as the machine's manual says. Not too loose, not too tight.",
             "بیلٹ کا ٹینشن مشین کے مینوئل کے مطابق کریں۔ نہ بہت ڈھیلا، نہ بہت سخت۔",
             "बेल्ट का टेंशन मशीन के मैनुअल के मुताबिक़ करें। न बहुत ढीला, न बहुत सख़्त।"),
            ("Dono pulley par seedhi patti rakh kar dekhein ke woh ek line mein hain.",
             "Hold a straight edge across both pulleys and check that they are in line.",
             "دونوں پلی پر سیدھی پٹی رکھ کر دیکھیں کہ وہ ایک لائن میں ہیں۔",
             "दोनों पुली पर सीधी पट्टी रखकर देखें कि वे एक लाइन में हैं।"),
        ]},
    "general": {
        "title": "Aam muaina", "english": "General inspection",
        "parts": ["Spanner set", "Grease", "Torch"],
        "steps": [
            ("Machine ke ird gird dekhein. Tel ka risaao, jalne ki boo, ya dheeli taar to nahi?",
             "Look around the machine. Any oil leak, burning smell or loose wire?",
             "مشین کے ارد گرد دیکھیں۔ تیل کا رساؤ، جلنے کی بو، یا ڈھیلی تار تو نہیں؟",
             "मशीन के इर्द गिर्द देखें। तेल का रिसाव, जलने की बू, या ढीली तार तो नहीं?"),
            ("Sab bolt aur guard check karein. Dheele ho to kas dein.",
             "Check all bolts and guards. Tighten any that are loose.",
             "سب بولٹ اور گارڈ چیک کریں۔ ڈھیلے ہوں تو کس دیں۔",
             "सब बोल्ट और गार्ड चेक करें। ढीले हों तो कस दें।"),
            ("Shaft haath se ghumayein. Atakta hai ya awaaz karta hai?",
             "Turn the shaft by hand. Does it catch or make a noise?",
             "شافٹ ہاتھ سے گھمائیں۔ اٹکتا ہے یا آواز کرتا ہے؟",
             "शाफ़्ट हाथ से घुमाएँ। अटकता है या आवाज़ करता है?"),
            ("Mitti aur dhaaga saaf karein. Wajah na mile to Madad ka button dabayein.",
             "Clean off dust and thread. If you cannot find the cause, press Madad (help).",
             "مٹی اور دھاگا صاف کریں۔ وجہ نہ ملے تو مدد کا بٹن دبائیں۔",
             "मिट्टी और धागा साफ़ करें। वजह न मिले तो मदद का बटन दबाएँ।"),
        ]},
}


def guide_for(cause):
    return GUIDES.get(cause or "general", GUIDES["general"])


# ------------------------------------------------------------------ the repair session
# A plain dict kept in the data file, so a refresh, a QR scan or a flat phone battery loses nothing.
# stage: "safety" -> "steps" -> "power_on" -> "verify"

def new_session(code, cause, technician, before, now=None):
    return {"code": code, "cause": cause or "general", "technician": technician, "before": before,
            "stage": "safety", "step": 0, "times": [], "spent": 0.0, "running_since": None,
            "opened": now or time.time(), "help": []}


def _n(r):
    return len(guide_for(r["cause"])["steps"])


def step_seconds(r, now=None):
    """Working time on the current step. Paused time does not count."""
    return r["spent"] + ((now or time.time()) - r["running_since"] if r["running_since"] else 0.0)


def is_paused(r):
    return r["stage"] == "steps" and r["running_since"] is None


def begin(r, power_off, tagged, now=None):
    """Safety gate: the steps open only when both are confirmed."""
    if r["stage"] != "safety" or not (power_off and tagged):
        return False
    r.update(stage="steps", step=0, times=[], spent=0.0, running_since=now or time.time())
    return True


def toggle_pause(r, now=None):
    if r["stage"] != "steps":
        return
    now = now or time.time()
    if r["running_since"]:
        r["spent"], r["running_since"] = step_seconds(r, now), None
    else:
        r["running_since"] = now


def next_step(r, now=None):
    """Finish the current step. Does nothing while paused or before the safety gate."""
    if r["stage"] != "steps" or is_paused(r):
        return False
    now = now or time.time()
    r["times"].append(round(step_seconds(r, now), 1))
    r["spent"] = 0.0
    if r["step"] + 1 < _n(r):
        r.update(step=r["step"] + 1, running_since=now)
    else:
        r.update(stage="power_on", running_since=None)
    return True


def previous_step(r, now=None):
    """Go back one step. Its earlier time is kept and continues to count."""
    if r["stage"] != "steps" or r["step"] == 0:
        return False
    back = r["times"].pop()
    r.update(step=r["step"] - 1, spent=back + step_seconds(r, now), running_since=now or time.time())
    return True


def power_restored(r, clear):
    if r["stage"] == "power_on" and clear:
        r["stage"] = "verify"
        return True
    return False


def work_again(r):
    """Still abnormal: back to the SAFETY gate, because the power is on again."""
    r.setdefault("earlier_rounds", []).append(r["times"])
    r.update(stage="safety", step=0, times=[], spent=0.0, running_since=None)


def total_minutes(r):
    return round((sum(r["times"]) + sum(map(sum, r.get("earlier_rounds", [])))) / 60, 1)
