import { consultationPrices } from "@/lib/verified-facts";
import { SHARE_IMAGE_URL } from "@/lib/share-image";
import type { Lang } from "@/lib/home-content";

const copy = {
  de: {
    title: "Bewerbung & Lebenslauf schreiben lassen in der Schweiz",
    description: "Lebenslauf und Bewerbung schreiben lassen: persönliche Beratung in der Schweiz für IT, Finance und Backoffice. Gratis Erstkontakt, auf Deutsch und Englisch.",
  },
  en: {
    title: "Swiss CV Writing & Job Applications | Bewerbungswerkstatt",
    description: "Personal CV consulting and convincing cover letters for the Swiss job market – for professionals in tech, finance and back office. In English or German.",
  },
};

export function homeHead(lang: Lang) {
  const c = copy[lang];
  const path = lang === "de" ? "https://www.bewerbungswerkstatt.ch/" : "https://www.bewerbungswerkstatt.ch/en";
  return {
    meta: [
      { title: c.title },
      { name: "description", content: c.description },
      { property: "og:title", content: c.title },
      { property: "og:description", content: c.description },
      { property: "og:url", content: path },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: lang === "de" ? "de_CH" : "en_GB" },
      { property: "og:image", content: SHARE_IMAGE_URL },
      { name: "twitter:image", content: SHARE_IMAGE_URL },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: path },
      { rel: "alternate", hrefLang: "de-CH", href: "https://www.bewerbungswerkstatt.ch/" },
      { rel: "alternate", hrefLang: "en", href: "https://www.bewerbungswerkstatt.ch/en" },
      { rel: "alternate", hrefLang: "x-default", href: "https://www.bewerbungswerkstatt.ch/" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          "@id": "https://www.bewerbungswerkstatt.ch/#business",
          url: "https://www.bewerbungswerkstatt.ch/",
          name: "Bewerbungswerkstatt",
          description: c.description,
          email: "audelia@bewerbungswerkstatt.ch",
          areaServed: "CH",
          availableLanguage: ["de", "en"],
          priceRange: `CHF ${consultationPrices.editingPerHour}–${consultationPrices.comprehensiveAnalysis}`,
          address: { "@type": "PostalAddress", postalCode: "6418", addressLocality: "Rothenthurm", addressCountry: "CH" },
        }),
      },
    ],
  };
}
