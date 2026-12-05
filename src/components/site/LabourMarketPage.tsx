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
    ? `SECO, Die Lage auf dem Arbeitsmarkt, ${period} – Tabellen 11, 12, 18 und 24`
    : `SECO, Die Lage auf dem Arbeitsmarkt, ${period} – tables 11, 12, 18 and 24 (German)`;

  return (
    <main className="content-page">
      <ContentHeader lang={lang} langSwitch={de ? "/en/swiss-job-market" : "/arbeitsmarkt-schweiz"} />
      <section className="content-hero">
        <div className="content-hero__copy container container--narrow">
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
          <section>
            <h2>{de ? "Was die gesamtschweizerischen Zahlen aussagen" : "What the nationwide figures mean"}</h2>
            <p>{de
              ? `Im ${period} waren ${formatNumber(market.registeredJobSeekers, lang)} Stellensuchende und ${formatNumber(market.reportedVacancies, lang)} offene Stellen bei den RAV registriert. Das entspricht rechnerisch rund ${formatSeekersPerVacancy(lang, market)} Stellensuchenden je gemeldeter Stelle.`
              : `In ${period}, ${formatNumber(market.registeredJobSeekers, lang)} job seekers and ${formatNumber(market.reportedVacancies, lang)} vacancies were registered with the RAV. This gives a calculated ratio of roughly ${formatSeekersPerVacancy(lang, market)} job seekers per reported vacancy.`}</p>
            <p>{de
              ? `Die offenen Stellen umfassen ${formatNumber(market.reportedVacanciesAbroad, lang)} Stellen im grenznahen Ausland. Das Verhältnis ist keine Bewerbungszahl: Es zeigt weder, wie viele Personen sich auf eine einzelne Stelle bewerben, noch wie gross der Wettbewerb in einer bestimmten Branche ist.`
              : `Reported vacancies include ${formatNumber(market.reportedVacanciesAbroad, lang)} positions in neighbouring countries close to the Swiss border. This ratio is not an application count: it shows neither how many people apply for an individual job nor the level of competition in a particular industry.`}</p>
          </section>
          <section>
            <h2>{de ? "IT-Kennzahlen richtig einordnen" : "How to interpret the IT figures"}</h2>
            <p>{de
              ? `Die SECO weist die Arbeitslosenquote für ${sector} (${market.itSectorCode}) nach dem Wirtschaftszweig des letzten Arbeitgebers aus. Sie beschreibt damit die frühere Branche der registrierten Arbeitslosen, nicht zwingend die Branche, in der sie sich jetzt bewerben.`
              : `SECO reports the unemployment rate for ${sector} (${market.itSectorCode}) by the economic sector of the last employer. It therefore describes the former industry of registered unemployed people, not necessarily the industry in which they are now applying.`}</p>
            <p>{de
              ? "Der Monatsreport enthält keine separaten offenen Stellen für die Informatik. Deshalb lässt sich aus ihm kein belastbares IT-spezifisches Verhältnis von Stellensuchenden zu offenen Stellen berechnen."
              : "The monthly report does not provide separate IT vacancy figures. It therefore does not support a reliable IT-specific ratio of job seekers to reported vacancies."}</p>
          </section>
          <section>
            <h2>{de ? "Quelle und automatische Aktualisierung" : "Source and automatic updates"}</h2>
            <p>{de
              ? "Die Werte stammen aus dem jeweils neuesten verlinkten SECO-Monatsreport. Die Website prüft die Quelle regelmässig; bei einem technischen Abruffehler bleiben die letzten erfolgreich ausgelesenen Werte sichtbar."
              : "Figures come from the latest linked SECO monthly report. The website checks the source regularly; if a technical update fails, the last successfully retrieved figures remain visible."}</p>
            <ul className="content-sources">
              <li><a href={market.source} target="_blank" rel="noopener noreferrer">{sourceLabel}</a></li>
              <li><a href={secoReportsPage} target="_blank" rel="noopener noreferrer">{de ? "SECO – alle Monatsreports und Veröffentlichungskalender" : "SECO – all monthly reports and publication calendar"}</a></li>
            </ul>
          </section>
          <aside className="content-cta">
            <h2>{de ? "Ihre Bewerbung soll zum Schweizer Arbeitsmarkt passen?" : "Want your application to fit the Swiss job market?"}</h2>
            <p>{de ? "Wir überarbeiten Lebenslauf und Motivationsschreiben persönlich – auf Ihre Zielbranche und Wunschstelle zugeschnitten." : "We personally revise your CV and cover letter, tailored to your target industry and desired role."}</p>
            <a className="button button--primary" href={contact}>{de ? "Kontakt aufnehmen" : "Get in touch"}<ArrowRight /></a>
          </aside>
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
