// Settings: factory details, QR labels, demo reset.
import { useEffect, useState } from "react";
import { rupees, useT } from "./i18n.js";
import { api } from "./sound.js";
import { Modal, problemText } from "./Parts.jsx";

export default function Settings() {
  const { t } = useT();
  const [v, setV] = useState(null);
  const [form, setForm] = useState(null);
  const [machines, setMachines] = useState([]);
  const [msg, setMsg] = useState(null);
  const [ask, setAsk] = useState(false);
  useEffect(() => {
    api("settings").then((x) => { setV(x); setForm(x.settings); }).catch((e) => setMsg(["bad", problemText(e, t)]));
    api("overview").then((o) => setMachines(o.machines)).catch(() => {});
  }, []);   // eslint-disable-line react-hooks/exhaustive-deps

  const save = async (e) => {
    e.preventDefault();
    try { const x = await api("settings", form); setV(x); setForm(x.settings); setMsg(["good", `${t.savedOkS} ${rupees(x.settings.breakdown_cost)}`]); }
    catch (err) { setMsg(["bad", problemText(err, t)]); }
  };
  const reset = async () => {
    try { const x = await api("reset", { confirm: true }); setV(x); setMsg(["good", t.resetDone]); } catch (err) { setMsg(["bad", problemText(err, t)]); }
    setAsk(false);
  };

  if (!v || !form) return <div className="page">{msg ? <p className="bad-txt">{msg[1]}</p> : <p className="muted">{t.loading}</p>}</div>;
  const field = (k, label, type = "text", help) => (
    <label className="picker"><span>{label}</span>
      <input className="inp" type={type} value={form[k] ?? ""} onChange={(e) => setForm({ ...form, [k]: type === "number" ? Number(e.target.value) : e.target.value })} />
      {help && <small className="muted">{help}</small>}</label>
  );
  return (
    <div className="page">
      <div className="page-head"><div><h1>{t.settingsTitle}</h1><p className="muted">{t.settingsSub}</p></div></div>
      {msg && <p className={msg[0] === "good" ? "ok-line" : "bad-txt"}>{msg[1]}</p>}
      <form className="panel big" onSubmit={save}>
        <div className="form-row">
          {field("factory", t.factory)}
          {field("breakdown_cost", t.cost, "number", t.costHelp)}
          {field("engineer", t.engineer)}
        </div>
        <button className="btn primary" type="submit">💾 {t.saveBtn}</button>
      </form>

      <section className="panel">
        <h3>{t.qrTitle}</h3>
        <p className="muted">{t.qrPageText}</p>
        <div className="lbl-sm">{t.qrAddr}</div>
        <div className="code-line">{v.address.base}</div>
        <p className="small-note">{t.qrWifi}</p>
        <a className="btn primary" href="api/qr/labels.pdf" download="machine_qr_labels.pdf">🖨 {t.qrDownload}</a>
        <div className="qr-grid">
          {machines.map((m) => (
            <figure key={m.code}><img src={`api/qr?code=${m.code}`} alt={`QR ${m.name}`} loading="lazy" /><figcaption>{m.name} · <span className="num">{m.code}</span></figcaption></figure>
          ))}
        </div>
      </section>

      <section className="panel">
        <h3>{t.resetTitle}</h3>
        <p className="muted">{t.resetText}</p>
        <button className="btn" onClick={() => setAsk(true)}>↺ {t.resetBtn}</button>
      </section>
      {ask && (
        <Modal title={t.resetTitle} onClose={() => setAsk(false)}>
          <p>{t.resetSure(v.counts)}</p>
          <div className="chips"><button className="btn primary" onClick={reset}>{t.yesReset}</button><button className="btn" onClick={() => setAsk(false)}>{t.cancelBtn}</button></div>
        </Modal>
      )}
    </div>
  );
}
