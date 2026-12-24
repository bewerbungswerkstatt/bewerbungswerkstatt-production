import type { Lang } from "@/lib/home-content";
import { seoPages } from "@/lib/seo-pages";
import { SHARE_IMAGE_URL } from "@/lib/share-image";

export const guidesContent = {
  de: {
    title: "Ratgeber für Ihre Bewerbung in der Schweiz",
    intro: "Tipps zu Lebenslauf, Bewerbungsunterlagen und Stellensuche – für Schweizer sowie Bewerber aus dem Ausland.",
    cards: [
      { page: seoPages.interviewDe, category: "Vorstellungsgespräch", title: "Keine Einladung zum Vorstellungsgespräch?", text: "Sieben Punkte zu Stellenwahl, Lebenslauf und Bewerbungsunterlagen prüfen – mit Checkliste und Antworten auf häufige Fragen." },
      { page: seoPages.atsDe, category: "ATS & KI", title: "ATS und KI im Bewerbungsprozess", text: "Wie Bewerbungssoftware Ihren Lebenslauf liest – und worauf es bei Layout, Keywords und Dateiformat ankommt." },
      { page: seoPages.cvFehlerDe, category: "Lebenslauf", title: "Lebenslauf Schweiz: 7 typische Fehler", text: "Häufige Schwachstellen erkennen und Ihren Lebenslauf gezielt verbessern." },
      { page: seoPages.motivationDe, category: "Motivationsschreiben", title: "Motivationsschreiben Schweiz: Worauf es wirklich ankommt", text: "Einstieg, Struktur, Stärken und typische Fehler für ein überzeugendes Schreiben." },
      { page: seoPages.zeugnisDe, category: "Arbeitszeugnis", title: "Arbeitszeugnis Schweiz", text: "Inhalte prüfen, Formulierungen einordnen und wissen, wann eine Berichtigung sinnvoll ist." },
      { page: seoPages.guideDe, category: "Bewerbungsdossier", title: "Bewerben in der Schweiz", text: "Lebenslauf, Motivationsschreiben, Arbeitszeugnisse und Nachweise richtig zusammenstellen." },
      { page: seoPages.zuzugDe, category: "Bewerben aus dem Ausland", title: "Aus Deutschland oder Österreich bewerben", text: "Lebenslauf, Sprache, Zeugnisse, Arbeitsbewilligung und Umzug gut vorbereiten." },
    ],
  },
  en: {
    title: "Guides to applying for jobs in Switzerland",
    intro: "Practical advice on CVs, application documents and job searching – for Swiss applicants and people applying from abroad.",
    cards: [
      { page: seoPages.interviewEn, category: "Job interviews", title: "No Interview Invitations?", text: "Seven practical checks for your job search, CV and application documents – with a checklist and frequently asked questions." },
      { page: seoPages.atsEn, category: "ATS & AI", title: "ATS and AI in Swiss Job Applications", text: "How recruitment software reads your CV – and what matters for layouts, keywords and file formats." },
      { page: seoPages.cvFehlerEn, category: "CVs", title: "CV in Switzerland: 7 Common Mistakes", text: "Identify common weaknesses and improve your CV with practical advice and a checklist." },
      { page: seoPages.motivationEn, category: "Cover letters", title: "Cover Letter in Switzerland: What Really Matters", text: "Introductions, structure, relevant strengths and common mistakes – with a practical checklist." },
      { page: seoPages.zeugnisEn, category: "Reference letters", title: "Swiss Employment Reference Letter", text: "Check the content, understand the wording and know when to request a correction." },
      { page: seoPages.guideEn, category: "Application dossier", title: "Applying for jobs in Switzerland", text: "Prepare your CV, cover letter, references and certificates for Swiss employers." },
      { page: seoPages.zuzugEn, category: "Applying from abroad", title: "Applying from Germany or Austria", text: "CV conventions, references, work permits and relocation planning for Switzerland." },
    ],
  },
};

export function guidesHead(lang: Lang) {
  const base = "https://www.bewerbungswerkstatt.ch";
  const path = lang === "de" ? "/ratgeber" : "/en/guide";
  const title = lang === "de"
    ? "Bewerbungsratgeber Schweiz | Bewerbungswerkstatt"
    : "Swiss Job Application Guides | Bewerbungswerkstatt";
  const description = lang === "de"
    ? "Ratgeber zu Lebenslauf, Motivationsschreiben, Arbeitszeugnis und Stellensuche in der Schweiz – für Schweizer Bewerber und Menschen aus dem Ausland."
    : "Swiss job application guides: practical tips on CVs, cover letters, reference letters and job searching for Swiss applicants and people applying from abroad.";
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: base + path },
      { property: "og:image", content: SHARE_IMAGE_URL },
      { name: "twitter:image", content: SHARE_IMAGE_URL },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify({
      "@context": "https://schema.org", "@type": "CollectionPage",
      "@id": base + path, url: base + path, name: title, description,
      inLanguage: lang === "de" ? "de-CH" : "en",
    }) }],
    links: [
      { rel: "canonical", href: base + path },
      { rel: "alternate", hrefLang: "de-CH", href: base + "/ratgeber" },
      { rel: "alternate", hrefLang: "en", href: base + "/en/guide" },
      { rel: "alternate", hrefLang: "x-default", href: base + "/ratgeber" },
    ],
  };
}