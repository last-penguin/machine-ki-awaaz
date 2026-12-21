import { useEffect, useState } from "react";
import { GITHUB, SHOWCASE_MODE } from "./i18n.js";
import { useT } from "./i18n.js";
import WaveHero from "./WaveHero.jsx";
import Icon from "./Icons.jsx";
import { Ring } from "./Floor.jsx";

const PROBLEM_ICONS = ["clock", "coin", "user", "check"];
const HOW_ICONS = ["mic", "filter", "compare", "bell"];
const FEAT_ICONS = ["timer", "floor", "wrench", "check", "noise", "clock", "log", "chat"];
const WHY_ICONS = ["timer", "floor", "brain", "check"];
const USE_ICONS = ["user", "eye", "wrench", "boss"];

function Section({ id, kicker, title, text, alt, children }) {
  return (
    <section id={id} className={alt ? "block alt" : "block"}>
      <div className="wrap">
        <div className="intro">
          <span className="kicker">{kicker}</span>
          <h2>{title}</h2>
          {text && <p>{text}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}

function Cards({ items, icons, cols = "g4", numbered, bad }) {
  return (
    <div className={`grid ${cols}`}>
      {items.map(([h, p], i) => (
        <div className="card" key={i}>
          {numbered ? <span className="step-n">0{i + 1}</span> : null}
          <div className={bad ? "icon bad" : "icon"}><Icon name={icons[i]} /></div>
          <h3>{h}</h3>
          <p>{p}</p>
        </div>
      ))}
    </div>
  );
}

// An example result, as the technician sees it. Clearly marked as an example.
function PhoneExample() {
  const { t, lang } = useT();
  return (
    <div className="phone">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <b>{lang === "ur" ? "لوم 07" : "Loom 07"}</b>
        <span className="tag">{lang === "ur" ? "مثال" : "example"}</span>
      </div>
      <div className="big-ring">
        <Ring health={31} status="Warning" size={110} />
        <div>
          <div style={{ fontSize: 24, fontWeight: 700, color: "var(--warn)" }}>{t.status.Warning}</div>
          <div style={{ color: "var(--muted)", fontSize: 14 }}>{t.likelyCause}</div>
          <div style={{ fontWeight: 600 }}>{t.cause.bearing}</div>
        </div>
      </div>
      <div className="card" style={{ padding: 14, background: "var(--card2)" }}>
        <p style={{ fontSize: 14 }}>
          {lang === "ur"
            ? "⚠️ خبردار: لوم 07 (ہال اے) کی آواز عام نہیں۔ صحت 31/100۔ آج ہی چیک کریں۔"
            : "⚠️ WARNING: Loom 07 (Hall A) does not sound normal. Health 31/100. Check today."}
        </p>
      </div>
    </div>
  );
}

// on the laptop: open the app; online (showcase): jump to the demo video
function Cta() {
  const { t } = useT();
  return SHOWCASE_MODE
    ? <a className="btn primary" href="#demo" onClick={(e) => { e.preventDefault(); document.getElementById("demo")?.scrollIntoView(); }}>▶ {t.scDemo}</a>
    : <a className="btn primary" href="#/floor">{t.ctaFloor} →</a>;
}

export default function Landing() {
  const { t } = useT();
  const [acc, setAcc] = useState(null);
  useEffect(() => { fetch(SHOWCASE_MODE ? "results.json" : "api/results").then((r) => r.json()).then(setAcc).catch(() => setAcc({ measured: false })); }, []);
  return (
    <>
      <section className="hero">
        <WaveHero />
        <div className="wrap">
          <div className="hero-in">
            <span className="kicker">{t.heroKicker}</span>
            <h1>{t.heroTitle}</h1>
            <p className="lead">{t.heroText}</p>
            <div className="btns">
              <Cta />
              {!SHOWCASE_MODE && <a className="btn" href="#how" onClick={(e) => { e.preventDefault(); document.getElementById("how").scrollIntoView(); }}>{t.ctaHow}</a>}
              {SHOWCASE_MODE && <a className="btn" href={GITHUB} target="_blank" rel="noreferrer">{t.scGit} ↗</a>}
            </div>
            <div className="badges">{t.heroBadges.map((b) => <span className="badge" key={b}>{b}</span>)}</div>
          </div>
        </div>
      </section>

      {SHOWCASE_MODE && (
        <Section id="demo" kicker={t.scVideoKicker} title={t.scVideoTitle} text={t.scVideoText}>
          <video className="demo-video" controls preload="metadata" poster="poster.jpg" src="demo.mp4" />
          <p className="note">{t.scNote}</p>
        </Section>
      )}

      <Section kicker={t.problemKicker} title={t.problemTitle}>
        <Cards items={t.problems} icons={PROBLEM_ICONS} bad />
      </Section>

      <section className="block alt">
        <div className="wrap split">
          <div>
            <span className="kicker">{t.solutionKicker}</span>
            <h2>{t.solutionTitle}</h2>
            <p className="lead">{t.solutionText}</p>
            <Cta />
          </div>
          <PhoneExample />
        </div>
      </section>

      <Section id="how" kicker={t.howKicker} title={t.ctaHow}>
        <Cards items={t.how} icons={HOW_ICONS} numbered />
      </Section>

      <Section kicker={t.featKicker} title={t.featTitle} alt>
        <Cards items={t.features} icons={FEAT_ICONS} />
      </Section>

      <Section kicker={t.whyKicker} title={t.whyTitle}>
        <Cards items={t.why} icons={WHY_ICONS} />
        <div className="quote">{t.whyLine}</div>
      </Section>

      <Section kicker={t.useKicker} title={t.useTitle} alt>
        <Cards items={t.uses} icons={USE_ICONS} cols="g2" />
      </Section>

      <Section kicker={t.accKicker} title={t.accTitle} text={t.accText}>
        {acc?.measured ? (
          <div className="stats">
            {[[acc.auc_one.toFixed(2), t.accOne], [acc.auc_three.toFixed(2), t.accThree],
              [`${Math.round(acc.caught_one * 100)}%`, t.accCaughtOne], [`${Math.round(acc.caught_three * 100)}%`, t.accCaughtThree]]
              .map(([n, l]) => <div className="card stat" key={l}><div className="num">{n}</div><div className="lbl">{l}</div></div>)}
          </div>
        ) : acc ? <p className="note">{t.accNone}</p> : null}
        <p className="note">{t.accNote}</p>
      </Section>

      <section className="block alt cta-band">
        <div className="wrap">
          <span className="kicker">{t.costKicker}</span>
          <h2>{t.costTitle}</h2>
          <p className="lead" style={{ marginInline: "auto" }}>{t.costText}</p>
          <Cta />
        </div>
      </section>
      <footer>{t.footer}</footer>
    </>
  );
}
