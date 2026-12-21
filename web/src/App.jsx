import { useEffect, useMemo, useState } from "react";
import { GITHUB, LangContext, SHOWCASE_MODE, T, useT } from "./i18n.js";
import Landing from "./Landing.jsx";
import Floor from "./Floor.jsx";
import Check from "./Check.jsx";
import Repair from "./Repair.jsx";
import Log from "./Log.jsx";
import Usage from "./Usage.jsx";
import Report from "./Report.jsx";
import Record from "./Record.jsx";
import Train from "./Train.jsx";
import Settings from "./Settings.jsx";
import Future from "./Future.jsx";

const usePage = () => {
  const read = () => (location.hash.replace(/^#\/?/, "") || "home").split("?")[0].split("/");
  const [page, setPage] = useState(read);
  useEffect(() => {
    const on = () => { const [a] = read(); setPage((old) => { if (old[0] !== a) window.scrollTo(0, 0); return read(); }); };
    addEventListener("hashchange", on);
    return () => removeEventListener("hashchange", on);
  }, []);
  return page;
};

function Logo() {
  return (
    <a className="logo" href="#/">
      <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
        <rect width="32" height="32" rx="9" fill="var(--accent-soft)" />
        <path d="M5 16h4l3-8 4 16 4-12 3 4h4" stroke="var(--accent)" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span>Machine ki Awaaz</span>
    </a>
  );
}

const MAIN = ["floor", "check", "repair", "report"];
const MORE_PAGES = ["log", "usage", "train", "record", "settings", "future"];

function Header({ page }) {
  const { t, lang, setLang } = useT();
  const [open, setOpen] = useState(false);
  const [more, setMore] = useState(false);
  useEffect(() => { setOpen(false); setMore(false); }, [page]);
  useEffect(() => {
    if (!more) return;
    const close = (e) => { if (!e.target.closest?.(".more")) setMore(false); };
    addEventListener("click", close);
    return () => removeEventListener("click", close);
  }, [more]);
  const link = (k) => (
    <a key={k} href={`#/${k}`} className={page === k ? "active" : ""}>{t.nav[k]}</a>
  );
  return (
    <header className="top">
      <div className="top-in">
        <Logo />
        <nav className={open ? "nav open" : "nav"}>
          <a href="#/" className={page === "home" ? "active" : ""}>{t.nav.home}</a>
          {SHOWCASE_MODE ? (
            <>
              <a href="#demo" onClick={(e) => { e.preventDefault(); document.getElementById("demo")?.scrollIntoView(); }}>{t.scDemo}</a>
              <a href={GITHUB} target="_blank" rel="noreferrer">{t.scGit} ↗</a>
            </>
          ) : <>{MAIN.map(link)}
          <div className={"more" + (more ? " open" : "") + (MORE_PAGES.includes(page) ? " has-active" : "")}>
            <button className="more-btn" aria-expanded={more} onClick={() => setMore(!more)}>{t.nav.more} ▾</button>
            <div className="more-menu">{MORE_PAGES.map(link)}</div>
          </div></>}
        </nav>
        <button className="lang" onClick={() => setLang(lang === "en" ? "ur" : "en")} aria-label="Switch language">
          <span className={lang === "ur" ? "en-font" : "ur-font"}>{t.lang}</span>
        </button>
        <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu">☰</button>
      </div>
    </header>
  );
}

const PAGES = { floor: Floor, check: Check, repair: Repair, log: Log, usage: Usage, report: Report,
                record: Record, train: Train, settings: Settings, future: Future };

export default function App() {
  const [lang, setLang] = useState(() => localStorage.getItem("mka-lang") || "en");
  const [page, arg] = usePage();
  useEffect(() => {
    localStorage.setItem("mka-lang", lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ur" ? "rtl" : "ltr";
  }, [lang]);
  const value = useMemo(() => ({ lang, t: T[lang], setLang }), [lang]);
  return (
    <LangContext.Provider value={value}>
      <Header page={page} />
      <main className={lang === "ur" ? "ur" : ""}>
        {(() => { const P = (!SHOWCASE_MODE && PAGES[page]) || Landing; return <P key={page} routeCode={arg} />; })()}
      </main>
    </LangContext.Provider>
  );
}
