import { useEffect, useState } from "react";
import { Globe, Menu, X } from "lucide-react";
import { Link } from "@tanstack/react-router";
import type { Lang } from "@/lib/home-content";
import { OfferNavigation } from "@/components/site/OfferNavigation";

type ContentHeaderProps = {
  lang: Lang;
  /** Ziel des Sprachwechsels; null blendet den Wechsel aus. */
  langSwitch: string | null;
  guidesCurrent?: boolean;
  aboutCurrent?: boolean;
};

export function ContentHeader({ lang, langSwitch, guidesCurrent = false, aboutCurrent = false }: ContentHeaderProps) {
  const de = lang === "de";
  const home = de ? "/" : "/en";
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.body.classList.add("menu-open");
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.classList.remove("menu-open");
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  const aboutLink = de ? (
    <Link to="/ueber-uns" {...(aboutCurrent ? { "aria-current": "page" as const } : {})}>Über uns</Link>
  ) : (
    <Link to="/en/about-us" {...(aboutCurrent ? { "aria-current": "page" as const } : {})}>About us</Link>
  );
  const guidesLink = de ? (
    <Link to="/ratgeber" {...(guidesCurrent ? { "aria-current": "page" as const } : {})}>Ratgeber</Link>
  ) : (
    <Link to="/en/guide" {...(guidesCurrent ? { "aria-current": "page" as const } : {})}>Guides</Link>
  );
  const langLink = langSwitch ? (
    <Link to={langSwitch} hrefLang={de ? "en" : "de"} aria-label={de ? "English version" : "Deutsche Version"} className="lang-switch language-link">
      <Globe aria-hidden="true" />{de ? "EN" : "DE"}
    </Link>
  ) : null;

  return (
    <>
      <div className="content-header-bar">
      <header className="content-header">
        <Link to={home} aria-label="Bewerbungswerkstatt"><img className="brand-logo" src="/images/logo_darkmode.png" alt="Bewerbungswerkstatt" /></Link>
        <div className="content-header__actions">
          <nav aria-label="Navigation">
            <Link to={home}>{de ? "Startseite" : "Home"}</Link>
            <OfferNavigation lang={lang} />
            {aboutLink}
            {guidesLink}
            {langLink}
          </nav>
          <Link className="button button--primary" to={de ? "/" : "/en"} hash={de ? "kontakt" : "contact"}>{de ? "Kontakt aufnehmen" : "Get in touch"}</Link>
          <button
            className="menu-toggle"
            type="button"
            aria-label={de ? "Menü öffnen" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(true)}
          >
            <Menu />
          </button>
        </div>
      </header>
      </div>
      <div className={`menu-overlay ${menuOpen ? "menu-overlay--open" : ""}`} aria-hidden={!menuOpen}>
        <button className="menu-backdrop" type="button" aria-label={de ? "Menü schliessen" : "Close menu"} onClick={() => setMenuOpen(false)} />
        <aside className="mobile-menu" id="mobile-menu" aria-label={de ? "Mobile Navigation" : "Mobile navigation"}>
          <button className="menu-close" type="button" aria-label={de ? "Menü schliessen" : "Close menu"} onClick={() => setMenuOpen(false)}><X /></button>
          <nav>
            <Link to={home} onClick={() => setMenuOpen(false)}>{de ? "Startseite" : "Home"}</Link>
            <OfferNavigation lang={lang} mobile onNavigate={() => setMenuOpen(false)} />
            {de ? (
              <Link to="/ueber-uns" onClick={() => setMenuOpen(false)}>Über uns</Link>
            ) : (
              <Link to="/en/about-us" onClick={() => setMenuOpen(false)}>About us</Link>
            )}
            {de ? (
              <Link to="/ratgeber" onClick={() => setMenuOpen(false)}>Ratgeber</Link>
            ) : (
              <Link to="/en/guide" onClick={() => setMenuOpen(false)}>Guides</Link>
            )}
            {langSwitch ? (
              <Link className="language-link" to={langSwitch} hrefLang={de ? "en" : "de"} aria-label={de ? "English version" : "Deutsche Version"} onClick={() => setMenuOpen(false)}>
                <Globe aria-hidden="true" />{de ? "EN" : "DE"}
              </Link>
            ) : null}
          </nav>
          <Link className="button button--primary button--wide" to={de ? "/" : "/en"} hash={de ? "kontakt" : "contact"} onClick={() => setMenuOpen(false)}>{de ? "Kontakt aufnehmen" : "Get in touch"}</Link>
        </aside>
      </div>
    </>
  );
}
