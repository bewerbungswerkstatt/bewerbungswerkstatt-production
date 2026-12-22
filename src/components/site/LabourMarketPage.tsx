import { SiteBreadcrumbs } from "@/components/site/SiteBreadcrumbs";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { ContentHeader } from "@/components/site/ContentHeader";
import { MarketStatCard } from "@/components/site/MarketStats";
import { SiteFooter } from "@/components/site/SiteFooter";
import type { Lang } from "@/lib/home-content";
import {
  formatItSector,
  formatNumber,
  formatPercent,
  formatPeriod,
  estimatedLabourForce,
  formatSeekersPerVacancy,
  secoReportsPage,
  type LabourMarketData,
} from "@/lib/verified-facts";

export function LabourMarketPage({ lang, market }: { lang: Lang; market: LabourMarketData }) {
  const de = lang === "de";
  const period = formatPeriod(market.period, lang);
  const sector = formatItSector(market.itSectorCode, lang);
  const contact = de ? "/#kontakt" : "/en#contact";
  const sourceLabel = de
    ? `SECO, Die Lage auf dem Arbeitsmarkt, ${period} – Tabellen 1, 11, 12, 18 und 24`
    : `SECO, Die Lage auf dem Arbeitsmarkt, ${period} – tables 1, 11, 12, 18 and 24 (German)`;

  const labourForce = estimatedLabourForce(market);
  const millions = (labourForce / 1_000_000).toFixed(1).replace(".", de ? "," : ".");
  const funnel = [
    { value: `≈ ${millions} ${de ? "Mio." : "m"}`, width: 100, label: de ? "Erwerbspersonen" : "Labour force", text: de ? "Alle, die arbeiten oder sofort arbeiten könnten." : "Everyone who works or could start working immediately." },
    { value: formatNumber(market.registeredJobSeekers, lang), width: 46, label: de ? "Registrierte Stellensuchende" : "Registered job seekers", text: de ? "Arbeitslose plus Personen in Weiterbildung, Beschäftigungsprogrammen oder Zwischenverdienst." : "Unemployed people plus people in training, employment programmes or interim jobs." },
    { value: formatNumber(market.totalUnemployed, lang), width: Math.max(20, Math.round(46 * market.totalUnemployed / market.registeredJobSeekers)), label: de ? "Registrierte Arbeitslose" : "Registered unemployed", text: de ? "Ohne Stelle, beim RAV gemeldet und sofort vermittelbar – sie bilden die Quote." : "Without a job, registered with the RAV and available immediately – they make up the rate." },
  ];
  const maxRate = Math.max(market.unemploymentRate, market.itUnemploymentRate, 1);
  const compare = [
    { label: de ? "Ganze Schweiz" : "Switzerland", value: market.unemploymentRate, it: false, width: (market.unemploymentRate / maxRate) * 100 },
    { label: sector, value: market.itUnemploymentRate, it: true, width: (market.itUnemploymentRate / maxRate) * 100 },
  ];
  const faq: Array<[string, string]> = de ? [
    ["Werde ich automatisch beim RAV erfasst?", "Nein. Sie müssen sich selbst bei Ihrer Wohngemeinde oder beim RAV anmelden – idealerweise schon während der Kündigungsfrist."],
    ["Warum ist die IT-Quote höher als der Schweizer Durchschnitt?", "Die Branchenquote bezieht sich auf den letzten Arbeitgeber und ist laut SECO leicht überschätzt. Sie ist deshalb nicht direkt mit der Gesamtquote vergleichbar."],
    ["Wie oft werden die Zahlen aktualisiert?", "Das SECO veröffentlicht monatlich einen neuen Report. Diese Seite übernimmt die Werte automatisch."],
    ["Zeigt das Verhältnis Stellensuchende pro Stelle, wie viele sich bewerben?", "Nein. Wie viele Bewerbungen eine einzelne Stelle erhält, lässt sich aus der SECO-Statistik nicht ablesen."],
  ] : [
    ["Am I registered with the RAV automatically?", "No. You must register yourself with your municipality or the RAV – ideally during your notice period."],
    ["Why is the IT rate higher than the Swiss average?", "The sector rate refers to the last employer and, according to SECO, is slightly overestimated. It is therefore not directly comparable with the overall rate."],
    ["How often are the figures updated?", "SECO publishes a new report every month. This page takes over the figures automatically."],
    ["Does the job-seekers-per-vacancy ratio show how many people apply?", "No. SECO statistics do not show how many applications an individual job receives."],
  ];

  return (
    <main className="content-page">
      <ContentHeader lang={lang} langSwitch={de ? "/en/swiss-job-market" : "/arbeitsmarkt-schweiz"} />
      <section className="content-hero">
        <div className="content-hero__copy container container--narrow">
          <SiteBreadcrumbs lang={lang} path={de ? "/arbeitsmarkt-schweiz" : "/en/swiss-job-market"} label={de ? "Arbeitsmarkt Schweiz" : "Swiss job market"} />
          <p className="eyebrow">{de ? "SECO-Arbeitsmarktstatistik" : "SECO labour market statistics"}</p>
          <h1>{de ? "Arbeitsmarkt Schweiz: aktuelle Zahlen und IT-Kennzahlen" : "Swiss job market: latest figures and IT statistics"}</h1>
          <p className="hero-lead">{de
            ? `Registrierte Stellensuchende, gemeldete offene Stellen und die Arbeitslosenquote in der Informatik – Stand ${period}.`
            : `Registered job seekers, reported vacancies and the unemployment rate in IT – figures for ${period}.`}</p>
        </div>
      </section>
      <article className="content-body section-white">
        <div className="container container--narrow">
          <section>
            <h2>{de ? `Die wichtigsten Kennzahlen im ${period}` : `Key figures for ${period}`}</h2>
            <div className="market-grid market-grid--visible">
              <MarketStatCard
                value={formatPercent(market.itUnemploymentRate, lang)}
                title={de ? `Arbeitslosenquote: ${sector}` : `Unemployment rate: ${sector}`}
                text={de ? "Nach Wirtschaftszweig des letzten Arbeitgebers. Branchenquoten sind laut SECO leicht überschätzt und nicht direkt mit der allgemeinen Arbeitslosenquote vergleichbar." : "By economic sector of the last employer. According to SECO, sector-specific rates are slightly overestimated and not directly comparable with the general unemployment rate."}
              />
              <MarketStatCard
                value={formatNumber(market.itUnemployed, lang)}
                title={de ? `Arbeitslose: ${sector}` : `Unemployed people: ${sector}`}
                text={de ? `Registrierte Arbeitslose im Wirtschaftszweig ${market.itSectorCode}, Stand ${period}.` : `Registered unemployed people in economic sector ${market.itSectorCode}, ${period}.`}
              />
              <MarketStatCard
                value={formatNumber(market.reportedVacancies, lang)}
                title={de ? "Offene Stellen bei den RAV gemeldet" : "Vacancies reported to the RAV"}
                text={de ? "Die gemeldeten Stellen bilden nur einen Teil des gesamten Stellenangebots in der Schweiz ab." : "Reported vacancies cover only part of the overall Swiss job market."}
              />
            </div>
          </section>
          <section className="lm-section">
            <h2>{de ? "Was bedeutet die Arbeitslosenquote?" : "What does the unemployment rate mean?"}</h2>
            <p>{de
              ? "Die Arbeitslosenquote des SECO zeigt, welcher Anteil aller Erwerbspersonen beim RAV als arbeitslos gemeldet ist. Erwerbspersonen sind alle Menschen, die arbeiten oder sofort arbeiten könnten."
              : "SECO's unemployment rate shows the share of the entire labour force registered as unemployed with the RAV. The labour force includes everyone who works or could start working immediately."}</p>
            <div className="lm-formula" role="img" aria-label={de ? "Arbeitslosenquote gleich registrierte Arbeitslose geteilt durch Erwerbspersonen mal 100" : "Unemployment rate equals registered unemployed divided by labour force times 100"}>
              <span className="lm-formula__label">{de ? "Arbeitslosenquote" : "Unemployment rate"} =</span>
              <span className="lm-formula__fraction">
                <span>{de ? "Registrierte Arbeitslose" : "Registered unemployed"}</span>
                <span>{de ? "Erwerbspersonen" : "Labour force"}</span>
              </span>
              <span className="lm-formula__label">× 100</span>
            </div>
            <p className="lm-formula__example">{de
              ? `Im ${period}: ${formatNumber(market.totalUnemployed, lang)} Arbeitslose ergeben eine Quote von ${formatPercent(market.unemploymentRate, lang)}.`
              : `In ${period}: ${formatNumber(market.totalUnemployed, lang)} unemployed people give a rate of ${formatPercent(market.unemploymentRate, lang)}.`}</p>
            <h3>{de ? "Arbeitslose und Stellensuchende sind nicht dasselbe" : "Unemployed people and job seekers are not the same"}</h3>
            <div className="lm-funnel">
              {funnel.map((step) => (
                <div className="lm-funnel__step" key={step.label}>
                  <div className="lm-funnel__bar" style={{ width: `${step.width}%` }}><strong>{step.value}</strong></div>
                  <div><h4>{step.label}</h4><p>{step.text}</p></div>
                </div>
              ))}
            </div>
            <p className="lm-note">{de
              ? "Die Zahl der Erwerbspersonen ist aus der SECO-Quote zurückgerechnet und deshalb gerundet. Die Balken der Stellensuchenden und Arbeitslosen sind zur Lesbarkeit vergrössert."
              : "The labour force figure is calculated back from SECO's rate and therefore rounded. The job seeker and unemployed bars are enlarged for readability."}</p>
            <h3>{de ? "SECO-Quote und ILO-Quote" : "SECO rate and ILO rate"}</h3>
            <p>{de
              ? "In den Medien erscheinen manchmal zwei Quoten. Das SECO zählt nur Personen, die beim RAV gemeldet sind. Das Bundesamt für Statistik (BFS) ermittelt die Erwerbslosenquote nach ILO mit einer Befragung – dort zählen auch Menschen, die nicht beim RAV angemeldet sind. Deshalb liegt die ILO-Quote meist höher."
              : "Two rates sometimes appear in the media. SECO counts only people registered with the RAV. The Federal Statistical Office (FSO) measures ILO unemployment through a survey, which also includes people not registered with the RAV. The ILO rate is therefore usually higher."}</p>
          </section>
          <section className="lm-section">
            <h2>{de ? `${sector} im Vergleich zur ganzen Schweiz` : `${sector} compared with Switzerland overall`}</h2>
            <div className="lm-compare">
              {compare.map((row) => (
                <div className="lm-compare__row" key={row.label}>
                  <span>{row.label}</span>
                  <div className="lm-compare__track"><div className={`lm-compare__bar ${row.it ? "lm-compare__bar--it" : ""}`} style={{ width: `${row.width}%` }} /></div>
                  <strong>{formatPercent(row.value, lang)}</strong>
                </div>
              ))}
            </div>
            <p>{de
              ? `Die Quote für ${sector} (${market.itSectorCode}) richtet sich nach dem Wirtschaftszweig des letzten Arbeitgebers. Laut SECO sind Branchenquoten leicht überschätzt und nicht direkt mit der Gesamtquote vergleichbar. Der Monatsreport enthält keine separaten offenen Stellen für die Informatik.`
              : `The rate for ${sector} (${market.itSectorCode}) is based on the economic sector of the last employer. According to SECO, sector rates are slightly overestimated and not directly comparable with the overall rate. The monthly report does not list separate IT vacancies.`}</p>
          </section>
          <section className="lm-section">
            <h2>{de ? "Gesamtschweiz: Stellensuchende und offene Stellen" : "Switzerland: job seekers and vacancies"}</h2>
            <p>{de
              ? `Im ${period} waren ${formatNumber(market.registeredJobSeekers, lang)} Stellensuchende und ${formatNumber(market.reportedVacancies, lang)} offene Stellen bei den RAV registriert – rechnerisch rund ${formatSeekersPerVacancy(lang, market)} Stellensuchende je gemeldeter Stelle. Darin enthalten sind ${formatNumber(market.reportedVacanciesAbroad, lang)} Stellen im grenznahen Ausland. Das Verhältnis ist keine Bewerbungszahl pro Stelle.`
              : `In ${period}, ${formatNumber(market.registeredJobSeekers, lang)} job seekers and ${formatNumber(market.reportedVacancies, lang)} vacancies were registered with the RAV – roughly ${formatSeekersPerVacancy(lang, market)} job seekers per reported vacancy. This includes ${formatNumber(market.reportedVacanciesAbroad, lang)} positions in neighbouring countries. The ratio is not a number of applications per job.`}</p>
          </section>
          <section className="lm-section">
            <h2>{de ? "Die Stellenmeldepflicht: ein Vorsprung für RAV-Gemeldete" : "The job reporting obligation: a head start for RAV registrants"}</h2>
            <p>{de
              ? "In Berufsarten mit einer Arbeitslosenquote von mindestens 5 % müssen Arbeitgeber offene Stellen zuerst dem RAV melden. Während fünf Arbeitstagen sehen nur beim RAV gemeldete Stellensuchende diese Stellen, erst danach dürfen sie öffentlich ausgeschrieben werden."
              : "In occupations with an unemployment rate of at least 5%, employers must first report vacancies to the RAV. For five working days only job seekers registered with the RAV can see these jobs; only then may they be advertised publicly."}</p>
            {market.vacanciesSubjectToReporting > 0 ? (
              <div className="lm-highlight"><strong>{formatNumber(market.vacanciesSubjectToReporting, lang)}</strong><span>{de ? `von ${formatNumber(market.reportedVacancies, lang)} gemeldeten Stellen unterlagen im ${period} der Meldepflicht.` : `of ${formatNumber(market.reportedVacancies, lang)} reported vacancies were subject to the reporting obligation in ${period}.`}</span></div>
            ) : null}
          </section>
          <section className="lm-section">
            <h2>{de ? "Der verdeckte Stellenmarkt" : "The hidden job market"}</h2>
            <p>{de
              ? "Die RAV-Zahlen zeigen nur einen Teil des Stellenangebots. Viele Stellen werden über Jobportale, Firmenwebsites, persönliche Netzwerke, Initiativbewerbungen oder Direktansprache auf LinkedIn besetzt – teils ohne öffentliche Ausschreibung."
              : "RAV figures show only part of the job market. Many positions are filled through job boards, company websites, personal networks, unsolicited applications or direct approaches on LinkedIn – sometimes without being advertised at all."}</p>
          </section>
          <section className="lm-section">
            <h2>{de ? "Was bedeuten diese Zahlen für Ihre Bewerbung?" : "What do these figures mean for your application?"}</h2>
            <ul className="content-checklist">
              {(de
                ? ["Bewerbung auf jede Stelle zuschneiden statt Standardtexte verschicken", "Konkrete, messbare Erfolge statt allgemeiner Eigenschaften nennen", "Schweizer Gepflogenheiten beachten: Foto, Arbeitszeugnisse, Referenzen", "Neben Inseraten auch Netzwerk, LinkedIn und Initiativbewerbungen nutzen", "Generische KI-Formulierungen vermeiden – sie wirken austauschbar"]
                : ["Tailor every application instead of sending standard texts", "Name concrete, measurable achievements rather than general traits", "Follow Swiss conventions: photo, reference letters, referees", "Use your network, LinkedIn and unsolicited applications as well as job ads", "Avoid generic AI phrasing – it sounds interchangeable"]
              ).map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>
          <section className="content-faq">
            <h2>{de ? "Häufige Fragen" : "Frequently asked questions"}</h2>
            {faq.map(([q, a]) => (
              <details key={q}><summary>{q}</summary><p>{a}</p></details>
            ))}
          </section>
          <section className="lm-section">
            <h2>{de ? "Passende Ratgeber" : "Related guides"}</h2>
            <ul className="lm-links">
              {de ? (
                <>
                  <li><Link to="/ratgeber/lebenslauf-fehler-schweiz">Lebenslauf Schweiz: 7 typische Fehler</Link></li>
                  <li><Link to="/ratgeber/bewerben-in-der-schweiz-aus-deutschland">Bewerben in der Schweiz aus Deutschland</Link></li>
                </>
              ) : (
                <>
                  <li><Link to="/en/guide/applying-for-jobs-in-switzerland">Applying for jobs in Switzerland</Link></li>
                  <li><Link to="/en/guide/applying-to-switzerland-from-abroad">Applying to Switzerland from abroad</Link></li>
                </>
              )}
            </ul>
          </section>
          <aside className="content-cta">
            <h2>{de ? "Ihre Bewerbung soll zum Schweizer Arbeitsmarkt passen?" : "Want your application to fit the Swiss job market?"}</h2>
            <p>{de ? "Wir überarbeiten Lebenslauf und Motivationsschreiben persönlich – auf Ihre Zielbranche und Wunschstelle zugeschnitten." : "We personally revise your CV and cover letter, tailored to your target industry and desired role."}</p>
            <a className="button button--primary" href={contact}>{de ? "Kontakt aufnehmen" : "Get in touch"}<ArrowRight /></a>
          </aside>
          <footer className="lm-sources">
            <p>{de
              ? "Die Zahlen werden automatisch aus dem jeweils neuesten SECO-Monatsreport übernommen."
              : "Figures are taken automatically from the latest SECO monthly report."}</p>
            <ul className="content-sources">
              <li><a href={market.source} target="_blank" rel="noopener noreferrer">{sourceLabel}</a></li>
              <li><a href={secoReportsPage} target="_blank" rel="noopener noreferrer">{de ? "SECO – alle Monatsreports" : "SECO – all monthly reports"}</a></li>
            </ul>
          </footer>
        </div>
      </article>
      <SiteFooter lang={lang} />
    </main>
  );
}

export function LabourMarketRouteError({ error }: { error: unknown }) {
  return <main className="content-page"><div className="container section-white" role="alert">{error instanceof Error ? error.message : String(error)}</div></main>;
}

export function LabourMarketRouteNotFound() {
  return <main className="content-page"><div className="container section-white">404</div></main>;
}
