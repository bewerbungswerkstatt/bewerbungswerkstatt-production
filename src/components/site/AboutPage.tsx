import { Link } from "@tanstack/react-router";
import { SiteBreadcrumbs } from "@/components/site/SiteBreadcrumbs";
import { ArrowRight } from "lucide-react";
import type { Lang } from "@/lib/home-content";
import { aboutContent } from "@/lib/about-content";
import { ContentHeader } from "@/components/site/ContentHeader";
import { SiteFooter } from "@/components/site/SiteFooter";

export function AboutPage({ lang }: { lang: Lang }) {
  const de = lang === "de";
  const c = aboutContent[lang];

  return (
    <main className="content-page about-page">
      <ContentHeader lang={lang} langSwitch={de ? "/en/about-us" : "/ueber-uns"} aboutCurrent />
      <section className="content-hero">
        <div className="content-hero__copy container container--narrow">
          <SiteBreadcrumbs lang={lang} path={de ? "/ueber-uns" : "/en/about-us"} label={de ? "Über uns" : "About us"} />
          <p className="eyebrow">{c.eyebrow}</p>
          <h1>{c.h1}</h1>
          <p className="hero-lead">{c.intro}</p>
        </div>
      </section>
      <article className="content-body section-white">
        <div className="container container--narrow">
          <section>
            <h2>{c.introTitle}</h2>
            {c.introParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </section>
          <section aria-labelledby="about-people-title">
            <h2 id="about-people-title">{c.peopleTitle}</h2>
            <div className="about-people">
              {c.people.map((person, index) => (
                <article className="expert-row about-person" key={person.name}>
                  <img
                    className={`expert-photo${index === 0 ? " expert-photo--audelia" : ""}`}
                    src={person.image}
                    alt={person.name}
                  />
                  <div>
                    <h3>{person.name}</h3>
                    <p className="expert-role">{person.role}</p>
                    <p>{person.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
          <section>
            <h2>{c.principlesTitle}</h2>
            <div className="about-principles">
              {c.principles.map((principle) => (
                <section key={principle.title}>
                  <h3>{principle.title}</h3>
                  <p>{principle.text}</p>
                </section>
              ))}
            </div>
          </section>
          <section>
            <h2>{c.goalTitle}</h2>
            {c.goalParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </section>
          <aside className="content-cta">
            <h2>{c.ctaTitle}</h2>
            <p>{c.ctaText}</p>
            <Link className="button button--primary" to={de ? "/" : "/en"} hash={de ? "kontakt" : "contact"}>{c.ctaButton} <ArrowRight /></Link>
          </aside>
        </div>
      </article>
      <SiteFooter lang={lang} />
    </main>
  );
}
