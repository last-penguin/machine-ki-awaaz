// Voice Maintenance Log: speak (or type) a note, and it lands in the right machine's history.
import { useEffect, useRef, useState } from "react";
import { machineName, useT } from "./i18n.js";
import { api, Recorder } from "./sound.js";
import { usePickedMachine } from "./Check.jsx";
import { MachinePicker, problemText } from "./Parts.jsx";

export default function Log({ routeCode }) {
  const { t, lang } = useT();
  const { machines, code, pick, error } = usePickedMachine(routeCode, "log");
  const [view, setView] = useState(null);
  const [note, setNote] = useState("");
  const [heard, setHeard] = useState(false);
  const [found, setFound] = useState(null);                 // {machine, work}
  const [speechLang, setSpeechLang] = useState("ur");
  const [rec, setRec] = useState(null);                     // "listen" | "work"
  const [left, setLeft] = useState(15);
  const [tech, setTech] = useState(localStorage.getItem("mka-tech") || "");
  const [msg, setMsg] = useState(null);                     // [kind, text]
  const recorder = useRef(null);

  const load = (c = code) => c && api(`log?code=${c}`).then(setView).catch((e) => setMsg(["bad", problemText(e, t)]));
  useEffect(() => { load(); }, [code]);                     // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {                                         // which machine and work does the note mention?
    if (!note.trim()) { setFound(null); return; }
    const id = setTimeout(() => api("log/parse", { text: note }).then((f) => {
      setFound(f);
      if (f.machine && f.machine !== code) pick(f.machine);
    }).catch(() => {}), 350);
    return () => clearTimeout(id);
  }, [note]);                                               // eslint-disable-line react-hooks/exhaustive-deps

  const speak = async () => {
    setMsg(null); setRec("listen"); setLeft(15);
    const r = new Recorder();
    recorder.current = r;
    try {
      const out = await r.start(15, ({ left }) => setLeft(left));
      setRec("work");
      const a = await api("log/listen", { data: out.data, lang: speechLang });
      if (a.noisy) setMsg(["warn", t.logNoisy]);
      else { setNote(a.text); setHeard(true); }
    } catch (e) {
      setMsg(["bad", t[e.problem] || problemText(e, t)]);
    }
    setRec(null);
  };

  const save = async () => {
    setMsg(null);
    try {
      localStorage.setItem("mka-tech", tech.trim());
      const v = await api("log/save", { text: note, code, technician: tech, spoken: heard });
      setView(v);
      setMsg(["good", t.noteSaved(machineName(machines.find((m) => m.code === code), lang))]);
      setNote(""); setHeard(false); setFound(null);
    } catch (e) { setMsg(["bad", problemText(e, t)]); }
  };

  if (error) return <div className="page"><p className="bad-txt">{t.problem[error] || t.offline}</p></div>;
  if (!machines || !view) return <div className="page"><p className="muted">{t.loading}</p></div>;
  const m = machines.find((x) => x.code === code);
  const ready = note.trim() && tech.trim() && code;

  return (
    <div className="page">
      <div className="page-head">
        <div><h1>{t.logTitle}</h1><p className="muted">{t.logSub}</p></div>
      </div>
      <div className="check-top">
        <section className="panel big">
          <h3>{t.speakNote}</h3>
          {view.voice ? (
            <div className="rec-box">
              {rec === "listen"
                ? <button className="btn rec" onClick={() => recorder.current?.stop()}>■ {t.stopBtn} · <span className="num">{left}</span></button>
                : <button className="btn primary" onClick={speak} disabled={!!rec}>🎤 {rec === "work" ? t.writing : t.speakBtn}</button>}
              <div className="seg left" role="tablist">
                {[["ur", t.langUr], ["en", t.langEn]].map(([k, l]) => (
                  <button key={k} className={speechLang === k ? "on" : ""} aria-selected={speechLang === k} onClick={() => setSpeechLang(k)} disabled={!!rec}>{l}</button>
                ))}
              </div>
            </div>
          ) : <p className="warn-line">{t.noVoice}</p>}
          <label className="lbl-sm">{t.noteLabel}</label>
          <textarea className="inp" rows={3} value={note} placeholder={t.notePh} onChange={(e) => { setNote(e.target.value); }} />
          {heard && <p className="small-note">{t.asrWarn}</p>}
          {note.trim() && found && (
            <div className="tags">
              <span className={found.machine ? "ok-line" : "warn-line"} style={{ margin: 0 }}>
                {found.machine ? t.found(machineName(machines.find((x) => x.code === found.machine), lang)) : t.notFound}
              </span>
              {found.work.map((w) => <span key={w} className="tag grey">{w}</span>)}
            </div>
          )}
          <div className="grid g2" style={{ marginTop: 12 }}>
            <MachinePicker machines={machines} code={code} onPick={pick} />
            <label className="picker"><span>{t.tech}</span>
              <input className="inp" style={{ margin: 0 }} value={tech} placeholder="Aslam" onChange={(e) => setTech(e.target.value)} /></label>
          </div>
          <div style={{ marginTop: 14 }}>
            <button className="btn primary" onClick={save} disabled={!ready}>💾 {t.saveNote}</button>
          </div>
          {msg && <p className={msg[0] === "good" ? "ok-line" : msg[0] === "warn" ? "warn-line" : "bad-txt"}>{msg[1]}</p>}
        </section>
        <aside className="panel">
          <h3>{t.historyOf(machineName(m, lang))}</h3>
          {view.history.length ? (
            <div className="hist">
              {view.history.map((h, i) => (
                <div className="hist-row" key={i}>
                  <div className="hr-top"><b>{t.kindWord[h.type] || h.type}</b><span className="num muted">{h.time}</span></div>
                  <div className="muted">{h.details}</div>
                </div>
              ))}
            </div>
          ) : <p className="muted small">{t.noHistory}</p>}
        </aside>
      </div>
      {view.notes.length > 0 && (
        <section className="panel">
          <h3>{t.recentNotes}</h3>
          <table className="tbl"><tbody>
            {view.notes.map((v, i) => (
              <tr key={i}><td className="num muted">{v.time}</td><td>{v.machine}</td><td>{v.technician}</td><td>{v.note}</td>
                <td>{v.spoken ? "🎤" : "⌨️"}</td></tr>
            ))}
          </tbody></table>
        </section>
      )}
    </div>
  );
}
