import { Link } from "@tanstack/react-router";
import { applicationPositioning, type Lang } from "@/lib/home-content";
import { Globe } from "lucide-react";
import { pagesByLang } from "@/lib/seo-pages";

export function SiteFooter({ lang }: { lang: Lang }) {
  const pages = pagesByLang(lang);
  return (
    <footer className="site-footer">
      <p className="footer-positioning">{applicationPositioning[lang]}</p>
      <nav className="footer-links" aria-label={lang === "de" ? "Weitere Seiten" : "More pages"}>
        <Link to={lang === "de" ? "/" : "/en"}>{lang === "de" ? "Startseite" : "Home"}</Link>
        <Link to={lang === "de" ? "/ueber-uns" : "/en/about-us"}>{lang === "de" ? "Über uns" : "About us"}</Link>
        <Link to={lang === "de" ? "/ratgeber" : "/en/guide"}>{lang === "de" ? "Ratgeber" : "Guides"}</Link>
        {pages.map((p) => <Link to={p.path} key={p.path}>{p.navLabel}</Link>)}
        <Link className="language-link" to={lang === "de" ? "/en" : "/"} aria-label={lang === "de" ? "English version" : "Deutsche Version"} hrefLang={lang === "de" ? "en" : "de"}><Globe aria-hidden="true" />{lang === "de" ? "EN" : "DE"}</Link>
      </nav>
      <p>© 2026 Digital Trust Solutions GmbH</p>
    </footer>
  );
}
