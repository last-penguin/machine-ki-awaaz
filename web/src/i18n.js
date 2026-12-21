// Every word on screen, in English and Urdu. One language is shown at a time.
import { createContext, useContext } from "react";
import { PAGES } from "./words_pages.js";
import { MORE, SHOWCASE } from "./words_more.js";

export const T = {
  en: {
    nav: { home: "Home", floor: "Factory Floor", check: "Check", repair: "Repair", reports: "Reports", more: "More" },
    classic: "opens the current version",
    lang: "اردو",
    simulated: "simulated",
    // ---------------- landing
    heroKicker: "AI that listens to machines",
    heroTitle: "Hear a breakdown before it happens.",
    heroText:
      "A technician holds a phone near a machine for 10 seconds. Machine ki Awaaz compares the sound with that machine's own normal sound and says Healthy, Warning or Fault, in Urdu or English. No sensors, no internet.",
    ctaFloor: "Open the Factory Floor",
    ctaHow: "How it works",
    heroBadges: ["Works offline", "No hardware to start", "Urdu voice alerts", "Speech removed for privacy"],
    problemKicker: "The problem",
    problemTitle: "In Pakistani textile mills, faults are found when the machine stops.",
    problems: [
      ["Found too late", "A worn bearing or a loose belt changes the sound days before it breaks. Nobody listens to every machine every day."],
      ["Sensors are expensive", "Vibration sensor systems cost lakhs, need installation, internet and a subscription in dollars."],
      ["Knowledge walks away", "The senior fitter who can hear a fault retires or changes jobs. His ear is not written down anywhere."],
      ["Repairs are not checked", "After a repair, nobody measures whether the machine really sounds normal again."],
    ],
    solutionKicker: "The solution",
    solutionTitle: "A phone becomes a stethoscope for every machine.",
    solutionText:
      "The AI learns what each machine sounds like when it is healthy. Every check is compared with that machine's own normal sound, not with a general rule. The result is a health score from 0 to 100, a status and a likely cause.",
    howKicker: "How it works",
    how: [
      ["Record 10 seconds", "Phone or cheap mic near the machine. A quality check refuses clips that are too short, too quiet or too loud."],
      ["Clean the sound", "Seconds with human speech are removed. The hall's background noise (machine off) is subtracted."],
      ["Compare with normal", "The machine's sound fingerprint is compared with its own healthy fingerprint."],
      ["Act on it", "Health score, likely cause, Urdu voice alert, a guided repair, and a second recording that proves the repair worked."],
    ],
    featKicker: "Features",
    featTitle: "Everything a maintenance team needs, in one offline app",
    features: [
      ["10-second check", "Record, upload, or scan the machine's QR code."],
      ["3D Factory Floor", "All machines at a glance. Problem machines blink."],
      ["Urdu voice repair guide", "Step-by-step, hands-free: agla, dobara, ruko."],
      ["Proof by sound", "A repair counts only if the 'after' recording sounds normal."],
      ["Noisy halls", "Noise meter, 3-recording check, alarm only when the problem repeats."],
      ["Fair idle time", "Stops that are not the worker's fault are not counted against him."],
      ["Voice maintenance log", "Say 'Loom 7 ka bearing badal diya' and it is saved."],
      ["WhatsApp shift report", "A short Urdu summary for the owner at the end of the shift."],
    ],
    whyKicker: "A fair question",
    whyTitle: "A good technician can hear a fault. Why use an app?",
    why: [
      ["Earlier", "Ears notice a fault when it is loud. The AI compares small changes against the machine's own normal sound."],
      ["Every machine, every day", "One technician cannot listen carefully to 20 machines every shift. A 10-second check can."],
      ["Memory", "The app remembers how each machine sounded last month. People forget, and people leave."],
      ["Proof", "Before and after recordings show a repair worked, and give the owner a record."],
    ],
    whyLine: "It does not replace the technician's ears. It gives every worker an expert's memory.",
    useKicker: "Use cases",
    useTitle: "Who uses it, and when",
    uses: [
      ["Technician, morning round", "Scans the QR code on each loom, records 10 seconds, moves on. Problem machines get a second recording."],
      ["Maintenance head", "Sees the whole floor in 3D, the 'needs attention' list and how long each machine has been abnormal."],
      ["Fitter during a repair", "Follows the Urdu voice guide with greasy hands, then records again to prove the fix."],
      ["Mill owner", "Gets a WhatsApp summary: problem machines, proven repairs, idle time and estimated savings."],
    ],
    accKicker: "Honest accuracy",
    accTitle: "Measured on real factory recordings",
    accText:
      "Tested on real pumps with real factory noise (DCASE 2020 public dataset). The AI never heard the test clips before.",
    accOne: "AUC, one recording",
    accThree: "AUC, three recordings",
    accCaughtOne: "faults caught, one recording",
    accCaughtThree: "faults caught, three recordings",
    accNote:
      "AUC 1.0 is perfect, 0.5 is guessing. Faults caught at about 6 false alarms per 100 normal checks. Textile looms are not measured yet: that needs recordings from a mill. The demo machines use simulated sound.",
    accNone: "Real-recording test has not been run on this laptop.",
    costKicker: "Cost",
    costTitle: "About PKR 1 million for a 20-machine setup (target)",
    costText: "Starts with the phones a mill already has. Priced in rupees, works offline, no monthly dollar subscription.",
    footer: "AIC378 Speech Processing · COMSATS University · Machine ki Awaaz",
    // ---------------- floor
    floorTitle: "Factory Floor",
    healthy: "Healthy", warning: "Warning", fault: "Fault",
    machines: "machines",
    provenRepairs: "Proven repairs",
    savings: "Estimated savings",
    checkedBySound: "checked by sound",
    perBreakdown: "per breakdown avoided",
    allHalls: "All halls",
    view3d: "3D", view2d: "Grid",
    needsAttention: "Needs attention",
    nothing: "All machines sound normal.",
    abnormalFor: "Abnormal for",
    lowest: "Lowest health",
    simNote: (n, t) => `${n} of ${t} machines show simulated readings. A reading becomes measured after the first real check.`,
    health: "Health",
    likelyCause: "Likely cause (hint)",
    lastCheck: "Last check",
    trend: "Health, last 15 readings",
    checkBtn: "Check this machine",
    repairBtn: "Start repair",
    close: "Close",
    dragHint: "Drag to turn · scroll to zoom · click a machine",
    alarm: { check_again: "One bad check: check again", alarm: "Problem repeated: alarm", ok: "" },
    status: { Healthy: "Healthy", Warning: "Warning", Fault: "Fault" },
    kind: { Loom: "Loom", Pump: "Pump", Compressor: "Compressor", Fan: "Fan" },
    hall: (h) => h,
    cause: {
      bearing: "High whine, likely a worn bearing",
      rubbing: "Scraping, likely a rubbing or loose part",
      imbalance: "Uneven swing, likely imbalance or belt",
      general: "Sound has changed, needs a general inspection",
      null: "Sound has changed",
    },
    hours: (h) => (h < 24 ? `${Math.round(h)} h` : `${Math.floor(h / 24)} d ${Math.round(h % 24)} h`),
    loading: "Loading…",
    offline: "Cannot reach the app server. Is the black window still open?",
  },
  ur: {
    nav: { home: "ہوم", floor: "فیکٹری فلور", check: "چیک", repair: "مرمت", reports: "رپورٹ", more: "مزید" },
    classic: "موجودہ ورژن میں کھلتا ہے",
    lang: "English",
    simulated: "فرضی",
    heroKicker: "مشینوں کی آواز سننے والی اے آئی",
    heroTitle: "خرابی سے پہلے خرابی کی آواز سنیں۔",
    heroText:
      "ٹیکنیشن فون کو مشین کے قریب دس سیکنڈ رکھتا ہے۔ مشین کی آواز اس آواز کا موازنہ اسی مشین کی عام آواز سے کرتی ہے اور بتاتی ہے: ٹھیک، خبردار یا خرابی۔ نہ سینسر، نہ انٹرنیٹ۔",
    ctaFloor: "فیکٹری فلور کھولیں",
    ctaHow: "یہ کیسے کام کرتی ہے",
    heroBadges: ["بغیر انٹرنیٹ", "کوئی ہارڈویئر نہیں", "اردو آواز میں الرٹ", "پرائیویسی کے لیے باتیں حذف"],
    problemKicker: "مسئلہ",
    problemTitle: "پاکستانی ٹیکسٹائل ملوں میں خرابی تب پتا چلتی ہے جب مشین رک جاتی ہے۔",
    problems: [
      ["دیر سے پتا چلتا ہے", "گھسا ہوا بیئرنگ یا ڈھیلی بیلٹ ٹوٹنے سے کئی دن پہلے آواز بدل دیتی ہے۔ کوئی ہر روز ہر مشین نہیں سنتا۔"],
      ["سینسر مہنگے ہیں", "وائبریشن سینسر سسٹم لاکھوں کے ہیں، انہیں لگانا، انٹرنیٹ اور ڈالر میں ماہانہ فیس چاہیے۔"],
      ["تجربہ ساتھ چلا جاتا ہے", "جو سینئر فٹر آواز سے خرابی پہچانتا ہے، وہ ریٹائر ہو جاتا ہے یا نوکری بدل لیتا ہے۔"],
      ["مرمت کی جانچ نہیں ہوتی", "مرمت کے بعد کوئی نہیں ناپتا کہ مشین کی آواز واقعی ٹھیک ہو گئی یا نہیں۔"],
    ],
    solutionKicker: "حل",
    solutionTitle: "فون ہر مشین کے لیے اسٹیتھوسکوپ بن جاتا ہے۔",
    solutionText:
      "اے آئی سیکھتی ہے کہ ہر مشین ٹھیک حالت میں کیسی آواز دیتی ہے۔ ہر چیک کا موازنہ اسی مشین کی اپنی عام آواز سے ہوتا ہے۔ نتیجہ: صفر سے سو تک صحت نمبر، حالت اور ممکنہ وجہ۔",
    howKicker: "طریقہ",
    how: [
      ["دس سیکنڈ ریکارڈ کریں", "فون یا سستا مائیک مشین کے قریب۔ بہت چھوٹی، بہت ہلکی یا بہت تیز ریکارڈنگ رد ہو جاتی ہے۔"],
      ["آواز صاف کریں", "انسانی باتوں والے سیکنڈ نکال دیے جاتے ہیں۔ ہال کا پس منظر شور منفی کیا جاتا ہے۔"],
      ["عام آواز سے موازنہ", "مشین کی آواز کا فنگر پرنٹ اسی مشین کے صحت مند فنگر پرنٹ سے ملایا جاتا ہے۔"],
      ["عمل کریں", "صحت نمبر، ممکنہ وجہ، اردو آواز میں الرٹ، مرمت کی رہنمائی، اور مرمت کا آواز سے ثبوت۔"],
    ],
    featKicker: "خصوصیات",
    featTitle: "مینٹیننس ٹیم کی ہر ضرورت، ایک آف لائن ایپ میں",
    features: [
      ["دس سیکنڈ چیک", "ریکارڈ کریں، فائل دیں، یا مشین کا کیو آر کوڈ اسکین کریں۔"],
      ["تھری ڈی فیکٹری فلور", "سب مشینیں ایک نظر میں۔ خراب مشینیں جھلملاتی ہیں۔"],
      ["اردو آواز میں مرمت گائیڈ", "قدم بہ قدم، ہاتھ لگائے بغیر: اگلا، دوبارہ، رکو۔"],
      ["آواز سے ثبوت", "مرمت تبھی گنی جاتی ہے جب بعد کی آواز ٹھیک ہو۔"],
      ["شور والے ہال", "شور میٹر، تین ریکارڈنگ چیک، الارم صرف مسئلہ دہرانے پر۔"],
      ["منصفانہ فارغ وقت", "جو رکاوٹ کاریگر کی غلطی نہیں، وہ اس کے خلاف نہیں گنی جاتی۔"],
      ["آواز سے مینٹیننس لاگ", "بولیں 'لوم سات کا بیئرنگ بدل دیا' اور یہ محفوظ ہو جاتا ہے۔"],
      ["واٹس ایپ شفٹ رپورٹ", "شفٹ کے آخر میں مالک کے لیے مختصر اردو خلاصہ۔"],
    ],
    whyKicker: "ایک جائز سوال",
    whyTitle: "اچھا ٹیکنیشن آواز سے خرابی پہچان لیتا ہے۔ پھر ایپ کیوں؟",
    why: [
      ["جلدی", "کان خرابی تب پکڑتے ہیں جب آواز اونچی ہو جائے۔ اے آئی چھوٹی تبدیلی بھی مشین کی اپنی آواز سے ملا کر دیکھتی ہے۔"],
      ["ہر مشین، ہر روز", "ایک ٹیکنیشن ہر شفٹ میں بیس مشینیں غور سے نہیں سن سکتا۔ دس سیکنڈ کا چیک کر سکتا ہے۔"],
      ["یادداشت", "ایپ کو یاد ہے کہ پچھلے مہینے ہر مشین کیسی آواز دیتی تھی۔ لوگ بھول جاتے ہیں اور چلے جاتے ہیں۔"],
      ["ثبوت", "پہلے اور بعد کی ریکارڈنگ دکھاتی ہے کہ مرمت کامیاب ہوئی، اور مالک کے پاس ریکارڈ رہتا ہے۔"],
    ],
    whyLine: "یہ ٹیکنیشن کے کانوں کی جگہ نہیں لیتی۔ یہ ہر کاریگر کو ماہر کی یادداشت دیتی ہے۔",
    useKicker: "استعمال",
    useTitle: "کون، کب استعمال کرتا ہے",
    uses: [
      ["ٹیکنیشن، صبح کا چکر", "ہر لوم کا کیو آر کوڈ اسکین کرتا ہے، دس سیکنڈ ریکارڈ کرتا ہے، آگے بڑھتا ہے۔"],
      ["مینٹیننس ہیڈ", "پورا فلور تھری ڈی میں، توجہ طلب مشینیں، اور کب سے خراب ہیں۔"],
      ["مرمت کے دوران فٹر", "گندے ہاتھوں سے اردو آواز گائیڈ کے ساتھ کام، پھر دوبارہ ریکارڈ کر کے ثبوت۔"],
      ["مل مالک", "واٹس ایپ پر خلاصہ: خراب مشینیں، ثابت شدہ مرمت، فارغ وقت اور اندازاً بچت۔"],
    ],
    accKicker: "سچی درستگی",
    accTitle: "اصل فیکٹری ریکارڈنگ پر ناپا گیا",
    accText: "اصل فیکٹری شور والے اصل پمپوں پر جانچا گیا (DCASE 2020 عوامی ڈیٹا)۔ اے آئی نے یہ آوازیں پہلے کبھی نہیں سنی تھیں۔",
    accOne: "AUC، ایک ریکارڈنگ",
    accThree: "AUC، تین ریکارڈنگ",
    accCaughtOne: "خرابیاں پکڑی گئیں، ایک ریکارڈنگ",
    accCaughtThree: "خرابیاں پکڑی گئیں، تین ریکارڈنگ",
    accNote:
      "AUC ایک کا مطلب مکمل درست، آدھے کا مطلب اندازہ۔ ہر سو عام چیک میں تقریباً چھ غلط الارم پر۔ ٹیکسٹائل لوم ابھی نہیں ناپے گئے، اس کے لیے مل کی ریکارڈنگ چاہیے۔ ڈیمو مشینیں فرضی آواز استعمال کرتی ہیں۔",
    accNone: "اس لیپ ٹاپ پر اصل ریکارڈنگ کا ٹیسٹ نہیں چلایا گیا۔",
    costKicker: "لاگت",
    costTitle: "بیس مشینوں کے لیے تقریباً دس لاکھ روپے (ہدف)",
    costText: "مل کے پاس موجود فونز سے شروع۔ قیمت روپوں میں، بغیر انٹرنیٹ، کوئی ماہانہ ڈالر فیس نہیں۔",
    footer: "AIC378 اسپیچ پروسیسنگ · کامسیٹس یونیورسٹی · مشین کی آواز",
    floorTitle: "فیکٹری فلور",
    healthy: "ٹھیک", warning: "خبردار", fault: "خرابی",
    machines: "مشینیں",
    provenRepairs: "ثابت شدہ مرمت",
    savings: "اندازاً بچت",
    checkedBySound: "آواز سے جانچی گئی",
    perBreakdown: "فی ٹلی ہوئی خرابی",
    allHalls: "تمام ہال",
    view3d: "تھری ڈی", view2d: "گرڈ",
    needsAttention: "توجہ طلب",
    nothing: "سب مشینوں کی آواز ٹھیک ہے۔",
    abnormalFor: "خراب حالت میں",
    lowest: "سب سے کم صحت",
    simNote: (n, t) => `${t} میں سے ${n} مشینوں کی ریڈنگ فرضی ہے۔ پہلے اصل چیک کے بعد ریڈنگ ناپی ہوئی بن جاتی ہے۔`,
    health: "صحت",
    likelyCause: "ممکنہ وجہ (اشارہ)",
    lastCheck: "آخری چیک",
    trend: "صحت، آخری پندرہ ریڈنگ",
    checkBtn: "اس مشین کو چیک کریں",
    repairBtn: "مرمت شروع کریں",
    close: "بند کریں",
    dragHint: "گھمانے کے لیے کھینچیں · زوم کے لیے اسکرول · مشین پر کلک کریں",
    alarm: { check_again: "ایک خراب چیک: دوبارہ چیک کریں", alarm: "مسئلہ دہرایا گیا: الارم", ok: "" },
    status: { Healthy: "ٹھیک", Warning: "خبردار", Fault: "خرابی" },
    kind: { Loom: "لوم", Pump: "پمپ", Compressor: "کمپریسر", Fan: "پنکھا" },
    hall: (h) => h.replace("Hall", "ہال").replace("Utility", "یوٹیلیٹی"),
    cause: {
      bearing: "بیئرنگ کی تیز سیٹی جیسی آواز",
      rubbing: "کوئی پرزہ رگڑ کھا رہا ہے یا ڈھیلا ہے",
      imbalance: "مشین جھول رہی ہے: بیلنس یا بیلٹ دیکھیں",
      general: "آواز بدلی ہوئی ہے: عام معائنہ کریں",
      null: "آواز بدلی ہوئی ہے",
    },
    hours: (h) => (h < 24 ? `${Math.round(h)} گھنٹے` : `${Math.floor(h / 24)} دن ${Math.round(h % 24)} گھنٹے`),
    loading: "لوڈ ہو رہا ہے…",
    offline: "ایپ سرور سے رابطہ نہیں ہو رہا۔ کیا کالی ونڈو ابھی کھلی ہے؟",
  },
};

Object.assign(T.en, PAGES.en, SHOWCASE.en);
Object.assign(T.ur, PAGES.ur, SHOWCASE.ur);
for (const l of ["en", "ur"]) {
  const { nav, problemMore, ...rest } = MORE[l];
  for (const k of Object.keys(rest)) if (k in T[l]) console.warn(`words_more.js overrides "${k}"`);   // keep keys unique
  Object.assign(T[l], rest);
  Object.assign(T[l].nav, nav);
  Object.assign(T[l].problem, problemMore);
}

// The online page (Vercel) is a showcase: landing page and demo video only, no AI server behind it.
export const SHOWCASE_MODE = import.meta.env.VITE_SHOWCASE === "1";
export const GITHUB = "https://github.com/last-penguin/machine-ki-awaaz";

export const LangContext = createContext({ lang: "en", t: T.en, setLang: () => {} });
export const useT = () => useContext(LangContext);
export const machineName = (m, lang) =>
  lang === "ur" ? m.name.replace(/^(\w+)/, (k) => T.ur.kind[k] || k) : m.name;
export const rupees = (n) => "Rs " + Math.round(n).toLocaleString("en-PK");
