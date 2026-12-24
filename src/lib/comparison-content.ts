import { homeContent, type Lang } from "./home-content";
import { SHARE_IMAGE_URL } from "./share-image";

const SITE = "https://www.bewerbungswerkstatt.ch";
export const comparisonPaths = { de: "/bewerbung-vergleich", en: "/en/application-comparison" } as const;

export function comparisonHead(lang: Lang) {
  const title = lang === "de" ? "Bewerbung Schweiz: typische Fehler im direkten Vergleich" : "Swiss Job Applications: Common Mistakes Compared";
  const description = lang === "de" ? "Typische Fehler in Lebenslauf und Motivationsschreiben im direkten Vergleich: Entdecken Sie, wie Sie Ihre Bewerbung für die Schweiz gezielt verbessern." : "Compare common mistakes in CVs and cover letters with clear alternatives. Discover how to make your Swiss job application personal, relevant and convincing.";
  const url = SITE + comparisonPaths[lang];
  return {
    meta: [
      { title }, { name: "description", content: description },
      { property: "og:title", content: title }, { property: "og:description", content: description },
      { property: "og:type", content: "website" }, { property: "og:url", content: url },
      { property: "og:image", content: SHARE_IMAGE_URL },
      { name: "twitter:image", content: SHARE_IMAGE_URL },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: url },
      { rel: "alternate", hrefLang: "de-CH", href: SITE + comparisonPaths.de },
      { rel: "alternate", hrefLang: "en", href: SITE + comparisonPaths.en },
      { rel: "alternate", hrefLang: "x-default", href: SITE + comparisonPaths.de },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify({
      "@context": "https://schema.org", "@type": "WebPage", "@id": url, url,
      name: homeContent[lang].compTitle, description, inLanguage: lang === "de" ? "de-CH" : "en",
    }) }],
  };
}
