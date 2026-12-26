import { SiteBreadcrumbs } from "@/components/site/SiteBreadcrumbs";
import { ArrowRight, Check } from "lucide-react";
import { Link } from "@tanstack/react-router";
import type { SeoPage } from "@/lib/seo-pages";
import { pagesByLang } from "@/lib/seo-pages";
import { ContentHeader } from "@/components/site/ContentHeader";
import { SiteFooter } from "@/components/site/SiteFooter";

export function ContentPage({ page }: { page: SeoPage }) {
  const de = page.lang === "de";
  const related = pagesByLang(page.lang).filter((p) => p.path !== page.path);
  return (
    <main className="content-page">
      <ContentHeader lang={page.lang} langSwitch={page.noEnAlternate ? null : page.alternate} />
      <section className="content-hero">
        <div className="content-hero__copy container container--narrow">
          <SiteBreadcrumbs lang={page.lang} path={page.path} label={page.navLabel} />
          <p className="eyebrow">{page.eyebrow}</p>
          <h1>{page.h1}</h1>
          <p className="hero-lead">{page.intro}</p>
          {page.introParagraphs?.map((paragraph) => <p className="hero-lead" key={paragraph}>{paragraph}</p>)}
          {page.heroCta ? <Link className="button button--primary" to={de ? "/" : "/en"} hash={de ? "kontakt" : "contact"}>{page.heroCta} <ArrowRight /></Link> : null}
        </div>
      </section>
      <article className="content-body section-white">
        <div className="container container--narrow">
          {page.sections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              {s.paragraphs.map((p) => <p key={p}>{p}</p>)}
              {s.subsections?.map((sub) => (
                <div key={sub.title}>
                  <h3>{sub.title}</h3>
                  {sub.paragraphs?.map((p) => <p key={p}>{p}</p>)}
                  {sub.list ? <ul>{sub.list.map((li) => <li key={li}><Check />{li}</li>)}</ul> : null}
                </div>
              ))}
              {s.examples?.map((ex) => (
                <div className="content-example" key={ex.label}>
                  <p className="content-example__label">{ex.label}</p>
                  {ex.lines.map((line) => <p key={line}>{line}</p>)}
                </div>
              ))}
              {s.list ? <ul>{s.list.map((li) => <li key={li}><Check />{li}</li>)}</ul> : null}
              {s.checklist ? (
                <ul className="content-checklist">
                  {s.checklist.map((item) => <li key={item}><span className="content-checklist__box" aria-hidden="true" />{item}</li>)}
                </ul>
              ) : null}
              {s.links?.map((link) => <p key={link.to}>{link.before}<Link className="contextual-link" to={link.to}>{link.text}</Link>{link.after}</p>)}
              {s.sources ? (
                <ul className="content-sources">
                  {s.sources.map((src) => (
                    <li key={src.href}>
                      {src.href.startsWith("/") ? (
                        <Link to={src.href}>{src.label}</Link>
                      ) : (
                        <a href={src.href} target="_blank" rel="noopener noreferrer">{src.label}</a>
                      )}
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
          {page.faq ? (
            <section className="content-faq">
              <h2>{page.faqTitle ?? (de ? "Häufige Fragen" : "Frequently asked questions")}</h2>
              {page.faq.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  {f.a.split("\n\n").map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </details>
              ))}
            </section>
          ) : null}
          <aside className="content-cta">
            <h2>{page.ctaTitle}</h2>
            <p>{page.ctaText}</p>
            {page.ctaParagraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {page.ctaLink ? <p>{page.ctaLink.before}<Link className="contextual-link" to={page.ctaLink.to}>{page.ctaLink.text}</Link>{page.ctaLink.after}</p> : null}
            <Link className="button button--primary" to={de ? "/" : "/en"} hash={de ? "kontakt" : "contact"}>{page.ctaButton ?? (de ? "Kontakt aufnehmen" : "Get in touch")} <ArrowRight /></Link>
          </aside>
          {page.furtherInformation ? (
            <section>
              <h2>{page.furtherInformation.heading}</h2>
              {page.furtherInformation.links?.map((link) => <p key={link.to}>{link.before}<Link className="contextual-link" to={link.to}>{link.text}</Link>{link.after}</p>)}
            </section>
          ) : null}
          <nav className="content-related" aria-label={de ? "Weitere Themen" : "Related topics"}>
            <h2>{de ? "Weitere Themen" : "Related topics"}</h2>
            <div>{related.map((p) => <Link to={p.path} key={p.path}>{p.navLabel} <ArrowRight /></Link>)}</div>
          </nav>
        </div>
      </article>
      <SiteFooter lang={page.lang} />
    </main>
  );
}
