// Pieces shared by the Check and Repair pages.
import { useEffect, useRef, useState } from "react";
import { machineName, useT } from "./i18n.js";
import { fileToB64, Recorder } from "./sound.js";

const DEMO = {
  en: { healthy: "Healthy", bearing: "Worn bearing", rubbing: "Rubbing", imbalance: "Imbalance", after_repair: "After repair",
        real_normal: "Real: normal pump", real_fault: "Real: faulty pump" },
  ur: { healthy: "ٹھیک", bearing: "خراب بیئرنگ", rubbing: "رگڑ", imbalance: "بیلنس", after_repair: "مرمت کے بعد",
        real_normal: "اصل: ٹھیک پمپ", real_fault: "اصل: خراب پمپ" },
};
export const demoLabel = (file, lang) => {
  const k = file.replace(/^\d+_/, "").replace(/\.wav$/, "");
  const label = DEMO[lang][k] || k;
  // two real faulty recordings: "A" and "B"
  return k === "real_fault" ? `${label} ${file.startsWith("2") ? "A" : "B"}` : label;
};

/** One sound from the microphone, a file or a demo clip. Calls onSound({data|demo, name, label, source}). */
export function SoundInput({ seconds = 10, demoClips = [], highlight, onSound, busy, label, sources = ["record", "upload", "demo"] }) {
  const { t, lang } = useT();
  const [src, setSrc] = useState("record");
  const [rec, setRec] = useState(null);                 // {left, levels}
  const [err, setErr] = useState(null);
  const recorder = useRef(null);
  const canvas = useRef(null);
  useEffect(() => () => recorder.current?.stop(), []);
  useEffect(() => {                                       // live loudness bars while recording
    const c = canvas.current;
    if (!c || !rec) return;
    c.width = c.clientWidth * 2; c.height = 72;
    const g = c.getContext("2d"), n = Math.floor(c.width / 10);
    g.clearRect(0, 0, c.width, c.height);
    g.fillStyle = "#2dd4bf";
    rec.levels.slice(-n).forEach((v, i) => { const h = Math.max(4, Math.min(70, v * 300)); g.fillRect(i * 10, 36 - h / 2, 6, h); });
  }, [rec]);

  const record = async () => {
    setErr(null);
    const r = new Recorder();
    recorder.current = r;
    const levels = [];
    setRec({ left: seconds, levels });
    try {
      const out = await r.start(seconds, ({ level, left }) => { levels.push(level); setRec({ left, levels: [...levels] }); });
      setRec(null);
      onSound({ ...out, label: t.src.record });
      if (out.cleaned) setErr(t.filtered);
    } catch (e) {
      setRec(null);
      setErr(t[e.problem] || t.micDenied);
    }
  };
  const upload = async (e) => {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    onSound({ data: await fileToB64(f), name: f.name, source: "uploaded", label: f.name });
  };

  return (
    <div className="sound-in">
      {label && <div className="lbl-sm">{label}</div>}
      <div className="seg left" role="tablist">
        {sources.map((k) => (
          <button key={k} role="tab" aria-selected={src === k} className={src === k ? "on" : ""} disabled={!!rec}
                  onClick={() => { setSrc(k); setErr(null); }}>{t.src[k]}</button>
        ))}
      </div>
      {src === "record" && (
        <div className="rec-box">
          {rec ? (
            <button className="btn rec" onClick={() => recorder.current?.stop()}>■ {t.stop}</button>
          ) : (
            <button className="btn primary" onClick={record} disabled={busy}>● {t.recordBtn(seconds)}</button>
          )}
          <div className="rec-side">
            <div>{rec ? t.listening(rec.left) : t.holdStill}</div>
            {rec && <canvas ref={canvas} className="levels" />}
          </div>
        </div>
      )}
      {src === "upload" && (
        <label className={"drop" + (busy ? " off" : "")}>
          <input type="file" accept="audio/*,.wav,.m4a,.mp3,.aac,.caf,.3gp,.amr,.flac,.aiff" onChange={upload} disabled={busy} />
          <b>{t.chooseFile}</b><span>{t.fileTypes}</span>
        </label>
      )}
      {src === "demo" && (
        <div>
          <div className="chips">
            {demoClips.map((c) => (
              <button key={c} className={"chip" + (highlight && c.includes(highlight) ? " hl" : "")} disabled={busy}
                      onClick={() => onSound({ demo: c, label: demoLabel(c, lang), source: "simulated clip" })}>
                {demoLabel(c, lang)}
              </button>
            ))}
          </div>
          {demoClips.length > 0 && demoClips.every((c) => c.includes("real"))
            ? <p className="small-note"><span className="tag real">{t.tags.realClip}</span> {t.demoRealNote}</p>
            : <p className="small-note"><span className="tag">{t.simulated}</span> {t.demoNote}</p>}
        </div>
      )}
      {err && <p className="warn-line">{err}</p>}
    </div>
  );
}

export function MachinePicker({ machines, code, onPick, extra }) {
  const { t, lang } = useT();
  const halls = [...new Set(machines.map((m) => m.hall))];
  return (
    <label className="picker">
      <span>{t.machine}</span>
      <select value={code || ""} onChange={(e) => onPick(e.target.value)}>
        {halls.map((h) => (
          <optgroup key={h} label={t.hall(h)}>
            {machines.filter((m) => m.hall === h).map((m) => (
              <option key={m.code} value={m.code}>
                {machineName(m, lang)} · {t.status[m.status]} · {m.health}{extra?.(m) || ""}
              </option>
            ))}
          </optgroup>
        ))}
      </select>
    </label>
  );
}

export function WhatsApp({ to, text }) {
  const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  return (
    <div className="wa">
      <div className="wa-head"><span className="wa-av">{to[0]}</span>{to}</div>
      <div className="wa-body"><div className="wa-msg">{text}<span className="wa-t">{time} ✓✓</span></div></div>
    </div>
  );
}

export function Modal({ title, onClose, children }) {
  useEffect(() => {
    const k = (e) => e.key === "Escape" && onClose();
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [onClose]);
  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal" role="dialog" aria-label={title} onClick={(e) => e.stopPropagation()}>
        <button className="x" onClick={onClose} aria-label="Close">✕</button>
        <h3>{title}</h3>
        {children}
      </div>
    </div>
  );
}

export const StatusWord = ({ status }) => {
  const { t } = useT();
  return <span className={"st " + status}>{t.status[status]}</span>;
};

/** A row of number tiles: [label, value, small text, status for a coloured dot]. */
export function Kpis({ items }) {
  return (
    <div className="kpis">
      {items.map(([lbl, val, sub, dot]) => (
        <div className="kpi" key={lbl}>
          <div className="lbl">{dot && <span className="dot" style={{ background: dot }} />}{lbl}</div>
          <div className="val num">{val}</div>
          {sub && <div className="sub">{sub}</div>}
        </div>
      ))}
    </div>
  );
}

/** Problem text from a server answer. */
export const problemText = (e, t) => t.problem[e?.problem] || (e?.detail ? `${e.detail}` : t.problem.offline);
