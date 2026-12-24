import type { Lang } from "@/lib/home-content";
import { SHARE_IMAGE_URL } from "@/lib/share-image";

const SITE = "https://www.bewerbungswerkstatt.ch";

export function labourMarketHead(lang: Lang) {
  const de = lang === "de";
  const title = de
    ? "Arbeitsmarkt Schweiz: Aktuelle SECO-Zahlen und Informatik"
    : "Swiss Job Market: Latest SECO Figures and IT Employment";
  const description = de
    ? "Aktuelle SECO-Arbeitsmarktzahlen für die Schweiz und die Informatik: Stellensuchende, offene Stellen, Arbeitslosenquote und sachliche Einordnung."
    : "Latest SECO labour market figures for Switzerland and IT: job seekers, reported vacancies and unemployment rates, with clear explanations and sources.";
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
      { property: "og:image", content: SHARE_IMAGE_URL },
      { name: "twitter:image", content: SHARE_IMAGE_URL },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify({
      "@context": "https://schema.org", "@type": "WebPage",
      "@id": SITE + path, url: SITE + path, name: title, description,
      inLanguage: de ? "de-CH" : "en",
    }) }],
    links: [
      { rel: "canonical", href: SITE + path },
      { rel: "alternate", hrefLang: "de-CH", href: SITE + (de ? path : alternate) },
      { rel: "alternate", hrefLang: "en", href: SITE + (de ? alternate : path) },
      { rel: "alternate", hrefLang: "x-default", href: SITE + (de ? path : alternate) },
    ],
  };
}
