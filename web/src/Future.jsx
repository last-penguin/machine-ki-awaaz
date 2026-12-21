// Future scope: plans only. Nothing on this page is built.
import { useT } from "./i18n.js";

export default function Future() {
  const { t } = useT();
  return (
    <div className="page">
      <div className="page-head"><div><h1>{t.futureTitle}</h1><p className="muted">{t.futureSub}</p></div></div>

      <section className="panel big device">
        <div className="kicker">{t.devKicker}</div>
        <h2>{t.devTitle}</h2>
        <p className="muted">{t.devText}</p>
        <ol className="flow">
          {t.flow.map(([a, b], i) => (
            <li key={a}><span className="fn num">{i + 1}</span><b>{a}</b><small>{b}</small></li>
          ))}
        </ol>
      </section>

      <div className="grid g2">
        <section className="panel">
          <h3>{t.whyResults}</h3>
          <ul className="plain-list">{t.whyResultsList.map((x) => <li key={x}>{x}</li>)}</ul>
        </section>
        <section className="panel">
          <h3>{t.partsTitle}</h3>
          <table className="tbl">
            <tbody>
              {t.devParts.map(([a, b]) => <tr key={a}><td>{a}</td><td className="num" style={{ textAlign: "end" }}>Rs {b}</td></tr>)}
              <tr className="total"><td colSpan={2}><b>{t.partsTotal[0]}: {t.partsTotal[1]}</b></td></tr>
            </tbody>
          </table>
          <p className="small-note">{t.partsNote}</p>
        </section>
      </div>

      <section className="panel">
        <h3>{t.roadTitle}</h3>
        <div className="road">
          {t.road.map(([when, what, why], i) => (
            <div key={when} className={"road-step" + (i === 0 ? " now" : "")}>
              <div className="kicker">{when}</div><b>{what}</b><p className="muted">{why}</p>
            </div>
          ))}
        </div>
        <p className="small-note">{t.honest}</p>
      </section>

      <h2 style={{ margin: "8px 0 0" }}>{t.ideasTitle}</h2>
      <div className="grid g3">
        {t.ideas.map(([a, b]) => <section key={a} className="panel idea"><b>{a}</b><p className="muted">{b}</p></section>)}
      </div>
    </div>
  );
}
