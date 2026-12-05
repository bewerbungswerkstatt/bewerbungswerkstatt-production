import type { Lang } from "@/lib/home-content";

const SITE = "https://www.bewerbungswerkstatt.ch";

export function labourMarketHead(lang: Lang) {
  const de = lang === "de";
  const title = de
    ? "Arbeitsmarkt Schweiz – aktuelle SECO-Zahlen & IT | Bewerbungswerkstatt"
    : "Swiss job market – latest SECO figures & IT | Bewerbungswerkstatt";
  const description = de
    ? "Aktuelle SECO-Arbeitsmarktzahlen für die Schweiz und die Informatik: Stellensuchende, offene Stellen, Arbeitslosenquote und sachliche Einordnung."
    : "Latest SECO labour market figures for Switzerland and IT: job seekers, reported vacancies, unemployment rate and clear methodology.";
  const path = de ? "/arbeitsmarkt-schweiz" : "/en/swiss-job-market";
  const alternate = de ? "/en/swiss-job-market" : "/arbeitsmarkt-schweiz";
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: SITE + path },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: de ? "de_CH" : "en_GB" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: SITE + path },
      { rel: "alternate", hrefLang: "de-CH", href: SITE + (de ? path : alternate) },
      { rel: "alternate", hrefLang: "en", href: SITE + (de ? alternate : path) },
      { rel: "alternate", hrefLang: "x-default", href: SITE + (de ? path : alternate) },
    ],
  };
}
