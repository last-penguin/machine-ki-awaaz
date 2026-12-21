// Train AI: teach a machine's normal sound, and show honest test results (AUC, ROC curve, score spread).
import { useEffect, useRef, useState } from "react";
import { machineName, useT } from "./i18n.js";
import { api } from "./sound.js";
import { usePickedMachine } from "./Check.jsx";
import { Kpis, MachinePicker, Modal, problemText } from "./Parts.jsx";

const N_COLOR = "#5b8def", A_COLOR = "#e8a33d";

function Roc({ m }) {
  const { t } = useT();
  const [tip, setTip] = useState(null);
  const W = 420, H = 300, L = 46, B = 40, R = 12, T = 10;
  const x = (v) => L + v * (W - L - R), y = (v) => H - B - v * (H - B - T);
  const pts = m.roc_fpr.map((f, i) => [f, m.roc_tpr[i]]);
  let d = "";
  pts.forEach(([f, tp], i) => { d += i === 0 ? `M${x(f)},${y(tp)}` : `H${x(f)}V${y(tp)}`; });
  return (
    <div className="chart">
      <div className="plot" onMouseLeave={() => setTip(null)}>
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={t.roc}>
          {[0, 0.25, 0.5, 0.75, 1].map((v) => (
            <g key={v}>
              <line x1={L} x2={W - R} y1={y(v)} y2={y(v)} stroke="#233238" />
              <text className="ax" x={L - 8} y={y(v) + 4} textAnchor="end">{v * 100}</text>
              <text className="ax" x={x(v)} y={H - B + 16} textAnchor="middle">{v * 100}</text>
            </g>
          ))}
          <line x1={x(0)} y1={y(0)} x2={x(1)} y2={y(1)} stroke="#93a7aa" strokeDasharray="4 4" />
          <text className="ax" x={x(0.62)} y={y(0.52)}>{t.guessing}</text>
          <path d={d} fill="none" stroke="#2dd4bf" strokeWidth="2.5" />
          {pts.map(([f, tp], i) => (
            <circle key={i} cx={x(f)} cy={y(tp)} r={9} fill="transparent"
                    onMouseEnter={() => setTip({ left: (x(f) / W) * 100, f, tp })} />
          ))}
          {pts.map(([f, tp], i) => <circle key={"d" + i} cx={x(f)} cy={y(tp)} r={3.5} fill="#2dd4bf" pointerEvents="none" />)}
          <text className="ax" x={(L + W - R) / 2} y={H - 6} textAnchor="middle">{t.rocX}</text>
          <text className="ax" transform={`translate(12 ${(H - B) / 2}) rotate(-90)`} textAnchor="middle">{t.rocY}</text>
        </svg>
        {tip && <div className="ctip" style={{ left: `${tip.left}%`, top: 0 }}>{t.rocX}: <b>{Math.round(tip.f * 100)}</b> · {t.rocY}: <b>{Math.round(tip.tp * 100)}</b></div>}
      </div>
    </div>
  );
}

function Spread({ m }) {
  const { t } = useT();
  const [tip, setTip] = useState(null);
  const all = [...m.normal_index, ...(m.abnormal_index || [])];
  const top = Math.min(Math.max(...all, 2.6), 8), lo = Math.min(Math.min(...m.normal_index), -0.5), n = 22;
  const edges = Array.from({ length: n + 1 }, (_, i) => lo + ((top - lo) * i) / n);
  const count = (v) => { const h = Array(n).fill(0); v.forEach((s) => { h[Math.min(n - 1, Math.max(0, Math.floor(((Math.min(s, top) - lo) / (top - lo)) * n)))]++; }); return h; };
  const hn = count(m.normal_index), ha = count(m.abnormal_index || []);
  const max = Math.max(...hn, ...ha, 1);
  const W = 420, H = 300, L = 36, B = 40, R = 10, T = 22;
  const x = (v) => L + ((v - lo) / (top - lo)) * (W - L - R), y = (c) => H - B - (c / max) * (H - B - T);
  const bw = (W - L - R) / n;
  return (
    <div className="chart">
      <div className="legend"><span><i style={{ background: N_COLOR }} />{t.histN}</span><span><i style={{ background: A_COLOR }} />{t.histA}</span></div>
      <div className="plot" onMouseLeave={() => setTip(null)}>
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={t.hist}>
          {[0, 0.5, 1].map((f) => <g key={f}><line x1={L} x2={W - R} y1={y(max * f)} y2={y(max * f)} stroke="#233238" />
            <text className="ax" x={L - 6} y={y(max * f) + 4} textAnchor="end">{Math.round(max * f)}</text></g>)}
          {[[hn, N_COLOR, 0], [ha, A_COLOR, 1]].map(([h, c, k]) => h.map((v, i) => v > 0 && (
            <rect key={`${k}-${i}`} x={x(edges[i]) + 1 + (k * bw) / 2} y={y(v)} width={Math.max(1, bw / 2 - 2)} height={H - B - y(v)} rx={2} fill={c}
                  onMouseEnter={() => setTip({ left: (x(edges[i]) / W) * 100, k, v, a: edges[i], b: edges[i + 1] })} />
          )))}
          {[[1, t.warnLine, "end", -4], [2, t.faultLine, "start", 4]].map(([v, l, a, dx]) => v <= top && (
            <g key={v}><line x1={x(v)} x2={x(v)} y1={T - 8} y2={H - B} stroke="#e9f1f0" strokeDasharray="4 3" />
              <text className="ax" x={x(v) + dx} y={T} textAnchor={a}>{l}</text></g>
          ))}
          {edges.filter((_, i) => i % 4 === 0).map((e) => <text key={e} className="ax" x={x(e)} y={H - B + 16} textAnchor="middle">{e.toFixed(1)}</text>)}
          <text className="ax" x={(L + W - R) / 2} y={H - 6} textAnchor="middle">{t.histX}</text>
        </svg>
        {tip && <div className="ctip" style={{ left: `${tip.left}%`, top: 0 }}><b>{tip.k ? t.histA : t.histN}</b>: {tip.v} {t.clips} <span className="h">({tip.a.toFixed(1)}–{tip.b.toFixed(1)})</span></div>}
      </div>
    </div>
  );
}

function Results({ m, onRemove }) {
  const { t } = useT();
  const items = [];
  if (m.auc !== undefined) {
    items.push([t.kAuc, m.auc.toFixed(3), t.kAucSub], [t.kCaught, t.of(m.detected, m.test_abnormal), t.range(...m.detected_range)]);
  }
  items.push([t.kFalse, t.of(m.false_alarms, m.test_normal), t.range(...m.false_alarm_range)]);
  if (m.hint_total) items.push([t.kHint, t.of(m.hint_correct, m.hint_total), t.kHintSub]);
  return (
    <div className="result">
      {m.synthetic && <p className="warn-line"><b>{t.simWarn}</b></p>}
      <Kpis items={items} />
      <p className="small-note">{t.threeSets(m)}</p>
      {m.auc === undefined ? <p className="warn-line">{t.noAbnormal}</p> : (
        <>
          {(m.test_normal < 10 || m.test_abnormal < 10) && <p className="warn-line">⚠️ {t.smallTest}</p>}
          <div className="grid g2">
            <section className="panel"><h3>{t.roc}</h3><Roc m={m} /></section>
            <section className="panel"><h3>{t.hist}</h3><Spread m={m} /></section>
          </div>
        </>
      )}
      {!m.synthetic && <button className="link-btn" onClick={onRemove}>{t.removeModel}</button>}
    </div>
  );
}

export default function Train({ routeCode }) {
  const { t, lang } = useT();
  const { machines, code, pick, error } = usePickedMachine(routeCode, "train");
  const [view, setView] = useState(null);
  const [real, setReal] = useState(null);
  const [set, setSet] = useState(() => new URLSearchParams(location.hash.split("?")[1] || "").get("set") || "");
  const [folder, setFolder] = useState("");
  const [shown, setShown] = useState(null);
  const [job, setJob] = useState(null);
  const [msg, setMsg] = useState(null);
  const [ask, setAsk] = useState(null);
  const timer = useRef(null);

  const load = () => api("train").then((v) => {
    setView(v);
    setSet((s) => s || v.sets[0]?.name || "__folder");
    setShown((s) => (s && v.results[s] ? s : v.order.includes("demo_loom") && v.results[v.order[0]].synthetic ? "demo_loom" : v.order[0]));
    if (v.job.running) follow();
  }).catch((e) => setMsg(["bad", problemText(e, t)]));
  useEffect(() => { load(); api("results").then(setReal).catch(() => {}); return () => clearInterval(timer.current); }, []);   // eslint-disable-line react-hooks/exhaustive-deps

  const follow = () => {
    clearInterval(timer.current);
    timer.current = setInterval(async () => {
      const { job } = await api("train/status").catch(() => ({ job: null }));
      if (!job) return;
      setJob(job);
      if (!job.running) {
        clearInterval(timer.current);
        if (job.error) setMsg(["bad", `${t.trainFail} ${job.error}`]);
        else if (job.done) {
          const m = machines?.find((x) => x.code === job.code);
          setMsg(["good", t.trainedOk(job.name, m ? machineName(m, lang) : job.code)]);
          setShown(job.name);
        }
        load();
      }
    }, 700);
  };
  const start = async () => {
    setMsg(null);
    try {
      const r = await api("train", set === "__folder" ? { code, folder } : { code, set });
      setJob(r.job); follow();
    } catch (e) { setMsg(["bad", problemText(e, t)]); }
  };
  const remove = async () => {
    try { const v = await api("train/remove", { name: ask }); setView(v); setShown(v.order[0]); } catch (e) { setMsg(["bad", problemText(e, t)]); }
    setAsk(null);
  };

  if (error) return <div className="page"><p className="bad-txt">{t.problem[error] || t.offline}</p></div>;
  if (!machines || !view) return <div className="page"><p className="muted">{t.loading}</p></div>;
  const chosen = view.sets.find((s) => s.name === set);
  const running = job?.running;
  const enough = set === "__folder" ? folder.trim().length > 1 : (chosen?.counts.normal || 0) >= view.min_normal;

  return (
    <div className="page">
      <div className="page-head">
        <div><h1>{t.trainTitle}</h1><p className="muted">{t.trainSub}</p></div>
      </div>
      <section className="panel big">
        <div className="form-row">
          <MachinePicker machines={machines} code={code} onPick={pick} />
          <label className="picker"><span>{t.whichClips}</span>
            <select value={set} onChange={(e) => setSet(e.target.value)} disabled={running}>
              {view.sets.map((s) => <option key={s.name} value={s.name}>{s.name}</option>)}
              <option value="__folder">{t.otherFolder}</option>
            </select></label>
        </div>
        {set === "__folder" ? (
          <>
            <input className="inp num" value={folder} placeholder={t.folderPh} onChange={(e) => setFolder(e.target.value)} />
            <p className="small-note">{t.folderHelp}</p>
          </>
        ) : chosen && (
          <p className="small-note">{t.foundClips(chosen.counts.normal, chosen.counts.abnormal, chosen.counts.background)}
            {chosen.counts.normal < view.min_normal && <span className="bad-txt"> {t.problem.need_normal}</span>}</p>
        )}
        {!view.sets.length && set !== "__folder" && <p className="small-note"><a href="#/record">{t.nav.record} →</a></p>}
        <button className="btn primary" onClick={start} disabled={running || !enough}>🧠 {running ? t.training : t.trainBtn}</button>
        {running && (
          <div style={{ marginTop: 12 }}>
            <div className="progress"><i style={{ width: `${Math.round((job.progress || 0) * 100)}%` }} /></div>
            <p className="small-note">{job.text}</p>
          </div>
        )}
        {msg && <p className={msg[0] === "good" ? "ok-line" : "bad-txt"}>{msg[1]}</p>}
      </section>

      <div className="page-head" style={{ marginTop: 8 }}>
        <h2 style={{ margin: 0 }}>{t.results}</h2>
        <label className="picker">
          <select value={shown || ""} onChange={(e) => setShown(e.target.value)}>
            {view.order.map((n) => <option key={n} value={n}>{n} · {view.results[n].synthetic ? t.simBadge : t.realBadge}</option>)}
          </select>
        </label>
      </div>
      {shown && view.results[shown] && <Results m={view.results[shown]} onRemove={() => setAsk(shown)} />}

      <section className="panel real-card">
        <h3>📏 {t.realTitle}</h3>
        <p>{real?.measured ? t.realText(real) : t.realNot}</p>
      </section>
      <details className="fold panel">
        <summary>{t.howTitle}</summary>
        <ol>{t.trainHow.map((h) => <li key={h}>{h}</li>)}</ol>
      </details>
      {ask && (
        <Modal title={t.removeModel} onClose={() => setAsk(null)}>
          <p>{t.removeSure}</p>
          <div className="chips"><button className="btn primary" onClick={remove}>{t.yesRemove}</button><button className="btn" onClick={() => setAsk(null)}>{t.cancelBtn}</button></div>
        </Modal>
      )}
    </div>
  );
}
