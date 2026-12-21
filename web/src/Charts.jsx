// Charts for the Check and Repair pages. Plain SVG and canvas: light, offline, hover for exact values.
import { useEffect, useRef, useState } from "react";
import { useT } from "./i18n.js";

const TICKS = [[100, "100 Hz"], [500, "500"], [1000, "1 kHz"], [2000, "2 kHz"], [4000, "4 kHz"]];
const nearest = (freqs, f) => freqs.reduce((b, v, i) => (Math.abs(v - f) < Math.abs(freqs[b] - f) ? i : b), 0);
const fmtHz = (f) => (f >= 1000 ? `${(f / 1000).toFixed(2)} kHz` : `${Math.round(f)} Hz`);
const signed = (v) => (v > 0 ? "+" : "") + v.toFixed(1);
export const BEFORE = "#f59e0b", AFTER = "#2dd4bf", LOUDER = "#ef4444", NEAR = "#5b6f74";

function Tip({ tip }) {
  if (!tip) return null;
  return (
    <div className="ctip" style={{ left: `${tip.x}%`, top: tip.y }}>
      {tip.lines.map((l, i) => <div key={i} className={i ? "" : "h"}>{l}</div>)}
    </div>
  );
}

// ------------------------------------------------------------ what changed (bars)
export function DiffChart({ diff, freqs }) {
  const { t } = useT();
  const [tip, setTip] = useState(null);
  const W = 640, H = 230, L = 46, R = 8, Tp = 10, B = 28, n = diff.length;
  const lim = Math.max(10, Math.ceil(Math.max(...diff.map(Math.abs)) + 1));
  const bw = (W - L - R) / n, y = (v) => Tp + ((lim - v) * (H - Tp - B)) / (2 * lim);
  const grid = [lim, lim / 2, 0, -lim / 2, -lim].map((v) => Math.round(v));
  return (
    <div className="chart">
      <div className="legend">
        <span><i style={{ background: LOUDER }} />{t.louderBar}</span>
        <span><i style={{ background: NEAR }} />{t.nearBar}</span>
      </div>
      <div className="plot" onMouseLeave={() => setTip(null)}>
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={t.changed}>
          {grid.map((v) => (
            <g key={v}>
              <line x1={L} x2={W - R} y1={y(v)} y2={y(v)} stroke={v === 0 ? "#3a4c52" : "var(--line)"} />
              <text x={L - 8} y={y(v)} className="ax" textAnchor="end" dominantBaseline="central">{signed(v).replace(".0", "")}</text>
            </g>
          ))}
          {diff.map((v, i) => {
            const top = Math.min(y(v), y(0)), h = Math.max(Math.abs(y(v) - y(0)), 1.5);
            return <rect key={i} x={L + i * bw + 1} y={top} width={Math.max(bw - 2, 1)} height={h} rx="2"
                         fill={v >= 3 ? LOUDER : NEAR} opacity={tip && tip.i !== i ? 0.55 : 1} />;
          })}
          {TICKS.map(([f, l]) => {
            const i = nearest(freqs, f);
            return <text key={f} x={L + (i + 0.5) * bw} y={H - 8} className="ax" textAnchor="middle">{l}</text>;
          })}
          <text x={12} y={(H - B) / 2} className="ax" transform={`rotate(-90 12 ${(H - B) / 2})`} textAnchor="middle">dB</text>
          {diff.map((v, i) => (
            <rect key={"h" + i} x={L + i * bw} y={Tp} width={bw} height={H - Tp - B} fill="transparent"
                  onMouseEnter={() => setTip({ i, x: ((L + (i + 0.5) * bw) / W) * 100, y: 6,
                                               lines: [fmtHz(freqs[i]), `${signed(v)} ${t.dbVsNormal}`] })} />
          ))}
        </svg>
        <Tip tip={tip} />
      </div>
    </div>
  );
}

// ------------------------------------------------------------ spectrogram
const RAMP = [[0, [11, 18, 21]], [0.35, [19, 78, 74]], [0.68, [45, 212, 191]], [1, [254, 240, 138]]];
const ramp = (v) => {
  for (let k = 1; k < RAMP.length; k++) {
    const [b, cb] = RAMP[k], [a, ca] = RAMP[k - 1];
    if (v <= b) { const f = (v - a) / (b - a); return ca.map((c, j) => Math.round(c + f * (cb[j] - c))); }
  }
  return RAMP[RAMP.length - 1][1];
};

export function Spectrogram({ picture, freqs }) {
  const { t } = useT();
  const ref = useRef(null);
  useEffect(() => {
    const { bands, frames, values } = picture, c = ref.current;
    c.width = frames; c.height = bands;
    const g = c.getContext("2d"), img = g.createImageData(frames, bands);
    for (let b = 0; b < bands; b++) for (let f = 0; f < frames; f++) {
      const [r, gg, bb] = ramp(values[b * frames + f] / 255), o = ((bands - 1 - b) * frames + f) * 4;   // low notes at the bottom
      img.data.set([r, gg, bb, 255], o);
    }
    g.putImageData(img, 0, 0);
  }, [picture]);
  return (
    <div className="chart">
      <div className="spec">
        <div className="yl">
          {[[4000, "4 kHz"], [1000, "1 kHz"], [500, "500"], [100, "100 Hz"]].map(([f, l]) => (
            <span key={f} style={{ bottom: `${((nearest(freqs, f) + 0.5) / freqs.length) * 100}%` }}>{l}</span>
          ))}
        </div>
        <canvas ref={ref} role="img" aria-label={t.spectro} />
      </div>
      <div className="spec-x">
        <span>0</span><span>{t.seconds}</span><span>{picture.seconds}</span>
      </div>
      <div className="ramp"><span>{t.quiet}</span><i /><span>{t.loud}</span></div>
    </div>
  );
}

// ------------------------------------------------------------ before vs after (lines)
export function CompareChart({ before, after, freqs }) {
  const { t } = useT();
  const [tip, setTip] = useState(null);
  const W = 640, H = 230, L = 46, R = 8, Tp = 10, B = 28, n = after.length;
  const all = [...after, ...(before || [])];
  const lim = Math.max(10, Math.ceil(Math.max(...all.map(Math.abs)) + 1));
  const x = (i) => L + (i * (W - L - R)) / (n - 1), y = (v) => Tp + ((lim - v) * (H - Tp - B)) / (2 * lim);
  const path = (d) => d.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join("");
  const grid = [lim, lim / 2, 0, -lim / 2, -lim].map((v) => Math.round(v));
  return (
    <div className="chart">
      <div className="legend">
        {before && <span><i className="ln dash" style={{ borderColor: BEFORE }} />{t.beforeLbl}</span>}
        <span><i className="ln" style={{ borderColor: AFTER }} />{t.afterLbl}</span>
      </div>
      <div className="plot" onMouseLeave={() => setTip(null)}>
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={t.compare}
             onMouseMove={(e) => {
               const r = e.currentTarget.getBoundingClientRect(), px = ((e.clientX - r.left) / r.width) * W;
               const i = Math.max(0, Math.min(n - 1, Math.round(((px - L) / (W - L - R)) * (n - 1))));
               setTip({ i, x: (x(i) / W) * 100, y: 6, lines: [fmtHz(freqs[i]),
                 ...(before ? [`${t.beforeLbl}: ${signed(before[i])} dB`] : []), `${t.afterLbl}: ${signed(after[i])} dB`] });
             }}>
          {grid.map((v) => (
            <g key={v}>
              <line x1={L} x2={W - R} y1={y(v)} y2={y(v)} stroke={v === 0 ? "#3a4c52" : "var(--line)"} />
              <text x={L - 8} y={y(v)} className="ax" textAnchor="end" dominantBaseline="central">{signed(v).replace(".0", "")}</text>
            </g>
          ))}
          {TICKS.map(([f, l]) => <text key={f} x={x(nearest(freqs, f))} y={H - 8} className="ax" textAnchor="middle">{l}</text>)}
          {tip && <line x1={x(tip.i)} x2={x(tip.i)} y1={Tp} y2={H - B} stroke="var(--muted)" strokeDasharray="3 3" />}
          {before && <path d={path(before)} stroke={BEFORE} strokeWidth="2" strokeDasharray="6 4" fill="none" />}
          <path d={path(after)} stroke={AFTER} strokeWidth="2" fill="none" />
          {tip && before && <circle cx={x(tip.i)} cy={y(before[tip.i])} r="4.5" fill={BEFORE} stroke="var(--card)" strokeWidth="2" />}
          {tip && <circle cx={x(tip.i)} cy={y(after[tip.i])} r="4.5" fill={AFTER} stroke="var(--card)" strokeWidth="2" />}
        </svg>
        <Tip tip={tip} />
      </div>
    </div>
  );
}
