// End-of-shift Report: the whole shift in one WhatsApp message for the owner.
import { useEffect, useState } from "react";
import { useT } from "./i18n.js";
import { api, quiet, speak } from "./sound.js";
import { problemText, WhatsApp } from "./Parts.jsx";

export default function Report() {
  const { t } = useT();
  const [r, setR] = useState(null);
  const [err, setErr] = useState(null);
  const [copied, setCopied] = useState(false);
  useEffect(() => { api("report").then(setR).catch((e) => setErr(problemText(e, t))); return quiet; }, []);   // eslint-disable-line react-hooks/exhaustive-deps

  const copy = async () => {
    try { await navigator.clipboard.writeText(r.text); } catch {
      const a = document.createElement("textarea"); a.value = r.text; document.body.appendChild(a); a.select(); document.execCommand("copy"); a.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 4000);
  };

  if (err) return <div className="page"><p className="bad-txt">{err}</p></div>;
  if (!r) return <div className="page"><p className="muted">{t.loading}</p></div>;
  return (
    <div className="page">
      <div className="page-head">
        <div><h1>{t.reportTitle}</h1><p className="muted">{t.reportSub}</p></div>
      </div>
      <div className="grid g2 report">
        <section className="panel" dir="ltr">
          <WhatsApp to={t.owner} text={r.text.replaceAll("*", "")} />
        </section>
        <section className="panel">
          <div className="chips" style={{ marginBottom: 12 }}>
            <button className="btn" onClick={() => speak(...r.speech)}>🔊 {t.hearSummary}</button>
            <button className="btn primary" onClick={copy}>📋 {t.copyMsg}</button>
          </div>
          {copied && <p className="ok-line">{t.copied}</p>}
          <p className="small-note">{t.msgNote}</p>
          <h3 style={{ marginTop: 18 }}>{t.repairsSoFar}</h3>
          {r.repairs.length ? (
            <div className="tbl-wrap">
              <table className="tbl">
                <thead><tr>{[t.colTime, t.colMachine, t.colTech, t.colHealth, t.colProven].map((h) => <th key={h}>{h}</th>)}</tr></thead>
                <tbody>
                  {r.repairs.map((x, i) => (
                    <tr key={i}><td className="num muted">{x.time}</td><td>{x.machine}</td><td>{x.technician}</td>
                      <td className="num">{x.health_before ?? "–"} → {x.health_after}</td>
                      <td>{x.proven ? <span className="st Healthy">✓ {t.yes}</span> : <span className="muted">{t.no}</span>}
                        {x.simulated && <span className="tag" style={{ marginInlineStart: 6 }}>{t.simulated}</span>}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : <p className="muted small">{t.noRepairs}</p>}
        </section>
      </div>
    </div>
  );
}
