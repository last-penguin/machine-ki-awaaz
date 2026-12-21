// Voice Repair Assistant: safety gate -> spoken steps -> power-on gate -> proof by sound.
import { useCallback, useEffect, useRef, useState } from "react";
import { machineName, rupees, useT } from "./i18n.js";
import { COLOR, Ring } from "./Floor.jsx";
import { CompareChart } from "./Charts.jsx";
import { ClipNotes, usePickedMachine } from "./Check.jsx";
import { MachinePicker, Modal, SoundInput, StatusWord, WhatsApp } from "./Parts.jsx";
import { api, quiet, Recorder, speak } from "./sound.js";

const STAGES = ["safety", "steps", "power_on", "verify"];
const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

function Big({ s, head, tone, lang }) {
  return (
    <div className={"big-say " + (tone || "")}>
      {head && <div className="bs-head">{head}</div>}
      <div className="bs-main">{lang === "ur" ? s[2] : s[1]}</div>
      {lang === "en" && <div className="bs-sub" lang="ur-Latn">{s[0]}</div>}
    </div>
  );
}

function StageBar({ stage }) {
  const { t } = useT();
  const now = STAGES.indexOf(stage);
  return (
    <ol className="stagebar">
      {t.stages.map((n, i) => <li key={i} className={i < now ? "done" : i === now ? "now" : ""}>{i < now ? "✓ " : ""}{n}</li>)}
    </ol>
  );
}

function Voice({ onCommand }) {
  const { t } = useT();
  const [state, setState] = useState(null);
  const [heard, setHeard] = useState(null);
  const go = async () => {
    setHeard(null); setState("listen");
    try {
      const rec = await new Recorder().start(3);
      setState("work");
      const r = await api("voice", { data: rec.data });
      setHeard(r.noisy ? t.voiceNoisy : t.voiceHeard(r.text, !!r.command));
      if (r.command) onCommand(r.command);
    } catch (e) { setHeard(t.problem[e.problem] || t[e.problem] || t.micDenied); }
    setState(null);
  };
  return (
    <div className="voice">
      <button className="btn sm" onClick={go} disabled={!!state}>🎤 {state === "listen" ? t.voiceListening : state === "work" ? t.voiceWorking : t.voice}</button>
      <span className="small-note">{heard || t.voiceHint}</span>
    </div>
  );
}

function StartCard({ v, onStart, done }) {
  const { t, lang } = useT();
  const [tech, setTech] = useState(localStorage.getItem("mka-tech") || "");
  const [cause, setCause] = useState(v.before?.cause || v.cause || "general");
  const b = v.before;
  return (
    <div className="grid g2">
      <section className="panel">
        <h3>1 · {t.beforeRec}</h3>
        {b ? (
          <div>
            <div className="big-ring">
              <Ring health={b.health} status={b.status} size={70} />
              <div><StatusWord status={b.status} /><div className="muted num">{b.time}</div>
                {b.simulated && <span className="tag">{t.simulated}</span>}</div>
            </div>
            {b.clip && <audio controls preload="none" src={`api/evidence/${b.clip}`} />}
          </div>
        ) : (
          <div>
            <p className="warn-line">{v.status === "Healthy" && !done ? t.healthyNo(machineName(v, lang)) + " " : ""}{t.noBefore}</p>
            <a className="btn sm" href={`#/check/${v.code}`}>{t.recordFirst} →</a>
          </div>
        )}
      </section>
      <section className="panel">
        <h3>2 · {t.tech}</h3>
        <input className="inp" value={tech} onChange={(e) => setTech(e.target.value)} placeholder="Aslam" maxLength={40} />
        <label className="lbl-sm" htmlFor="guide">{t.guide}</label>
        <select id="guide" className="inp" value={cause} onChange={(e) => setCause(e.target.value)}>
          {Object.keys(v.guides).map((k) => <option key={k} value={k}>{t.guideName[k]}</option>)}
        </select>
        <p className="small-note">{t.fromSound}</p>
        <p><b>{t.bring}:</b> {v.guides[cause].parts.join(" · ")}</p>
        <button className="btn primary" disabled={!tech.trim()}
                onClick={() => { localStorage.setItem("mka-tech", tech.trim()); onStart(tech.trim(), cause); }}>▶ {t.start}</button>
      </section>
    </div>
  );
}

function Verify({ v, act, onSaved }) {
  const { t } = useT();
  const [a, setA] = useState(null);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState(null);
  const g = v.guides[v.active.cause];
  const [parts, setParts] = useState([]);
  const [extra, setExtra] = useState("");
  const [note, setNote] = useState("");
  const listen = async (item) => {
    setBusy(true); setProblem(null); setA(null);
    try {
      const r = await api("repair/verify", { code: v.code, clips: [{ ...item, label: undefined }] });
      setA(r);
      if (r.result) speak(...r.speech);
    } catch (e) { setProblem(e.problem || "offline"); }
    setBusy(false);
  };
  const save = async () => {
    try { onSaved(await api("repair/save", { code: v.code, id: a.id, parts, note })); }
    catch (e) { setProblem(e.problem || "offline"); }
  };
  const r = a?.result;
  const times = v.active.times;
  return (
    <div>
      <section className="panel">
        <h3>{t.verifyTitle}</h3>
        <p className="muted">{t.verifyHint}</p>
        <SoundInput demoClips={v.demo_clips} highlight="after_repair" onSound={listen} busy={busy} />
      </section>
      {busy && <div className="panel busy"><span className="spin" />{t.analysing}</div>}
      {problem && <div className="panel bad-box">{t.problem[problem] || problem}</div>}
      {a && !r && <div className="panel bad-box"><h3>{t.notJudged}</h3><ClipNotes clips={a.clips} /></div>}
      {r && (
        <>
          <div className={"verdict " + (a.verified ? "good" : a.reason === "still_abnormal" ? "bad" : "info")}>
            <b>{a.verified ? "✓ " + t.ok : a.reason === "still_abnormal" ? "✕ " + t.bad : t.notProven}</b>
            {a.verified && <span>{t.okSub}</span>}
            {a.reason === "still_abnormal" && <span>{t.cause[r.cause ?? "null"]}</span>}
            <button className="btn sm" onClick={() => speak(...a.speech)}>🔊 {t.readAloud}</button>
          </div>
          {a.simulated && <p className="small-note"><span className="tag">{t.simulated}</span> {t.demoNote}</p>}
          <div className="ba">
            {a.before && <div className="panel score"><div className="lbl-sm">{t.beforeLbl}</div><div className="sv num">{a.before.health}<small>/100</small></div><StatusWord status={a.before.status} /></div>}
            <div className="panel score"><div className="lbl-sm">{t.afterLbl}</div><div className="sv num" style={{ color: COLOR[r.status] }}>{r.health}<small>/100</small></div><StatusWord status={r.status} /></div>
            <div className="panel grow"><h3>{t.compare}</h3><CompareChart before={a.before_diff} after={r.diff} freqs={a.freqs} />
              <p className="small-note">{t.compareNote}</p></div>
          </div>
          <section className="panel">
            <h3>{t.record}</h3>
            <div className="lbl-sm">{t.parts}</div>
            <div className="chips">
              {[...new Set([...g.parts, ...parts])].map((p) => (
                <button key={p} className={"chip" + (parts.includes(p) ? " on" : "")}
                        onClick={() => setParts(parts.includes(p) ? parts.filter((x) => x !== p) : [...parts, p])}>{p}</button>
              ))}
            </div>
            <input className="inp" value={extra} placeholder={t.addPart} maxLength={40} onChange={(e) => setExtra(e.target.value)}
                   onKeyDown={(e) => { if (e.key === "Enter" && extra.trim()) { setParts([...parts, extra.trim()]); setExtra(""); } }} />
            <input className="inp" value={note} placeholder={t.note} maxLength={300} onChange={(e) => setNote(e.target.value)} />
            {times.length > 0 && (
              <p className="small-note num-ok">{t.times}: {times.map((s, i) => `${i + 1}: ${clock(s)}`).join(" · ")} · {t.total} {v.active.total_minutes} {t.min}</p>
            )}
            <div className="btns">
              <button className="btn primary" onClick={save}>{t.saveRepair}</button>
              {a.reason === "still_abnormal" && <button className="btn" onClick={() => act("work_again")}>↺ {t.repairAgain}</button>}
            </div>
          </section>
        </>
      )}
    </div>
  );
}

export default function Repair({ routeCode }) {
  const { t, lang } = useT();
  const { machines, code, pick, error, refresh } = usePickedMachine(routeCode, "repair");
  const [v, setV] = useState(null);
  const [fetched, setFetched] = useState(0);
  const [now, setNow] = useState(Date.now());
  const [problem, setProblem] = useState(null);
  const [gate, setGate] = useState({});
  const [help, setHelp] = useState(false);
  const [askCancel, setAskCancel] = useState(false);
  const [done, setDone] = useState(null);
  const [auto, setAuto] = useState(localStorage.getItem("mka-autoread") !== "off");

  const show = (x) => { setV(x); setFetched(Date.now()); };
  const load = useCallback(() => code && api(`repair?code=${code}`).then(show).catch((e) => setProblem(e.problem || "offline")), [code]);
  useEffect(() => { setV(null); setGate({}); setDone(null); setHelp(false); load(); return quiet; }, [code, load]);
  const act = async (action, extra = {}) => {
    setProblem(null);
    try { show(await api("repair", { code, action, ...extra })); } catch (e) { setProblem(e.problem || "offline"); }
    if (action === "work_again") setGate({});
  };

  const r = v?.active;
  const g = r && v.guides[r.cause];
  const running = r?.stage === "steps" && !r.paused;
  useEffect(() => {                                       // the step clock
    if (!running) return;
    const id = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(id);
  }, [running]);
  const sentence = !r ? null : r.stage === "safety" ? v.safety : r.stage === "steps" ? g.steps[r.step] : r.stage === "power_on" ? v.power_on : null;
  const say = () => sentence && speak(sentence[0], sentence[2], sentence[3]);
  const spoken = useRef("");
  useEffect(() => {                                       // read each new step aloud once
    const key = r ? `${code}-${r.stage}-${r.step}-${r.rounds}` : "";
    if (auto && sentence && key !== spoken.current && !(r.stage === "steps" && r.paused)) { spoken.current = key; say(); }
  });

  const command = (c) => {
    if (c === "safe" && r?.stage === "safety") setGate((x) => ({ ...x, power: true }));
    else if (c === "next" && running) act("next");
    else if (c === "pause" && running) act("pause");
    else if (c === "repeat") say();
    else if (c === "help") openHelp();
  };
  const openHelp = () => { act("help"); setHelp(true); };

  if (error) return <div className="loading">{t.problem[error] || t.offline}</div>;
  if (!machines || !v) return <div className="loading">{problem ? t.problem[problem] : t.loading}</div>;
  const name = machineName(v, lang);
  const stepSecs = r ? r.step_seconds + (running ? (now - fetched) / 1000 : 0) : 0;
  const where = !r ? "" : r.stage === "safety" ? t.whereNotStarted : r.stage === "power_on" ? t.whereDone
    : r.stage === "verify" ? t.whereVerify : `${t.stepOf(r.step + 1, g.steps.length)}: ${lang === "ur" ? g.steps[r.step][2] : g.steps[r.step][1]}`;

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>{t.repairTitle}</h1>
          <p className="muted">{t.repairSub}</p>
        </div>
        <div className="head-tools">
          <MachinePicker machines={machines} code={code} onPick={pick} />
          <label className="switch"><input type="checkbox" checked={auto}
                 onChange={(e) => { setAuto(e.target.checked); localStorage.setItem("mka-autoread", e.target.checked ? "on" : "off"); if (!e.target.checked) quiet(); }} />
            <span>{t.autoRead}</span></label>
        </div>
      </div>
      {problem && <div className="panel bad-box">{t.problem[problem] || problem}</div>}
      {done && <div className={"verdict " + (done.verified ? "good" : "info")}><b>{done.verified ? t.savedOk(done.proven, rupees(done.rupees)) : t.savedNot}</b>{done.simulated && <span className="tag">{t.simulated}</span>}</div>}

      {!r && <StartCard v={v} done={done} onStart={(technician, cause) => act("start", { technician, cause })} />}

      {r && (
        <>
          <div className="rep-head">
            <span className="dot" style={{ background: COLOR[v.status] }} />
            <b>{name}</b><span className="pill">{t.guideName[r.cause]}</span><span className="pill">{r.technician}</span>
            {r.rounds > 1 && <span className="pill">× {r.rounds}</span>}
          </div>
          <StageBar stage={r.stage} />

          {r.stage === "safety" && (
            <section className="panel stage-card">
              <Big s={v.safety} head={t.safetyHead} tone="warn" lang={lang} />
              <label className="check"><input type="checkbox" checked={!!gate.power} onChange={(e) => setGate({ ...gate, power: e.target.checked })} />{t.powerOff}</label>
              <label className="check"><input type="checkbox" checked={!!gate.tag} onChange={(e) => setGate({ ...gate, tag: e.target.checked })} />{t.tagged}</label>
              <div className="btns">
                <button className="btn primary" disabled={!(gate.power && gate.tag)} onClick={() => act("begin", { power: gate.power, tag: gate.tag })}>🔓 {t.unlock}</button>
                <button className="btn" onClick={say}>🔊 {t.repeat}</button>
              </div>
              {!(gate.power && gate.tag) && <p className="small-note">{t.unlockHint}</p>}
            </section>
          )}

          {r.stage === "steps" && (
            <section className="panel stage-card">
              <div className="progress"><i style={{ width: `${(r.step / g.steps.length) * 100}%` }} /></div>
              <Big s={g.steps[r.step]} head={r.paused ? t.paused : t.stepOf(r.step + 1, g.steps.length)} tone={r.paused ? "grey" : ""} lang={lang} />
              <div className="timer">{t.timeOnStep}: <b className="num">{clock(stepSecs)}</b></div>
              <div className="ctl">
                <button className="btn primary xl" disabled={r.paused} onClick={() => act("next")}>{t.next} →</button>
                <button className="btn xl" onClick={say}>↻ {t.repeat}</button>
                <button className="btn xl" onClick={() => act("pause")}>{r.paused ? "▶ " + t.resume : "❚❚ " + t.pause}</button>
                <button className="btn xl" onClick={openHelp}>🆘 {t.help}</button>
              </div>
              {r.step > 0 && <button className="link-btn" onClick={() => act("back")}>← {t.back}</button>}
            </section>
          )}

          {r.stage === "power_on" && (
            <section className="panel stage-card">
              <Big s={v.power_on} head={t.powerHead} tone="warn" lang={lang} />
              <label className="check"><input type="checkbox" checked={!!gate.clear} onChange={(e) => setGate({ ...gate, clear: e.target.checked })} />{t.clearOk}</label>
              <button className="btn primary" disabled={!gate.clear} onClick={() => act("power_on", { clear: true })}>{t.powerBtn}</button>
            </section>
          )}

          {r.stage === "verify" && <Verify v={v} act={act} onSaved={(d) => { setDone(d); load(); refresh(); }} />}

          {r.stage !== "verify" && v.voice && <Voice onCommand={command} />}
          <p className="small-note">{t.disclaimer}</p>
          {!askCancel ? <button className="link-btn" onClick={() => setAskCancel(true)}>{t.cancel}</button> : (
            <div className="confirm">{t.cancelSure}
              <button className="btn sm" onClick={() => { act("cancel"); setAskCancel(false); quiet(); }}>{t.yesCancel}</button>
              <button className="btn sm ghost" onClick={() => setAskCancel(false)}>{t.no}</button></div>
          )}
        </>
      )}

      {v.history.length > 0 && (
        <section className="panel">
          <h3>{t.history}</h3>
          <table className="tbl">
            <tbody>
              {v.history.map((h, i) => (
                <tr key={i}>
                  <td className="num">{h.time}</td><td>{h.technician}</td>
                  <td className="num">{h.health_before ?? "—"} → {h.health_after}</td>
                  <td>{h.verified ? <span className="st Healthy">{t.proven}</span> : <span className="muted">{t.notProvenShort}</span>}</td>
                  <td>{h.simulated && <span className="tag">{t.simulated}</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {help && r && (
        <Modal title={t.helpTitle} onClose={() => setHelp(false)}>
          <WhatsApp to={t.helpTo(v.engineer)}
                    text={t.helpMsg({ ...v, name, hall: t.hall(v.hall), guideName: t.guideName[r.cause], technician: r.technician },
                                    where, (r.times.reduce((a, b) => a + b, 0) + stepSecs) / 60)} />
        </Modal>
      )}
    </div>
  );
}
