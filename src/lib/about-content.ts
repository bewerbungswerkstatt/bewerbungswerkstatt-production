import type { Lang } from "@/lib/home-content";
import { SHARE_IMAGE_URL } from "@/lib/share-image";
import audeliaAsset from "@/assets/audelia-studio.jpg.asset.json";
import danielAsset from "@/assets/daniel-studio.jpg.asset.json";

const SITE = "https://www.bewerbungswerkstatt.ch";

export type AboutContent = {
  eyebrow: string;
  h1: string;
  introTitle: string;
  introParagraphs: string[];
  peopleTitle: string;
  people: Array<{ name: string; role: string; text: string; image: string }>;
  principlesTitle: string;
  principles: Array<{ title: string; text: string }>;
  goalTitle: string;
  goalParagraphs: string[];
  ctaTitle: string;
  ctaText: string;
  ctaButton: string;
  title: string;
  description: string;
};

export const aboutContent: Record<Lang, AboutContent> = {
  de: {
    eyebrow: "Über uns",
    h1: "Die Menschen hinter der Bewerbungswerkstatt",
    introTitle: "Persönlich statt standardisiert.",
    introParagraphs: [
      "Wir wissen aus eigener Erfahrung, wie frustrierend die Stellensuche sein kann. Gerade deshalb ist es uns wichtig, dass eine Bewerbung nicht einfach gut aussieht, sondern die tatsächlichen Erfahrungen und Stärken eines Menschen sichtbar macht.",
      "Die Bewerbungswerkstatt entstand aus unserer Freude am Schreiben von Bewerbungen. Was mit der Unterstützung von Freunden und Bekannten begann, entwickelte sich durch persönliche Weiterempfehlungen zu unserem heutigen Angebot.",
    ],
    peopleTitle: "Wer wir sind",
    people: [
      {
        name: "Audelia Babbev-Pittet",
        role: "Bewerbungsspezialistin für Finance, Versicherungen & Backoffice",
        text: "Audelia bringt langjährige Berufserfahrung aus dem Finanzbereich mit und war an Rekrutierungsprozessen beteiligt. Sie übernimmt den grössten Teil unserer Bewerbungsberatung und erstellt individuelle Lebensläufe und Motivationsschreiben. Zudem ist sie Bewerbungscoach für Oberstufenschüler und unterstützt Schulklassen bei der Lehrstellensuche.",
        image: audeliaAsset.url,
      },
      {
        name: "Daniel Babbev",
        role: "Bewerbungsspezialist für IT & Tech",
        text: "Daniel ist Softwareingenieur mit über zehn Jahren Berufserfahrung und eigener Rekrutierungserfahrung. Besonders bei technischen Bewerbungen bringt er sein Fachwissen ein und achtet darauf, dass Kenntnisse, Projekte und Verantwortlichkeiten verständlich dargestellt werden.",
        image: danielAsset.url,
      },
    ],
    principlesTitle: "Was uns auszeichnet",
    principles: [
      { title: "Wir hören zuerst zu.", text: "Jede Zusammenarbeit beginnt mit einem persönlichen Gespräch. Wir möchten verstehen, wer Sie sind, was Sie können und welche beruflichen Ziele Sie verfolgen." },
      { title: "Wir beschäftigen uns mit Ihrer Wunschstelle.", text: "Wir analysieren die Stellenausschreibung und das Unternehmen, damit Ihre Bewerbung nicht nur zu Ihnen, sondern auch zur angestrebten Position passt." },
      { title: "Wir schreiben selbst.", text: "Unsere Bewerbungstexte lassen wir nicht von KI generieren. Wir legen Wert auf persönliche Formulierungen, authentische Inhalte und die Schweizer Bewerbungsstandards – von einer klaren Gestaltung bis zur korrekten Schweizer Rechtschreibung." },
      { title: "Wir arbeiten nach dem Vier-Augen-Prinzip.", text: "Wir besprechen Bewerbungsunterlagen gemeinsam und lesen sie gegenseitig gegen. Unterschiedliche Perspektiven helfen uns, wichtige Details zu erkennen." },
    ],
    goalTitle: "Unser Ziel",
    goalParagraphs: [
      "Wir freuen uns besonders, wenn uns Kunden berichten, dass sie zu Vorstellungsgesprächen eingeladen wurden.",
      "Eine Einladung können wir nicht garantieren. Aber wir können dafür sorgen, dass Ihre Bewerbung sorgfältig ausgearbeitet ist und Ihre beruflichen Stärken überzeugend vermittelt.",
    ],
    ctaTitle: "Möchten Sie uns kennenlernen?",
    ctaText: "In einem kostenlosen und unverbindlichen Erstkontakt besprechen wir Ihr Anliegen und schauen gemeinsam, welche Unterstützung sinnvoll ist.",
    ctaButton: "Jetzt Kontakt aufnehmen",
    title: "Über uns | Bewerbungsexperten der Bewerbungswerkstatt",
    description: "Lernen Sie Audelia Babbev-Pittet und Daniel Babbev kennen: persönliche Bewerbungsberatung, Branchenerfahrung und sorgfältige Unterlagen für die Schweiz.",
  },
  en: {
    eyebrow: "About us",
    h1: "The people behind Bewerbungswerkstatt",
    introTitle: "Personal rather than standardised.",
    introParagraphs: [
      "We know from our own experience how frustrating looking for a job can be. That is why we believe an application should do more than simply look good: it should make a person's actual experience and strengths visible.",
      "Bewerbungswerkstatt grew out of our enjoyment of writing job applications. What began with supporting friends and acquaintances developed through personal recommendations into the service we offer today.",
    ],
    peopleTitle: "Who we are",
    people: [
      {
        name: "Audelia Babbev-Pittet",
        role: "Application specialist for finance, insurance & back office",
        text: "Audelia brings many years of professional experience in the financial sector and has been involved in recruitment processes. She handles the majority of our application consulting and creates individual CVs and cover letters. She is also an application coach for lower-secondary school pupils and supports school classes with their apprenticeship search.",
        image: audeliaAsset.url,
      },
      {
        name: "Daniel Babbev",
        role: "Application specialist for IT & tech",
        text: "Daniel is a software engineer with more than ten years of professional experience and first-hand recruitment experience. He contributes his specialist knowledge particularly to technical applications, ensuring that skills, projects and responsibilities are presented clearly.",
        image: danielAsset.url,
      },
    ],
    principlesTitle: "What sets us apart",
    principles: [
      { title: "We listen first.", text: "Every collaboration begins with a personal conversation. We want to understand who you are, what you can do and which professional goals you are pursuing." },
      { title: "We take a close look at your desired role.", text: "We analyse the job advertisement and the company so that your application suits both you and the position you are aiming for." },
      { title: "We write everything ourselves.", text: "We do not use AI to generate our application texts. We value personal wording, authentic content and Swiss application standards – from a clear layout to correct Swiss German spelling conventions." },
      { title: "We use a four-eyes review process.", text: "We discuss application documents together and proofread each other's work. Different perspectives help us identify important details." },
    ],
    goalTitle: "Our goal",
    goalParagraphs: [
      "We are especially delighted when clients tell us that they have been invited to a job interview.",
      "We cannot guarantee an invitation. But we can make sure that your application is carefully prepared and communicates your professional strengths convincingly.",
    ],
    ctaTitle: "Would you like to get to know us?",
    ctaText: "In a free and non-binding initial consultation, we discuss your situation and consider together which kind of support would be useful.",
    ctaButton: "Get in touch",
    title: "About Us | Swiss Application Experts at Bewerbungswerkstatt",
    description: "Meet Audelia Babbev-Pittet and Daniel Babbev: personal application consulting, industry experience and carefully written documents for the Swiss job market.",
  },
};

export function aboutHead(lang: Lang) {
  const c = aboutContent[lang];
  const path = lang === "de" ? "/ueber-uns" : "/en/about-us";
  const self = SITE + path;
  return {
    meta: [
      { title: c.title },
      { name: "description", content: c.description },
      { property: "og:title", content: c.title },
      { property: "og:description", content: c.description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: self },
      { property: "og:locale", content: lang === "de" ? "de_CH" : "en_GB" },
      { property: "og:image", content: SHARE_IMAGE_URL },
      { name: "twitter:image", content: SHARE_IMAGE_URL },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: self },
      { rel: "alternate", hrefLang: "de-CH", href: SITE + "/ueber-uns" },
      { rel: "alternate", hrefLang: "en", href: SITE + "/en/about-us" },
      { rel: "alternate", hrefLang: "x-default", href: SITE + "/ueber-uns" },
    ],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "AboutPage",
        "@id": self,
        url: self,
        name: c.title,
        description: c.description,
        inLanguage: lang === "de" ? "de-CH" : "en",
        mainEntity: {
          "@type": "ProfessionalService",
          "@id": SITE + "/#business",
          name: "Bewerbungswerkstatt",
          employee: c.people.map((person) => ({
            "@type": "Person",
            name: person.name,
            jobTitle: person.role,
            image: SITE + person.image,
          })),
        },
      }),
    }],
  };
}
