import { SiteBreadcrumbs } from "@/components/site/SiteBreadcrumbs";
import { ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { ContentHeader } from "./ContentHeader";
import { SiteFooter } from "./SiteFooter";
import { homeContent, type Lang } from "@/lib/home-content";
import { comparisonPaths } from "@/lib/comparison-content";

export function ComparisonPage({ lang }: { lang: Lang }) {
  const t = homeContent[lang];
  return <>
    <ContentHeader lang={lang} langSwitch={comparisonPaths[lang === "de" ? "en" : "de"]} />
    <main>
      <section className="section-dark comparison-page">
        <div className="container">
          <SiteBreadcrumbs lang={lang} path={comparisonPaths[lang]} label={lang === "de" ? "Bewerbungsvergleich" : "Application comparison"} />
          <div className="section-heading section-heading--light"><h1>{t.compTitle}</h1><p>{t.compSub}</p></div>
          <div className="comparisons">
            {t.comparisons.map(([title, issue, answer]) => <article className="comparison-row" key={title}>
              <div><h4>{title}</h4><p>{issue}</p></div><span className="arrow"><ArrowRight /></span><strong>{answer}</strong>
            </article>)}
          </div>
          <div className="section-more"><Link className="button button--outline" to={lang === "de" ? "/" : "/en"}>{lang === "de" ? "Zurück zur Startseite" : "Back to home"}</Link></div>
        </div>
      </section>
    </main>
    <SiteFooter lang={lang} />
  </>;
}
