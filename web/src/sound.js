// Getting sound in and out: raw microphone recording, files, reading aloud, and the app server.

export async function api(path, body) {
  let r;
  try {
    r = await fetch("api/" + path, body === undefined ? undefined
      : { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  } catch {
    throw Object.assign(new Error("offline"), { problem: "offline" });
  }
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(j.problem || j.error || "error"), { problem: j.problem, detail: j.error });
  return j;
}

export const fileToB64 = (file) => new Promise((ok, bad) => {
  const fr = new FileReader();
  fr.onload = () => ok(String(fr.result).split(",")[1]);
  fr.onerror = bad;
  fr.readAsDataURL(file);
});

function wavB64(x, rate) {
  const b = new ArrayBuffer(44 + x.length * 2), v = new DataView(b);
  const w = (o, s) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
  w(0, "RIFF"); v.setUint32(4, 36 + x.length * 2, true); w(8, "WAVE"); w(12, "fmt ");
  v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, rate, true);
  v.setUint32(28, rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, "data"); v.setUint32(40, x.length * 2, true);
  for (let i = 0; i < x.length; i++) v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, x[i])) * 32767, true);
  let s = "";
  const u = new Uint8Array(b);
  for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768));
  return btoa(s);
}

/**
 * Records RAW microphone sound. Browsers normally apply noise suppression made for phone calls,
 * and that removes steady hum, which is exactly the machine sound we need. Here it is turned off.
 * start(seconds, onTick) resolves with { data (base64 wav, 16 kHz), cleaned }. stop() ends early.
 */
export class Recorder {
  async start(seconds, onTick) {
    if (!navigator.mediaDevices?.getUserMedia) throw Object.assign(new Error("mic"), { problem: "micBlocked" });
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
    } catch {
      ctx.close();
      throw Object.assign(new Error("mic"), { problem: "micDenied" });
    }
    await ctx.resume();
    const chunks = [], src = ctx.createMediaStreamSource(stream), node = ctx.createScriptProcessor(4096, 1, 1);
    const t0 = Date.now();
    return new Promise((done, fail) => {
      node.onaudioprocess = (e) => {
        const d = e.inputBuffer.getChannelData(0);
        chunks.push(new Float32Array(d));
        let s = 0;
        for (const v of d) s += v * v;
        const left = seconds - (Date.now() - t0) / 1000;
        onTick?.({ level: Math.sqrt(s / d.length), left: Math.max(0, Math.ceil(left)) });
        if (left <= 0) this.stop();
      };
      src.connect(node);
      node.connect(ctx.destination);
      this.stop = async () => {
        this.stop = () => {};
        node.disconnect();
        const cleaned = !!stream.getAudioTracks()[0].getSettings().noiseSuppression;
        stream.getTracks().forEach((t) => t.stop());
        const rate = ctx.sampleRate;
        ctx.close();
        let n = 0;
        for (const c of chunks) n += c.length;
        let x = new Float32Array(n), o = 0;
        for (const c of chunks) { x.set(c, o); o += c.length; }
        x = x.subarray(Math.min(n, Math.round(rate * 0.4)));          // drop the click of the button press
        if (x.length < rate * 0.5) return fail(Object.assign(new Error("short"), { problem: "tooShort" }));
        const off = new OfflineAudioContext(1, Math.ceil((x.length * 16000) / rate), 16000);
        const buf = off.createBuffer(1, x.length, rate);
        buf.copyToChannel(x, 0);
        const s = off.createBufferSource();
        s.buffer = buf; s.connect(off.destination); s.start();
        const y = (await off.startRendering()).getChannelData(0);
        done({ data: wavB64(y, 16000), name: "recording.wav", source: "recorded", cleaned });
      };
    });
  }
  stop() {}
}

/**
 * Reads a sentence aloud in the browser, offline. Spoken Urdu and Hindi are nearly the same, and a voice
 * reads its own script best: an Urdu voice gets Urdu script, a Hindi voice (built into Macs) Devanagari,
 * otherwise Roman Urdu.
 */
export function speak(roman, ur, hi) {
  const S = window.speechSynthesis;
  if (!S) return;
  const go = () => {
    const v = S.getVoices(), by = (l) => v.find((x) => x.lang.replace("_", "-").toLowerCase().startsWith(l));
    const vu = ur && by("ur"), vh = hi && by("hi"), en = by("en-in");
    const u = new SpeechSynthesisUtterance(vu ? ur : vh ? hi : roman), voice = vu || vh || en;
    if (voice) { u.voice = voice; u.lang = voice.lang; }
    u.rate = 0.92;
    S.cancel();
    S.speak(u);
    window.__mkU = u;                     // keeps Safari from dropping it half way
  };
  S.getVoices().length ? go() : setTimeout(go, 400);
}
export const quiet = () => window.speechSynthesis?.cancel();
