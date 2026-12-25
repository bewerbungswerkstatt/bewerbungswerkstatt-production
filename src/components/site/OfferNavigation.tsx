import { ChevronDown } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import type { Lang } from "@/lib/home-content";

const offers = {
  de: [
    ["/lebenslauf-pruefen-lassen", "Persönlicher CV-Check"],
    ["/bewerbung-schreiben-lassen", "Bewerbungsdossier"],
    ["/lebenslauf-schreiben-lassen", "Lebenslauf erstellen"],
    ["/motivationsschreiben-schreiben-lassen", "Motivationsschreiben"],
    ["/bewerbungstraining-schulklassen", "Schüler & Schulklassen"],
  ],
  en: [
    ["/en/cv-review-switzerland", "Personal CV review"],
    ["/en/job-application-switzerland", "Job application package"],
    ["/en/swiss-cv-writing", "CV writing"],
    ["/en/cover-letter-switzerland", "Cover letter"],
    ["/bewerbungstraining-schulklassen", "School training (German)"],
  ],
} as const;

export function OfferNavigation({ lang, mobile = false, tabIndex = 0, onNavigate }: {
  lang: Lang;
  mobile?: boolean;
  tabIndex?: number;
  onNavigate?: () => void;
}) {
  const title = lang === "de" ? "Angebot" : "Services";
  const home = lang === "de" ? "/" : "/en";
  const hash = lang === "de" ? "angebot" : "services";

  if (mobile) return (
    <div className="offer-mobile">
      <Link className="offer-mobile__title" to={home} hash={hash} onClick={onNavigate}>{title}</Link>
      <div className="offer-mobile__links">
        {offers[lang].map(([to, label]) => <Link to={to} key={to} onClick={onNavigate}>{label}</Link>)}
      </div>
    </div>
  );

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="offer-trigger" tabIndex={tabIndex}>
        {title}<ChevronDown aria-hidden="true" />
      </DropdownMenuTrigger>
      <DropdownMenuContent className="offer-dropdown" align="start" sideOffset={12}>
        <DropdownMenuItem asChild>
          <Link to={home} hash={hash}>{lang === "de" ? "Angebot im Überblick" : "Services overview"}</Link>
        </DropdownMenuItem>
        {offers[lang].map(([to, label]) => (
          <DropdownMenuItem asChild key={to}><Link to={to}>{label}</Link></DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}