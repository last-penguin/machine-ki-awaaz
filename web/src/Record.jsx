// Record Sounds: collect normal, abnormal and background clips of your own machine, for Train AI.
import { useEffect, useState } from "react";
import { useT } from "./i18n.js";
import { api, fileToB64 } from "./sound.js";
import { problemText, SoundInput } from "./Parts.jsx";

const KINDS = ["normal", "abnormal", "background"];

export default function Record() {
  const { t } = useT();
  const [name, setName] = useState(localStorage.getItem("mka-set") || "my_fan");
  const [kind, setKind] = useState("normal");
  const [view, setView] = useState(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);
  const [bulk, setBulk] = useState(null);                   // {done, n}

  const clean = (n) => n.trim().replace(/[^A-Za-z0-9_-]+/g, "_").replace(/^_+|_+$/g, "") || "my_fan";
  const set = clean(name);
  const load = () => api(`datasets?set=${encodeURIComponent(set)}`).then(setView).catch((e) => setMsg(["bad", problemText(e, t)]));
  useEffect(() => { localStorage.setItem("mka-set", set); const id = setTimeout(load, 250); return () => clearTimeout(id); }, [set]);   // eslint-disable-line react-hooks/exhaustive-deps

  const mine = view?.sets.find((s) => s.name === set) || { counts: { normal: 0, abnormal: 0, background: 0 }, last: {} };
  const add = async (sound) => {
    setBusy(true); setMsg(null);
    try {
      const r = await api("record", { set, kind, data: sound.data, name: sound.name });
      setView(r);
      const why = r.messages.filter((m) => !m.includes("✓")).join(" ");
      setMsg(r.ok ? ["good", t.clipSaved + (why ? " " + why : "")] : ["bad", t.clipNotSaved + " " + why]);
    } catch (e) { setMsg(["bad", problemText(e, t)]); }
    setBusy(false);
  };
  const addMany = async (e) => {
    const files = [...(e.target.files || [])];
    e.target.value = "";
    if (!files.length) return;
    setBusy(true); setMsg(null);
    let ok = 0;
    const bad = [];
    for (let i = 0; i < files.length; i++) {
      setBulk({ done: i, n: files.length });
      try {
        const r = await api("record", { set, kind, data: await fileToB64(files[i]), name: files[i].name });
        if (r.ok) ok++; else bad.push(`${files[i].name}: ${r.messages.at(-1)}`);
        if (i === files.length - 1) setView(r);
      } catch { bad.push(`${files[i].name}: ${t.problem.cannot_open}`); }
    }
    setBulk(null); setBusy(false);
    setMsg([ok ? "good" : "bad", [t.bulkDone(ok, files.length), ...bad.slice(0, 5)].join(" · ")]);
    load();
  };
  const delLast = async () => { try { setView(await api("record/delete", { set, kind })); } catch (e) { setMsg(["bad", problemText(e, t)]); } };

  const last = mine.last[kind];
  return (
    <div className="page">
      <div className="page-head">
        <div><h1>{t.recordTitle}</h1><p className="muted">{t.recordSub}</p></div>
      </div>
      <section className="panel big">
        <div className="form-row">
          <label className="picker"><span>{t.setName}</span>
            <input className="inp num" value={name} onChange={(e) => setName(e.target.value)} list="sets" />
            <datalist id="sets">{view?.sets.map((s) => <option key={s.name} value={s.name} />)}</datalist></label>
          <div className="picker"><span>{t.whatNow}</span>
            <div className="seg left" role="tablist" style={{ marginBottom: 0 }}>
              {KINDS.map((k) => (
                <button key={k} role="tab" aria-selected={kind === k} className={kind === k ? "on" : ""} disabled={busy}
                        onClick={() => { setKind(k); setMsg(null); }}>{t.kindName[k]} (<span className="num">{mine.counts[k]}</span>)</button>
              ))}
            </div>
          </div>
        </div>
        <div className="goals">
          {KINDS.map((k) => {
            const g = view?.goals[k] || 1, n = mine.counts[k];
            return (
              <div key={k} className="goal">
                <div className="lbl-sm" style={{ margin: 0 }}>{t.kindName[k]}: {t.ofGoal(n, g)} {n >= g && "✓"}</div>
                <div className="progress"><i style={{ width: `${Math.min(100, (100 * n) / g)}%` }} /></div>
              </div>
            );
          })}
        </div>
        <p className="warn-line" style={{ color: "var(--text)", background: "var(--accent-soft)", borderColor: "rgba(45,212,191,.3)" }}>{t.kindTip[kind]}</p>
        <SoundInput seconds={10} sources={["record", "upload"]} onSound={add} busy={busy} />
        {busy && <div className="busy"><span className="spin" />{bulk ? `${bulk.done + 1} / ${bulk.n}` : t.loading}</div>}
        {msg && <p className={msg[0] === "good" ? "ok-line" : "bad-txt"}>{msg[1]}</p>}
        {last && (
          <div className="last-clip">
            <span className="lbl-sm" style={{ margin: 0 }}>{t.lastClip}: <span className="num">{last}</span></span>
            <audio controls preload="none" src={`api/clip/${set}/${kind}/${last}`} />
            <button className="btn sm ghost" onClick={delLast} disabled={busy}>🗑 {t.deleteLast}</button>
          </div>
        )}
        <details className="fold">
          <summary>{t.bulk}</summary>
          <label className={"drop" + (busy ? " off" : "")} style={{ marginTop: 10 }}>
            <input type="file" multiple accept="audio/*,.wav,.m4a,.mp3,.aac,.caf,.3gp,.amr,.flac,.aiff" onChange={addMany} />
            <b>{t.chooseFile}</b><span>{t.fileTypes}</span>
          </label>
        </details>
      </section>
      {mine.counts.normal >= (view?.min_normal || 10) && (
        <div className="verdict good"><b>{t.readyTrain(mine.counts.normal)}</b><a className="btn primary" href={`#/train?set=${set}`}>{t.goTrain} →</a></div>
      )}
    </div>
  );
}
