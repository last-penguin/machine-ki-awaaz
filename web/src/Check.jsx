// Walk-around Check: hold a phone near a machine for 10 seconds, get Healthy / Warning / Fault.
import { useCallback, useEffect, useState } from "react";
import { machineName, useT } from "./i18n.js";
import { COLOR, Ring } from "./Floor.jsx";
import { DiffChart, Spectrogram } from "./Charts.jsx";
import { MachinePicker, Modal, SoundInput, StatusWord, WhatsApp } from "./Parts.jsx";
import { api, quiet, speak } from "./sound.js";

export const usePickedMachine = (routeCode, page) => {
  const [machines, setMachines] = useState(null);
  const [error, setError] = useState(null);
  const refresh = useCallback(() => {
    api("overview").then((o) => setMachines(o.machines)).catch((e) => setError(e.problem || "offline"));
  }, []);
  useEffect(refresh, [refresh]);
  const SEV = { Fault: 0, Warning: 1, Healthy: 2 };
  const fallback = machines && (localStorage.getItem("mka-code") && machines.some((m) => m.code === localStorage.getItem("mka-code"))
    ? localStorage.getItem("mka-code")
    : [...machines].sort((a, b) => SEV[a.status] - SEV[b.status] || a.health - b.health)[0].code);
  const code = machines && machines.some((m) => m.code === routeCode) ? routeCode : fallback;
  useEffect(() => { if (code) localStorage.setItem("mka-code", code); }, [code]);
  const pick = (c) => { location.hash = `#/${page}/${c}`; };
  return { machines, code, pick, error, refresh };
};

export function plainWords(r, freqs, t) {
  if (r.status === "Healthy") return t.plain.healthy;
  if (r.cause === "imbalance") return t.plain.imbalance;
  const i = r.diff.reduce((b, v, k) => (v > r.diff[b] ? k : b), 0);
  return r.diff[i] < 3 ? t.plain.pattern : t.plain.louder(freqs[i], r.diff[i]);
}

export function ResultHead({ r, extra }) {
  const { t } = useT();
  return (
    <div className="res-head">
      <Ring health={r.health} status={r.status} size={150} />
      <div>
        <div className="res-status" style={{ color: COLOR[r.status] }}>{t.status[r.status]}</div>
        <div className="muted num-ok">{t.level(r.index)}</div>
        {extra}
      </div>
    </div>
  );
}

export function ClipNotes({ clips }) {
  const { t } = useT();
  return (
    <div className="clip-notes">
      {clips.map((c, i) => (
        <div key={i} className="clip-note">
          <div className="cn-top">
            <b>{t.clipN(i + 1)}</b>
            {c.ok ? <span><StatusWord status={c.status} /> · <span className="num">{c.health}</span></span>
                  : <span className="bad-txt">{t.notJudged}</span>}
            <span className={"noise " + c.noise} title={t.noiseTitle}>
              {t.noise[c.noise]}
              {c.audible_share != null && <span className="meter"><i style={{ width: `${c.audible_share * 100}%` }} /></span>}
            </span>
          </div>
          {c.messages.length > 0 && <ul className="msgs ltr">{c.messages.map((m, k) => <li key={k}>{m}</li>)}</ul>}
        </div>
      ))}
    </div>
  );
}

function Phone({ code, name, onClose }) {
  const { t } = useT();
  const [p, setP] = useState(null);
  useEffect(() => { api("phone").then(setP).catch(() => {}); }, []);
  return (
    <Modal title={`${t.qr} · ${name}`} onClose={onClose}>
      <p className="muted">{t.qrText}</p>
      <img className="qr" src={`api/qr?code=${code}`} alt={`QR code for ${name}`} width="230" height="230" />
      {p && <p className="code-line ltr">{p.base}/#/check/{code}</p>}
      {p && <p className="small-note">{!p.wifi ? t.qrNoWifi : p.mic ? t.qrMic : t.qrNoMic}</p>}
      <a className="btn sm" href="api/qr/labels.pdf" target="_blank" rel="noreferrer">{t.printLabels}</a>
    </Modal>
  );
}

function HallNoise({ info, onSaved }) {
  const { t } = useT();
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);
  const save = async (item) => {
    setBusy(true); setMsg(null);
    try {
      const r = await api("background", { code: info.code, data: item.data, name: item.name });
      setMsg(t.bgSaved(r.seconds)); onSaved();
    } catch (e) { setMsg(t.problem[e.problem] || e.message); }
    setBusy(false);
  };
  return (
    <details className="fold">
      <summary>{t.hallNoise} <span className="muted">· {t.bgState[info.background || "none"]}</span></summary>
      <p className="muted">{t.bgExplain}</p>
      <SoundInput seconds={5} onSound={save} busy={busy} />
      {msg && <p className="ok-line">{msg}</p>}
    </details>
  );
}

export default function Check({ routeCode }) {
  const { t, lang } = useT();
  const { machines, code, pick, error, refresh } = usePickedMachine(routeCode, "check");
  const [info, setInfo] = useState(null);
  const [mode, setMode] = useState("quick");
  const [clips, setClips] = useState([]);
  const [answer, setAnswer] = useState(null);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState(null);
  const [saved, setSaved] = useState(null);
  const [qr, setQr] = useState(false);

  const load = useCallback(() => code && api(`machine?code=${code}`).then(setInfo).catch((e) => setProblem(e.problem || "offline")), [code]);
  useEffect(() => { setInfo(null); setClips([]); setAnswer(null); setSaved(null); setProblem(null); load(); return quiet; }, [code, load]);

  const analyse = async (items) => {
    setBusy(true); setProblem(null); setAnswer(null); setSaved(null);
    try {
      const a = await api("check", { code, clips: items.map(({ label, cleaned, ...k }) => k) });
      setAnswer(a);
      if (a.result) speak(...a.speech);
    } catch (e) { setProblem(e.problem || "offline"); }
    setBusy(false);
  };
  const add = (item) => {
    const next = mode === "quick" ? [item] : [...clips, item].slice(0, 3);
    setClips(next);
    if (mode === "quick" || next.length === 3) analyse(next);
    else setAnswer(null);
  };
  const save = async () => {
    try {
      const s = await api("check/save", { id: answer.id });
      setSaved(s); load(); refresh();
    } catch (e) { setProblem(e.problem || "offline"); }
  };

  if (error) return <div className="loading">{t.problem[error] || t.offline}</div>;
  if (!machines || !info) return <div className="loading">{t.loading}</div>;
  const name = machineName(info, lang), r = answer?.result;
  const msg = r && t.alertMsg({ name, hall: t.hall(info.hall), health: r.health }, r.status, t.cause[r.cause ?? "null"]);

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>{t.checkTitle}</h1>
          <p className="muted">{t.checkSub}</p>
        </div>
        <div className="head-tools">
          <MachinePicker machines={machines} code={code} onPick={pick} />
          <button className="btn sm" onClick={() => setQr(true)}>▦ {t.qr}</button>
        </div>
      </div>

      <div className="check-top">
        <section className="panel big">
          <div className="seg left mode">
            {["quick", "sure"].map((k) => (
              <button key={k} className={mode === k ? "on" : ""} disabled={busy}
                      onClick={() => { setMode(k); setClips([]); setAnswer(null); setSaved(null); }}>{t.mode[k]}</button>
            ))}
          </div>
          {mode === "sure" && <p className="small-note">{t.sureExplain}</p>}
          {mode === "sure" && (
            <div className="clip-slots">
              {[0, 1, 2].map((i) => (
                <div key={i} className={"slot" + (clips[i] ? " full" : i === clips.length ? " now" : "")}>
                  <b>{t.clipN(i + 1)}</b><span>{clips[i]?.label || "—"}</span>
                </div>
              ))}
            </div>
          )}
          <SoundInput demoClips={info.demo_clips} onSound={add} busy={busy || (mode === "sure" && clips.length === 3)} />
          {mode === "sure" && clips.length > 0 && clips.length < 3 && !busy && (
            <div className="btns"><button className="btn sm" onClick={() => analyse(clips)}>{t.checkNow} ({clips.length})</button>
              <button className="btn sm ghost" onClick={() => { setClips([]); setAnswer(null); }}>{t.again}</button></div>
          )}
          {mode === "sure" && clips.length === 3 && !busy && (
            <button className="btn sm ghost" onClick={() => { setClips([]); setAnswer(null); setSaved(null); }}>{t.again}</button>
          )}
          <HallNoise info={info} onSaved={load} />
        </section>

        <aside className="panel now-card">
          <div className="lbl-sm">{t.hall(info.hall)} · <span className="num">{info.code}</span></div>
          <h2 className="m-name">{name}</h2>
          <div className="big-ring">
            <Ring health={info.health} status={info.status} size={86} />
            <div>
              <StatusWord status={info.status} />
              {info.simulated && <div><span className="tag">{t.simulated}</span></div>}
              {info.alarm && info.alarm !== "ok" && <div className="muted small">{t.alarm[info.alarm]}</div>}
            </div>
          </div>
          <div className="lbl-sm">{t.savedChecks}</div>
          {info.history.length === 0 && <p className="small-note">{t.noChecks}</p>}
          <div className="hist">
            {info.history.map((h, i) => (
              <div key={i} className="hist-row">
                <div className="hr-top">
                  <span className="dot" style={{ background: COLOR[h.status] }} />
                  <span className="num">{h.time}</span><span className="num">{h.health}</span>
                  {h.simulated && <span className="tag">{t.simulated}</span>}
                </div>
                {h.clip && <audio controls preload="none" src={`api/evidence/${h.clip}`} />}
              </div>
            ))}
          </div>
        </aside>
      </div>

      {busy && <div className="panel busy"><span className="spin" />{t.analysing}</div>}
      {problem && <div className="panel bad-box">{t.problem[problem] || problem}</div>}

      {answer && (
        <section className="result">
          {!r && <div className="panel bad-box"><h3>{t.notJudged}</h3><ClipNotes clips={answer.clips} /></div>}
          {r && (
            <>
              <div className="panel res-card">
                <ResultHead r={r} />
                <div className="res-words">
                  {r.status !== "Healthy" && <><div className="lbl-sm">{t.likelyCause}</div><div className="cause">{t.cause[r.cause ?? "null"]}</div></>}
                  <p>{plainWords(r, answer.freqs, t)}</p>
                  <div className="tags">
                    {answer.simulated && <span className="tag">{t.tags.simClip}</span>}
                    {answer.clips?.some((c) => c.source === "real recording") && <span className="tag real">{t.tags.realClip}</span>}
                    {r.synthetic && <span className="tag">{t.tags.simAI}</span>}
                    {!r.own_baseline && <span className="tag grey">{t.tags.noOwn}</span>}
                    {r.clips > 1 && <span className="tag grey">{t.tags.clips(r.clips)}</span>}
                  </div>
                  {r.synthetic && !answer.simulated && <p className="warn-line">{t.realOnSynthetic}</p>}
                  <div className="btns">
                    <button className="btn sm" onClick={() => speak(...answer.speech)}>🔊 {t.readAloud}</button>
                    {saved ? <button className="btn sm" disabled>✓ {t.saved}</button>
                           : <button className="btn sm primary" onClick={save}>{t.save}</button>}
                    {saved && r.status !== "Healthy" && <a className="btn sm primary" href={`#/repair/${code}`}>{t.startRepair} →</a>}
                  </div>
                  {saved && <p className={saved.alarm === "alarm" ? "warn-line" : "ok-line"}>{t.alarmAfterSave[saved.alarm]}</p>}
                </div>
                <ClipNotes clips={answer.clips} />
              </div>
              <div className="grid g2 charts">
                <div className="panel"><h3>{t.changed}</h3><DiffChart diff={r.diff} freqs={answer.freqs} /></div>
                <div className="panel"><h3>{t.spectro}</h3><Spectrogram picture={answer.picture} freqs={answer.freqs} /></div>
              </div>
              <div className="grid g2 charts">
                <div className="panel"><h3>{t.whatsapp}</h3><WhatsApp to={t.group} text={msg} /></div>
                <div className="panel"><h3>{t.listen}</h3>
                  {saved?.saved?.clip ? <audio controls src={`api/evidence/${saved.saved.clip}`} />
                                      : <p className="small-note">{t.listenAfterSave}</p>}
                </div>
              </div>
            </>
          )}
        </section>
      )}
      {qr && <Phone code={code} name={name} onClose={() => setQr(false)} />}
    </div>
  );
}
