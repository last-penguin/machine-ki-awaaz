import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import { machineName, rupees, useT } from "./i18n.js";

const Floor3D = lazy(() => import("./Floor3D.jsx"));
export const COLOR = { Healthy: "#22c55e", Warning: "#f5b301", Fault: "#ef4444" };
const SEVERITY = { Fault: 0, Warning: 1, Healthy: 2 };

const hasWebGL = () => {
  try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); }
  catch { return false; }
};

export function Ring({ health, status, size = 56 }) {
  const r = size / 2 - 5, c = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} className="ring-s" role="img" aria-label={`${health}/100`}>
      <circle cx={size / 2} cy={size / 2} r={r} stroke="var(--line)" strokeWidth="6" fill="none" />
      <circle cx={size / 2} cy={size / 2} r={r} stroke={COLOR[status]} strokeWidth="6" fill="none" strokeLinecap="round"
              strokeDasharray={`${(c * health) / 100} ${c}`} transform={`rotate(-90 ${size / 2} ${size / 2})`} />
      <text x="50%" y="50%" dominantBaseline="central" textAnchor="middle" fill="var(--text)"
            style={{ font: `700 ${size * 0.3}px Inter, sans-serif` }}>{health}</text>
    </svg>
  );
}

function Spark({ points }) {
  if (!points?.length) return null;
  const W = 360, H = 90, n = points.length;
  const x = (i) => 8 + (i * (W - 16)) / Math.max(n - 1, 1), y = (h) => H - 8 - ((H - 16) * h) / 100;
  const d = points.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(p.health).toFixed(1)}`).join("");
  return (
    <svg className="spark" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
      {[60, 30].map((v) => <line key={v} x1="0" x2={W} y1={y(v)} y2={y(v)} stroke="var(--line)" strokeDasharray="4 4" />)}
      <path d={d} stroke="var(--accent)" strokeWidth="2" fill="none" />
      {points.map((p, i) => (
        <circle key={i} cx={x(i)} cy={y(p.health)} r="4" vectorEffect="non-scaling-stroke"
                fill={p.data === "measured" ? "var(--accent)" : "var(--card)"} stroke="var(--accent)" strokeWidth="1.5">
          <title>{`${p.time} · ${p.health} · ${p.data}`}</title>
        </circle>
      ))}
    </svg>
  );
}

function Drawer({ m, onClose }) {
  const { t, lang } = useT();
  useEffect(() => {
    const k = (e) => e.key === "Escape" && onClose();
    addEventListener("keydown", k); return () => removeEventListener("keydown", k);
  }, [onClose]);
  return (
    <aside className="drawer" role="dialog" aria-label={m.name}>
      <button className="x" onClick={onClose} aria-label={t.close}>✕</button>
      <div style={{ color: "var(--muted)" }}>{t.kind[m.kind]} · {t.hall(m.hall)} · <span className="code ltr">{m.code}</span></div>
      <h2 style={{ fontSize: 30, margin: "4px 0 0" }}>{machineName(m, lang)}</h2>
      <div className="big-ring">
        <Ring health={m.health} status={m.status} size={112} />
        <div>
          <div style={{ fontSize: 26, fontWeight: 700, color: COLOR[m.status] }}>{t.status[m.status]}</div>
          {m.simulated && <span className="tag">{t.simulated}</span>}
          {m.alarm && m.alarm !== "ok" && <div style={{ marginTop: 6, fontSize: 14 }}>{t.alarm[m.alarm]}</div>}
        </div>
      </div>
      {m.status !== "Healthy" && <div className="row"><span>{t.likelyCause}</span><span>{t.cause[m.cause ?? "null"]}</span></div>}
      {m.hours_abnormal != null && <div className="row"><span>{t.abnormalFor}</span><span>{t.hours(m.hours_abnormal)}</span></div>}
      <div className="row"><span>{t.lastCheck}</span><span className="ltr">{m.last_check === "simulated" ? t.simulated : m.last_check}</span></div>
      <h3 style={{ marginTop: 20, fontSize: 15 }}>{t.trend}</h3>
      <Spark points={m.trend} />
      <div className="btns" style={{ marginTop: 18 }}>
        <a className="btn primary" href={`#/check/${m.code}`}>{t.checkBtn}</a>
        {m.status !== "Healthy" && <a className="btn" href={`#/repair/${m.code}`}>{t.repairBtn}</a>}
      </div>
    </aside>
  );
}

function Grid2D({ machines, onSelect }) {
  const { t, lang } = useT();
  const halls = [...new Set(machines.map((m) => m.hall))];
  return halls.map((h) => (
    <div key={h}>
      <div className="hall-title">{t.hall(h)}</div>
      <div className="grid2d">
        {machines.filter((m) => m.hall === h).map((m) => (
          <div key={m.code} className={`tile ${m.status}`} onClick={() => onSelect(m.code)} role="button" tabIndex={0}
               onKeyDown={(e) => e.key === "Enter" && onSelect(m.code)}>
            <div className="nm">{machineName(m, lang)}</div>
            <div className="sub"><span className="dot" style={{ background: COLOR[m.status] }} /> {t.status[m.status]}</div>
            <div className="hv num">{m.health}</div>
          </div>
        ))}
      </div>
    </div>
  ));
}

export default function Floor() {
  const { t, lang } = useT();
  const [data, setData] = useState(null);
  const [err, setErr] = useState(false);
  const [hall, setHall] = useState("all");
  const [view, setView] = useState(() => (hasWebGL() ? "3d" : "2d"));
  const [sel, setSel] = useState(null);

  useEffect(() => {
    const load = () => fetch("api/overview").then((r) => r.json()).then((d) => { setData(d); setErr(false); }).catch(() => setErr(true));
    load();
    const id = setInterval(load, 15000);          // new checks appear without reloading
    return () => clearInterval(id);
  }, []);

  const shown = useMemo(() => (data ? data.machines.filter((m) => hall === "all" || m.hall === hall) : []), [data, hall]);
  if (err && !data) return <div className="loading">{t.offline}</div>;
  if (!data) return <div className="loading">{t.loading}</div>;
  const attention = shown.filter((m) => m.status !== "Healthy").sort((a, b) => SEVERITY[a.status] - SEVERITY[b.status] || a.health - b.health);
  const lowest = [...shown].sort((a, b) => a.health - b.health).slice(0, 6);
  const selected = data.machines.find((m) => m.code === sel);
  const kpis = [
    ["Healthy", t.healthy, data.counts.Healthy, `${t.machines}`],
    ["Warning", t.warning, data.counts.Warning, ""],
    ["Fault", t.fault, data.counts.Fault, ""],
    [null, t.provenRepairs, data.proven_repairs, t.checkedBySound],
    [null, t.savings, rupees(data.savings), `${rupees(data.breakdown_cost)} ${t.perBreakdown}`],
  ];

  return (
    <div className="floor">
      <div className="floor-head">
        <h1>{t.floorTitle}</h1>
        <span className="factory">{data.factory}</span>
      </div>
      <div className="kpis">
        {kpis.map(([st, lbl, val, sub]) => (
          <div className="kpi" key={lbl}>
            <div className="lbl">{st && <span className="dot" style={{ background: COLOR[st] }} />}{lbl}</div>
            <div className="val num">{val}</div>
            {sub && <div className="sub">{sub}</div>}
          </div>
        ))}
      </div>
      {data.simulated > 0 && <p className="sim-note"><span className="tag">{t.simulated}</span> {t.simNote(data.simulated, data.machines.length)}</p>}
      <div className="toolbar">
        <div className="chips">
          {["all", ...data.halls].map((h) => (
            <button key={h} className={hall === h ? "chip on" : "chip"} onClick={() => setHall(h)}>{h === "all" ? t.allHalls : t.hall(h)}</button>
          ))}
        </div>
        <div className="seg">
          <button className={view === "3d" ? "on" : ""} onClick={() => setView("3d")} disabled={!hasWebGL()}>{t.view3d}</button>
          <button className={view === "2d" ? "on" : ""} onClick={() => setView("2d")}>{t.view2d}</button>
        </div>
      </div>
      <div className="floor-body">
        <div>
          {view === "3d" ? (
            <div className="stage">
              <Suspense fallback={<div className="loading">{t.loading}</div>}>
                <Floor3D machines={shown} selected={sel} onSelect={setSel} lang={lang} />
              </Suspense>
              <div className="hint">{t.dragHint}</div>
            </div>
          ) : <Grid2D machines={shown} onSelect={setSel} />}
        </div>
        <div className="side">
          <div className="panel">
            <h3>{t.needsAttention} <span className="num" style={{ color: "var(--muted)" }}>{attention.length}</span></h3>
            {attention.length === 0 && <p style={{ color: "var(--muted)", margin: 0 }}>{t.nothing}</p>}
            {attention.map((m) => (
              <div key={m.code} className={sel === m.code ? "att sel" : "att"} onClick={() => setSel(m.code)}>
                <Ring health={m.health} status={m.status} size={50} />
                <div>
                  <div className="t1">{machineName(m, lang)} <span style={{ color: COLOR[m.status], fontSize: 14 }}>{t.status[m.status]}</span>
                    {m.simulated && <span className="tag">{t.simulated}</span>}</div>
                  <div className="t2">{t.cause[m.cause ?? "null"]}</div>
                  {m.hours_abnormal != null && <div className="t2">{t.abnormalFor} {t.hours(m.hours_abnormal)}</div>}
                </div>
              </div>
            ))}
          </div>
          <div className="panel">
            <h3>{t.lowest}</h3>
            {lowest.map((m) => (
              <div key={m.code} className="rank" onClick={() => setSel(m.code)}>
                <span style={{ width: 118 }}>{machineName(m, lang)}</span>
                <span className="bar"><i style={{ width: `${m.health}%`, background: COLOR[m.status] }} /></span>
                <span className="n">{m.health}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      {selected && <Drawer m={selected} onClose={() => setSel(null)} />}
    </div>
  );
}
