// Machine Usage and Idle Time: from a shift recording, when the machine ran, when it stopped, and why.
import { useEffect, useRef, useState } from "react";
import { useT } from "./i18n.js";
import { api, fileToB64, Recorder } from "./sound.js";
import { usePickedMachine } from "./Check.jsx";
import { Kpis, MachinePicker, problemText } from "./Parts.jsx";

const KINDS = ["Running", "Planned", "Not worker's fault", "No reason", "Short pause", "Reason not chosen"];
export const KIND_COLOR = {
  Running: "#2dd4bf", Planned: "#5b8def", "Not worker's fault": "#e8a33d", "No reason": "#ef5b5b",
  "Short pause": "#3d4f56", "Reason not chosen": "url(#unk)",
};
const REASONS = ["break", "material_change", "no_material", "broken", "none"];

const clock = (start, minutes) => {
  const [h, m] = start.split(":").map(Number);
  const d = new Date(2000, 0, 1, h, m + minutes);
  return d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
};
const fmt = (v) => (v >= 10 || Number.isInteger(v) ? Math.round(v) : Number(v.toFixed(1)));

function Timeline({ segs, total, start }) {
  const { t } = useT();
  const [tip, setTip] = useState(null);
  const W = 1000, H = 64, x = (m) => (m / total) * W;
  const ticks = Array.from({ length: 7 }, (_, i) => (i * total) / 6);
  const used = KINDS.filter((k) => segs.some((s) => s[2] === k));
  return (
    <div className="chart">
      <div className="legend">
        {used.map((k) => <span key={k}><i className={k === "Reason not chosen" ? "unk" : ""} style={{ background: k === "Reason not chosen" ? undefined : KIND_COLOR[k] }} />{t.kinds[k]}</span>)}
      </div>
      <div className="plot" onMouseLeave={() => setTip(null)}>
        <svg viewBox={`0 0 ${W} ${H + 26}`} role="img" aria-label={t.whyStop}>
          <defs>
            <pattern id="unk" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="8" height="8" fill="#55656b" /><line x1="0" y1="0" x2="0" y2="8" stroke="#8a9a9f" strokeWidth="3" />
            </pattern>
          </defs>
          {segs.map(([a, b, k], i) => (
            <rect key={i} x={x(a) + 1} y={4} width={Math.max(1, x(b) - x(a) - 2)} height={H - 8} rx={3} fill={KIND_COLOR[k]}
                  onMouseMove={(e) => {
                    const r = e.currentTarget.ownerSVGElement.getBoundingClientRect();
                    setTip({ left: e.clientX - r.left, k, a, b });
                  }} />
          ))}
          {ticks.map((m, i) => (
            <text key={i} className="ax" x={Math.min(W - 24, Math.max(24, x(m)))} y={H + 18} textAnchor="middle">{clock(start, m)}</text>
          ))}
        </svg>
        {tip && (
          <div className="ctip" style={{ left: tip.left, top: -8 }}>
            <b>{t.kinds[tip.k]}</b> <span className="h">{clock(start, tip.a)}–{clock(start, tip.b)} · {fmt(tip.b - tip.a)} {t.min}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Usage({ routeCode }) {
  const { t } = useT();
  const { machines, code, pick, error } = usePickedMachine(routeCode, "usage");
  const [worker, setWorker] = useState(localStorage.getItem("mka-worker") || "");
  const [start, setStart] = useState("08:00");
  const [minGap, setMinGap] = useState(5);
  const [src, setSrc] = useState("demo");
  const [shift, setShift] = useState(null);                 // answer of usage/analyse
  const [assume, setAssume] = useState(null);
  const [reasons, setReasons] = useState([]);
  const [sum, setSum] = useState(null);
  const [busy, setBusy] = useState(null);
  const [msg, setMsg] = useState(null);
  const [saved, setSaved] = useState(null);
  const rec = useRef(null);
  const [left, setLeft] = useState(null);

  useEffect(() => { api("usage").then((u) => setSaved(u.shifts)).catch(() => {}); }, []);
  useEffect(() => {
    if (!shift) return;
    api("usage/summary", { id: shift.id, min_gap: minGap, reasons, assume }).then(setSum).catch((e) => setMsg(["bad", problemText(e, t)]));
  }, [shift, minGap, reasons, assume]);                       // eslint-disable-line react-hooks/exhaustive-deps

  const analyse = async (body) => {
    setMsg(null); setSum(null); setShift(null); setReasons([]); setAssume(null); setBusy("measure");
    try { setShift(await api("usage/analyse", body)); } catch (e) { setMsg(["bad", problemText(e, t)]); }
    setBusy(null);
  };
  const upload = async (e) => {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (f) analyse({ data: await fileToB64(f), name: f.name });
  };
  const record = async () => {
    const r = new Recorder();
    rec.current = r;
    setBusy("rec");
    try {
      const out = await r.start(120, ({ left }) => setLeft(left));
      setLeft(null);
      await analyse({ data: out.data, name: "recording.wav" });
    } catch (e) { setLeft(null); setBusy(null); setMsg(["bad", t[e.problem] || problemText(e, t)]); }
  };
  const save = async () => {
    setMsg(null);
    try {
      localStorage.setItem("mka-worker", worker.trim());
      const u = await api("usage/save", { id: shift.id, min_gap: minGap, reasons, assume, worker, code, start });
      setSaved(u.shifts);
      setMsg(["good", t.shiftSaved]);
    } catch (e) { setMsg(["bad", problemText(e, t)]); }
  };

  if (error) return <div className="page"><p className="bad-txt">{t.problem[error] || t.offline}</p></div>;
  if (!machines) return <div className="page"><p className="muted">{t.loading}</p></div>;
  const waiting = sum?.gaps ? sum.gaps.filter((g) => !g.reason).length : 0;

  return (
    <div className="page">
      <div className="page-head">
        <div><h1>{t.usageTitle}</h1><p className="muted">{t.usageSub}</p></div>
      </div>
      <p className="small-note">🔒 {t.usagePrivacy}</p>
      <section className="panel big">
        <div className="form-row">
          <MachinePicker machines={machines} code={code} onPick={pick} />
          <label className="picker"><span>{t.worker}</span><input className="inp" value={worker} placeholder="Ahmed" onChange={(e) => setWorker(e.target.value)} /></label>
          <label className="picker"><span>{t.startAt}</span><input className="inp num" type="time" value={start} onChange={(e) => setStart(e.target.value || "08:00")} /></label>
          <label className="picker"><span>{t.askAfter}</span><input className="inp num" type="number" min={1} max={60} value={minGap}
                 onChange={(e) => { setMinGap(Math.max(1, Math.min(60, Number(e.target.value) || 5))); setReasons([]); }} /></label>
        </div>
        <div className="lbl-sm">{t.shiftFrom}</div>
        <div className="seg left" role="tablist">
          {[["demo", t.shiftDemo], ["upload", t.shiftUpload], ["record", t.shiftRecord]].map(([k, l]) => (
            <button key={k} role="tab" aria-selected={src === k} className={src === k ? "on" : ""} disabled={!!busy} onClick={() => setSrc(k)}>{l}</button>
          ))}
        </div>
        {src === "demo" && (
          <div className="rec-box">
            <button className="btn primary" disabled={!!busy} onClick={() => analyse({ demo: true })}>▶ {t.shiftDemo}</button>
            <p className="small-note"><span className="tag">{t.simulated}</span> {t.shiftDemoNote}</p>
          </div>
        )}
        {src === "upload" && (
          <label className={"drop" + (busy ? " off" : "")}>
            <input type="file" accept="audio/*,.wav,.m4a,.mp3,.aac,.caf,.3gp,.amr,.flac,.aiff" onChange={upload} />
            <b>{t.chooseFile}</b><span>{t.shiftUploadHint}</span>
          </label>
        )}
        {src === "record" && (
          <div className="rec-box">
            {busy === "rec" && left !== null
              ? <button className="btn rec" onClick={() => rec.current?.stop()}>■ {t.stop} · <span className="num">{left}</span></button>
              : <button className="btn primary" disabled={!!busy} onClick={record}>● {t.shiftRecord}</button>}
          </div>
        )}
        {busy === "measure" && <div className="busy" style={{ marginTop: 12 }}><span className="spin" />{t.measuring}</div>}
        {msg && <p className={msg[0] === "good" ? "ok-line" : "bad-txt"}>{msg[1]}</p>}
      </section>

      {sum?.needs_answer && (
        <section className="panel">
          <p>{t.sameLevel}</p>
          <div className="chips">
            <button className="chip" onClick={() => setAssume("running")}>{t.wasRunning}</button>
            <button className="chip" onClick={() => setAssume("off")}>{t.wasOff}</button>
          </div>
        </section>
      )}

      {sum && !sum.needs_answer && (
        <div className="result">
          <section className="panel">
            {sum.simulated && <p className="small-note"><span className="tag">{t.simulated}</span> {t.shiftDemoNote}</p>}
            <Timeline segs={sum.segments} total={sum.total} start={start} />
          </section>
          <Kpis items={[
            [t.tRecording, `${fmt(sum.total)} ${t.min}`, t.sRecording],
            [t.tRan, `${fmt(sum.minutes.Running)} ${t.min}`, t.sRan, KIND_COLOR.Running],
            [t.tUtil, `${sum.utilization}%`, t.sUtil],
            [t.tFair, `${sum.fair_utilization}%`, t.sFair],
            [t.tWasted, `${fmt(sum.minutes["No reason"])} ${t.min}`, t.sWasted, KIND_COLOR["No reason"]],
          ]} />
          <section className="panel">
            <h3>{t.whyStop}</h3>
            {sum.gaps.length === 0 ? <p className="ok-line">{t.noLongStop(minGap)}</p> : <p className="small-note">{t.whyHelp}</p>}
            <div className="stops">
              {sum.gaps.map((g, i) => (
                <div className="stop" key={`${g.start}-${g.minutes}`}>
                  <span className="num">{t.stopRow(clock(start, g.start), clock(start, g.start + g.minutes), fmt(g.minutes))}</span>
                  <select className="inp" value={reasons[i] || ""} onChange={(e) => {
                    const r = [...reasons]; while (r.length < sum.gaps.length) r.push(null);
                    r[i] = e.target.value || null; setReasons(r);
                  }}>
                    <option value="">{t.chooseReason}</option>
                    {REASONS.map((k) => <option key={k} value={k}>{t.reasons[k]}</option>)}
                  </select>
                  {g.reason && <span className="dot" style={{ background: KIND_COLOR[g.counts_as] }} title={t.kinds[g.counts_as]} />}
                </div>
              ))}
            </div>
            {waiting > 0 && <p className="warn-line">{t.waiting(waiting)}</p>}
            <button className="btn primary" disabled={!worker.trim()} onClick={save}>💾 {t.saveShift}</button>
            {!worker.trim() && <span className="small-note" style={{ marginInlineStart: 10 }}>{t.problem.need_worker}</span>}
          </section>
        </div>
      )}

      {saved?.length > 0 && (
        <section className="panel">
          <h3>{t.savedShifts}</h3>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead><tr>{[t.colDate, t.colWorker, t.colMachine, t.colShift, t.colRan, t.colUtil, t.colFair, t.colWasted, t.colData].map((h) => <th key={h}>{h}</th>)}</tr></thead>
              <tbody>
                {saved.map((w, i) => (
                  <tr key={i}><td className="num muted">{w.date}</td><td>{w.worker}</td><td>{w.machine}</td><td className="num">{fmt(w.shift_min)}</td>
                    <td className="num">{fmt(w.run_min)}</td><td className="num">{w.utilization}%</td><td className="num">{w.fair_utilization}%</td>
                    <td className="num">{fmt(w.wasted_min)}</td><td>{w.simulated ? <span className="tag">{t.simulated}</span> : t.measured}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
