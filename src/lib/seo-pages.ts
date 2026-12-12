import { consultationPrices, consultationTerms, expertYears } from "@/lib/verified-facts";
import { cvCheckDe, cvCheckEn } from "./cv-check-content";

const years = expertYears();
import type { LinkProps } from "@tanstack/react-router";
import type { Lang } from "@/lib/home-content";

export type SeoSubsection = { title: string; paragraphs?: string[]; list?: string[] };
export type SeoExample = { label: string; lines: string[] };
export type SeoSource = { label: string; href: string };

export type SeoSection = { heading: string; paragraphs: string[]; list?: string[]; links?: { before: string; text: string; to: NonNullable<LinkProps["to"]>; after: string }[]; subsections?: SeoSubsection[]; examples?: SeoExample[]; checklist?: string[]; sources?: SeoSource[] };

export type SeoFaq = { q: string; a: string };

export type SeoPage = {
  path: string;
  lang: Lang;
  alternate: string;
  navLabel: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string;
  introParagraphs?: string[];
  sections: SeoSection[];
  ctaTitle: string;
  ctaText: string;
  ctaParagraphs?: string[];
  faqTitle?: string;
  furtherInformation?: SeoSection;
  type: "service" | "article";
  faq?: SeoFaq[];
  noEnAlternate?: boolean;
  heroCta?: string;
  ctaButton?: string;
  dates?: { published: string; modified: string };
};

const de = (p: Omit<SeoPage, "lang">): SeoPage => ({ ...p, lang: "de" });
const en = (p: Omit<SeoPage, "lang">): SeoPage => ({ ...p, lang: "en" });

export const seoPages = {
  cvCheckDe,
  cvCheckEn,
  cvDe: de({
    path: "/lebenslauf-schreiben-lassen",
    alternate: "/en/swiss-cv-writing",
    navLabel: "Lebenslauf (CV)",
    type: "service",
    title: "Lebenslauf schreiben lassen: CV-Beratung in der Schweiz",
    description: `Lebenslauf für die Schweiz schreiben lassen: persönliche CV-Beratung, klare Struktur und authentische Texte. CV-Analyse CHF ${consultationPrices.analysis} inkl. MWST, online.`,
    eyebrow: "CV-Beratung Schweiz",
    h1: "Lebenslauf schreiben lassen – ein CV, der in der Schweiz überzeugt",
    intro: "Recruiter entscheiden in wenigen Sekunden, ob sie Ihren Lebenslauf weiterlesen. Wir analysieren Ihren CV persönlich, schärfen Struktur und Kernaussagen und formulieren ihn so, dass er zum Schweizer Arbeitsmarkt passt – authentisch statt generisch.",
    sections: [
      {
        heading: "Was ein guter Schweizer Lebenslauf braucht",
        links: [{"before": "Hinweise zur technischen Lesbarkeit finden Sie im ", "text": "Ratgeber zu ATS und KI im Bewerbungsprozess", "to": "/ratgeber/ats-lebenslauf-schweiz", "after": "."}, {"before": "Welche Unterlagen dazugehören, zeigt unser ", "text": "Ratgeber zum Bewerben in der Schweiz", "to": "/ratgeber/bewerben-in-der-schweiz", "after": "."}, {"before": "Die häufigsten Schwachstellen zeigt unser Ratgeber zu den ", "text": "7 typischen Fehlern im Schweizer Lebenslauf", "to": "/ratgeber/lebenslauf-fehler-schweiz", "after": "."}],
        paragraphs: ["Ein Schweizer CV ist übersichtlich, vollständig und auf die Zielstelle ausgerichtet. Fliesstext wird selten gelesen – entscheidend sind klare Abschnitte und prägnante Stichworte."],
        list: [
          "Eine «Das bringe ich mit»-Übersicht mit Ihren wichtigsten Stärken",
          "Lückenlose, umgekehrt chronologische Berufserfahrung",
          "Ausbildung, Weiterbildungen und Sprachkenntnisse mit Niveau",
          "Ein professionelles Foto, das dem Text zugewandt ist",
          "Eine Länge, die den Recruiter nicht überfordert",
        ],
      },
      {
        heading: "So arbeiten wir",
        links: [{ before: "Wenn Sie ausschliesslich Feedback zu Ihrem bestehenden CV wünschen: ", text: "Lebenslauf persönlich prüfen lassen", to: "/lebenslauf-pruefen-lassen", after: "." }, {"before": "Wenn Sie aus dem Ausland kommen, finden Sie ergänzende ", "text": "Tipps für Bewerbungen aus Deutschland und Österreich", "to": "/ratgeber/bewerben-in-der-schweiz-aus-deutschland", "after": "."}],
        paragraphs: [
          `Im Analysegespräch (CHF ${consultationPrices.analysis} inkl. MWST, bis zu ${consultationTerms.analysisMaxMinutes} Minuten, online) analysieren wir Ihre aktuellen Unterlagen und zeigen die grössten Verbesserungspotenziale. Danach überarbeiten wir Ihren Lebenslauf gemeinsam oder erstellen ihn komplett neu – auf Ihre Zielbranche zugeschnitten.`,
          "Wir sind spezialisiert auf Finance, Versicherungen, Back Office und IT und beraten Sie auf Deutsch oder Englisch.",
        ],
      },
      {
        heading: "Preise",
        paragraphs: [`Analysegespräch: CHF ${consultationPrices.analysis} inkl. MWST. CV-Review & Bearbeitung: CHF ${consultationPrices.editingPerHour} inkl. MWST pro Stunde. Keine versteckten Kosten – und wenn Sie mit dem Analysegespräch nicht zufrieden sind, erhalten Sie den vollen Betrag zurück.`],
      },
    ],
    faq: [{ q: "Was kostet es, den Lebenslauf schreiben zu lassen?", a: `Der Erstkontakt ist kostenlos. Das separate Analysegespräch kostet CHF ${consultationPrices.analysis} inkl. MWST, die weitere Bearbeitung CHF ${consultationPrices.editingPerHour} inkl. MWST pro Stunde.` }, { q: "Findet die Beratung auch online statt?", a: "Ja, alle Gespräche finden online statt – Sie können von überall in der Schweiz oder aus dem Ausland teilnehmen." }],
    ctaTitle: "Bereit für einen besseren Lebenslauf?",
    ctaText: `Der Erstkontakt ist kostenlos und unverbindlich; das separate Analysegespräch kostet CHF ${consultationPrices.analysis} inkl. MWST.`,
  }),
  letterDe: de({
    path: "/motivationsschreiben-schreiben-lassen",
    alternate: "/en/cover-letter-switzerland",
    navLabel: "Motivationsschreiben",
    type: "service",
    title: "Motivationsschreiben schreiben lassen für die Schweiz",
    description: "Motivationsschreiben für die Schweiz schreiben lassen: auf Ihre Wunschstelle zugeschnitten, ohne Floskeln und persönlich formuliert. Beratung auf DE und EN.",
    eyebrow: "Motivationsschreiben",
    h1: "Motivationsschreiben schreiben lassen – zugeschnitten auf Ihre Wunschstelle",
    intro: "«Hiermit bewerbe ich mich…» – so beginnen unzählige Bewerbungen. Wir zeigen Ihnen, wie ein Motivationsschreiben aussieht, das aus der Masse heraussticht: direkt, konkret und in Ihrer eigenen Stimme.",
    sections: [
      {
        heading: "Typische Fehler, die wir vermeiden",
        links: [
          { before: "Weitere sprachliche Unterschiede erklärt der ", text: "Ratgeber für Bewerbungen aus Deutschland und Österreich", to: "/ratgeber/bewerben-in-der-schweiz-aus-deutschland", after: "." },
          { before: "Ausführliche Tipps zu Einstieg, Struktur und typischen Fehlern lesen Sie im ", text: "Ratgeber zum Motivationsschreiben in der Schweiz", to: "/ratgeber/motivationsschreiben-schweiz", after: "." },
        ],
        paragraphs: ["Viele Motivationsschreiben scheitern nicht am Inhalt, sondern an austauschbaren Formulierungen."],
        list: [
          "«Sehr geehrte Damen und Herren» statt einer namentlichen Anrede",
          "Leere Floskeln wie «teamfähig, motiviert und belastbar» ohne Nachweis",
          "Kein Bezug zu den Anforderungen im Stelleninserat",
          "«Mit freundlichen Grüssen,» – in der Schweiz schreibt man «Freundliche Grüsse» ohne Komma",
        ],
      },
      {
        heading: "Unser Vorgehen",
        links: [{"before": "Zum Zusammenspiel von Anschreiben und weiteren Unterlagen lesen Sie unseren ", "text": "Ratgeber zum Schweizer Bewerbungsdossier", "to": "/ratgeber/bewerben-in-der-schweiz", "after": "."}],
        paragraphs: [
          "Wir lesen das Stelleninserat mit Ihnen, finden die passenden Argumente aus Ihrer Laufbahn und formulieren einen Einstieg, der sofort Ihren Mehrwert zeigt. Kein KI-Text von der Stange, sondern ein Schreiben, das nach Ihnen klingt.",
          "Auf Wunsch erstellen wir das Motivationsschreiben auf Deutsch oder Englisch.",
        ],
      },
    ],
    faq: [{ q: "Wie lang sollte ein Motivationsschreiben sein?", a: "In der Regel maximal eine A4-Seite – kurz, konkret und auf die Stelle bezogen." }, { q: "Kann ich das Schreiben für mehrere Stellen verwenden?", a: "Wir erarbeiten eine starke Grundlage, die Sie mit wenig Aufwand an jede Stelle anpassen können." }],
    ctaTitle: "Ihr nächstes Motivationsschreiben soll überzeugen?",
    ctaText: `Der Erstkontakt ist kostenlos und unverbindlich; das separate Analysegespräch kostet CHF ${consultationPrices.analysis} inkl. MWST.`,
  }),
  dossierDe: de({
    path: "/bewerbung-schreiben-lassen",
    alternate: "/en/job-application-switzerland",
    navLabel: "Bewerbungsdossier",
    type: "service",
    title: "Bewerbung schreiben lassen: Bewerbungscoach Schweiz",
    description: "Komplette Bewerbung schreiben lassen: Lebenslauf und Motivationsschreiben neu erstellt oder überarbeitet, von Bewerbungscoaches aus der Deutschschweiz.",
    eyebrow: "Bewerbungsservice",
    h1: "Bewerbung schreiben lassen – Ihr komplettes Dossier vom Bewerbungscoach",
    intro: "Sie möchten Ihre Bewerbungsunterlagen von Grund auf erneuern? Wir überarbeiten oder erstellen Ihr ganzes Dossier – Lebenslauf und Motivationsschreiben – und achten dabei auf jedes Wort.",
    sections: [
      {
        heading: "Was Ihr Dossier umfasst",
        links: [{"before": "Wie Sie die Beilagen einordnen, erklärt unser ", "text": "Ratgeber zu Arbeitszeugnissen in der Schweiz", "to": "/ratgeber/arbeitszeugnis-schweiz", "after": "."}],
        paragraphs: ["Ein Schweizer Bewerbungsdossier ist mehr als ein CV. Wir sorgen dafür, dass alle Teile zusammenpassen und eine klare Geschichte erzählen."],
        list: ["Lebenslauf mit klarer Struktur und Kernkompetenzen", "Auf die Stelle zugeschnittenes Motivationsschreiben", "Hinweise zur Zusammenstellung von Arbeitszeugnissen und Diplomen", "Laufende Anpassungen und Feedback für weitere Bewerbungen"],
      },
      {
        heading: "Für wen wir arbeiten",
        links: [{"before": "Für den Wechsel aus dem Ausland helfen unsere ", "text": "Tipps zum Bewerben in der Schweiz", "to": "/ratgeber/bewerben-in-der-schweiz", "after": "."}],
        paragraphs: [`Wir begleiten Professionals in Tech, Finance, Versicherungen und Back Office – vom Berufseinstieg bis zur erfahrenen Fachkraft. Audelia Babbev-Pittet hat über ${years.audelia} Jahre Erfahrung in der Beratung von Stellensuchenden, Daniel Babbev ist Softwareingenieur mit über ${years.daniel} Jahren Erfahrung.`],
      },
      {
        heading: "Preise",
        paragraphs: [`Analysegespräch für CHF ${consultationPrices.analysis} inkl. MWST, danach CHF ${consultationPrices.editingPerHour} inkl. MWST pro Stunde für die Bearbeitung. Vollständig online, schweizweit.`],
      },
    ],
    ctaTitle: "Bereit für Ihr neues Bewerbungsdossier?",
    ctaText: "Erzählen Sie uns von Ihrer Wunschstelle.",
  }),
  guideDe: de({
    path: "/ratgeber/bewerben-in-der-schweiz",
    alternate: "/en/guide/applying-for-jobs-in-switzerland",
    navLabel: "Ratgeber: Bewerben in der Schweiz",
    type: "article",
    title: "Bewerben in der Schweiz: Dossier und Tipps für Zuzügler",
    description: "Bewerben in der Schweiz: Welche Unterlagen ins Dossier gehören, wie ein Schweizer Lebenslauf aussieht und worauf Bewerbende aus dem Ausland achten sollten.",
    eyebrow: "Ratgeber",
    h1: "Bewerben in der Schweiz – was Zuzügler wissen sollten",
    intro: "Wer aus Deutschland, Österreich oder einem anderen Land in die Schweiz wechseln möchte, merkt schnell: Schweizer Bewerbungen funktionieren etwas anders. Dieser Ratgeber fasst die wichtigsten Unterschiede zusammen.",
    sections: [
      {
        heading: "Das Schweizer Bewerbungsdossier",
        links: [{"before": "Wenn Sie Unterstützung bei allen Unterlagen wünschen, können Sie Ihr ", "text": "Bewerbungsdossier persönlich überarbeiten lassen", "to": "/bewerbung-schreiben-lassen", "after": "."}],
        paragraphs: ["Arbeitgeber erwarten in der Regel ein vollständiges Dossier:"],
        list: ["Motivationsschreiben", "Lebenslauf (CV), meist mit Foto", "Arbeitszeugnisse früherer Arbeitgeber", "Diplome und relevante Zertifikate"],
      },
      {
        heading: "Schweizer Schreibweise beachten",
        paragraphs: ["In der Schweiz gibt es kein «ß» – man schreibt «ss» (z. B. «Grüsse»). Die Grussformel lautet üblicherweise «Freundliche Grüsse», ohne Komma. Solche Details zeigen, dass Sie sich mit dem Schweizer Markt auseinandergesetzt haben."],
      },
      {
        heading: "Angaben, die ausländische Bewerbende ergänzen sollten",
        links: [{"before": "Für die passende Darstellung Ihres Profils bieten wir ", "text": "persönliche CV-Beratung für die Schweiz", "to": "/lebenslauf-schreiben-lassen", "after": "."}],
        paragraphs: ["Machen Sie es Recruitern leicht, Ihren Hintergrund einzuordnen:"],
        list: ["Ihren Aufenthalts- bzw. Bewilligungsstatus oder Ihre Nationalität", "Sprachkenntnisse mit Niveau (z. B. nach GER: B2, C1)", "Kurze Erklärungen zu ausländischen Abschlüssen und Arbeitgebern", "Ihre Verfügbarkeit und Ihren gewünschten Arbeitsort"],
      },
      {
        heading: "Ein umkämpfter Markt",
        paragraphs: ["Im März 2026 erfasste das SECO 234’815 registrierte Stellensuchende und 48’843 bei den RAV gemeldete offene Stellen. Die gemeldeten Stellen bilden nur einen Teil des Stellenangebots ab; daraus lässt sich keine Bewerbungszahl je Stelle ableiten. Ein klar strukturiertes, auf die Zielstelle ausgerichtetes Dossier hilft, Ihre Qualifikationen verständlich darzustellen."],
      },
    ],
    ctaTitle: "Sie planen den Wechsel in die Schweiz?",
    ctaText: "Wir prüfen Ihre Unterlagen und machen sie fit für den Schweizer Arbeitsmarkt.",
  }),
  cvEn: en({
    path: "/en/swiss-cv-writing",
    alternate: "/lebenslauf-schreiben-lassen",
    navLabel: "Swiss CV writing",
    type: "service",
    title: "Swiss CV Writing Service & CV Consultant Switzerland",
    description: `Swiss CV writing and review by local consultants: clear structure and a personal profile for Swiss jobs. Online CV analysis CHF ${consultationPrices.analysis} including VAT.`,
    eyebrow: "CV consulting in Switzerland",
    h1: "Swiss CV writing – a CV that works in the Swiss job market",
    intro: "Recruiters decide within seconds whether to keep reading your CV. We review your CV personally, sharpen its structure and key messages, and adapt it to the Swiss CV format – authentic rather than generic. In English or German.",
    sections: [
      {
        heading: "What a Swiss CV needs",
        links: [{"before": "For guidance on technical readability, see our ", "text": "guide to ATS and AI in Swiss job applications", "to": "/en/guide/ats-cv-switzerland", "after": "."}, {"before": "For the complete set of documents, read our ", "text": "guide to applying for jobs in Switzerland", "to": "/en/guide/applying-for-jobs-in-switzerland", "after": "."}],
        paragraphs: ["A Swiss CV is clear, complete and focused on the target role. Long paragraphs are rarely read – clear sections and concise bullet points are what count."],
        list: ["A “what I bring” summary of your key strengths", "Complete work experience in reverse chronological order", "Education, further training and language skills with levels", "A professional photo facing towards the text", "Your residence or work permit status, if you are moving from abroad"],
      },
      {
        heading: "How we work",
        links: [{ before: "For standalone feedback on your existing CV, explore our ", text: "personal CV review", to: "/en/cv-review-switzerland", after: "." }, {"before": "Moving from another country? See our ", "text": "CV tips for applicants from abroad", "to": "/en/guide/applying-to-switzerland-from-abroad", "after": "."}],
        paragraphs: [
          `In an online analysis meeting (CHF ${consultationPrices.analysis} incl. VAT, up to ${consultationTerms.analysisMaxMinutes} minutes) we analyse your current documents and show you the biggest improvement potential. Then we revise your CV together or create a new one – tailored to your target industry.`,
          "We specialise in finance, insurance, back office and IT roles in German-speaking Switzerland, including Zurich.",
        ],
      },
      {
        heading: "Pricing",
        paragraphs: [`Analysis meeting: CHF ${consultationPrices.analysis} incl. VAT. CV review & editing: CHF ${consultationPrices.editingPerHour} incl. VAT per hour. No hidden costs – and if you are not satisfied with the analysis meeting, you get a full refund.`],
      },
    ],
    ctaTitle: "Ready for a better CV?",
    ctaText: `First contact is free and without obligation; the separate analysis meeting costs CHF ${consultationPrices.analysis} incl. VAT.`,
  }),
  letterEn: en({
    path: "/en/cover-letter-switzerland",
    alternate: "/motivationsschreiben-schreiben-lassen",
    navLabel: "Cover letters",
    type: "service",
    title: "Cover Letter Writing for Swiss Jobs | Bewerbungswerkstatt",
    description: "Cover letters for jobs in Switzerland, tailored to each role and written in a human voice – in English or German, following Swiss conventions.",
    eyebrow: "Cover letters",
    h1: "Cover letters for Switzerland – tailored to the role you want",
    intro: "Countless applications open with “I hereby apply…”. We show you what a cover letter that stands out looks like: direct, specific and in your own voice.",
    sections: [
      {
        heading: "Common mistakes we avoid",
        links: [
          { before: "Our ", text: "guide to applying from abroad", to: "/en/guide/applying-to-switzerland-from-abroad", after: " explains further Swiss conventions." },
          { before: "For practical advice on introductions, structure and common mistakes, read our ", text: "guide to cover letters in Switzerland", to: "/en/guide/cover-letter-switzerland", after: "." },
        ],
        paragraphs: ["Many cover letters fail not because of their content, but because of interchangeable phrases."],
        list: ["“Dear Sir or Madam” instead of addressing the contact person by name", "Clichés like “team player, motivated and resilient” without proof", "No link to the requirements in the job ad", "Ignoring Swiss conventions when writing in German, such as “Freundliche Grüsse” without a comma"],
      },
      {
        heading: "Our approach",
        links: [{"before": "See how your letter fits with the other documents in our ", "text": "Swiss job application guide", "to": "/en/guide/applying-for-jobs-in-switzerland", "after": "."}],
        paragraphs: ["We go through the job ad with you, find the right arguments from your career and write an opening that shows your value immediately. No off-the-shelf AI text, but a letter that sounds like you – in English or German."],
      },
    ],
    ctaTitle: "Want your next cover letter to convince?",
    ctaText: `First contact is free and without obligation; the separate analysis meeting costs CHF ${consultationPrices.analysis} incl. VAT.`,
  }),
  dossierEn: en({
    path: "/en/job-application-switzerland",
    alternate: "/bewerbung-schreiben-lassen",
    navLabel: "Application dossier",
    type: "service",
    title: "Job Application Service Switzerland | Career Coach",
    description: "Have your complete Swiss job application written or revised: CV and cover letter by application coaches based in German-speaking Switzerland.",
    eyebrow: "Application service",
    h1: "Job applications for Switzerland – your complete dossier",
    intro: "Want to renew your application documents from scratch? We revise or create your entire dossier – CV and cover letter – and choose every word carefully.",
    sections: [
      {
        heading: "What your dossier includes",
        links: [{"before": "Our ", "text": "guide to Swiss reference letters", "to": "/en/guide/swiss-reference-letter", "after": " explains how to understand these documents."}],
        paragraphs: ["A Swiss application dossier is more than a CV. We make sure all parts fit together and tell a clear story."],
        list: ["A CV with a clear structure and core competencies", "A cover letter tailored to the role", "Advice on compiling references (Arbeitszeugnisse) and diplomas", "Ongoing adjustments and feedback for further applications"],
      },
      {
        heading: "Who we work with",
        links: [{"before": "For a move to Switzerland, start with our ", "text": "guide for international job applicants", "to": "/en/guide/applying-for-jobs-in-switzerland", "after": "."}],
        paragraphs: [`We support professionals in tech, finance, insurance and back office. Audelia Babbev-Pittet has more than ${years.audelia} years of experience advising job seekers; Daniel Babbev is a software engineer with more than ${years.daniel} years of experience.`],
      },
      {
        heading: "Pricing",
        paragraphs: [`An analysis meeting costs CHF ${consultationPrices.analysis} incl. VAT, then CHF ${consultationPrices.editingPerHour} incl. VAT per hour for editing. Fully online – wherever you are.`],
      },
    ],
    ctaTitle: "Ready for your new application dossier?",
    ctaText: "Tell us about the role you are aiming for.",
  }),
  guideEn: en({
    path: "/en/guide/applying-for-jobs-in-switzerland",
    alternate: "/ratgeber/bewerben-in-der-schweiz",
    navLabel: "Guide: applying in Switzerland",
    type: "article",
    title: "Applying for Jobs in Switzerland: A Guide for Expats",
    description: "Moving to Switzerland for work? What belongs in a Swiss application, how a Swiss CV looks, and the mistakes international applicants should avoid.",
    eyebrow: "Guide",
    h1: "Applying for jobs in Switzerland – what international applicants should know",
    intro: "If you want to move to Switzerland for work, you will quickly notice that Swiss applications work a little differently. This guide summarises the most important points.",
    sections: [
      {
        heading: "The Swiss application dossier",
        links: [{"before": "For personal help with all your documents, explore our ", "text": "Swiss application dossier service", "to": "/en/job-application-switzerland", "after": "."}],
        paragraphs: ["Employers usually expect a complete dossier:"],
        list: ["Cover letter", "CV, usually with a photo", "Reference letters from previous employers (Arbeitszeugnisse)", "Diplomas and relevant certificates"],
      },
      {
        heading: "Details international applicants should add",
        links: [{"before": "Our ", "text": "Swiss CV writing and review service", "to": "/en/swiss-cv-writing", "after": " helps present your background clearly."}],
        paragraphs: ["Make it easy for recruiters to understand your background:"],
        list: ["Your nationality or Swiss permit status", "Language skills with levels (e.g. CEFR: B2, C1) – German is often required in German-speaking Switzerland", "Short explanations of foreign degrees and employers", "Your availability and preferred work location"],
      },
      {
        heading: "Applying in German? Mind the Swiss spelling",
        paragraphs: ["Swiss German writing does not use “ß” – it is written “ss”. Letters typically close with “Freundliche Grüsse”, without a comma. Details like these show that you understand the Swiss market."],
      },
      {
        heading: "A competitive market",
        paragraphs: ["SECO recorded 234,815 registered job seekers and 48,843 vacancies reported to regional employment centres in March 2026. Reported vacancies cover only part of the job market; these figures do not measure applications per job. A clearly structured dossier tailored to the role helps employers understand your qualifications."],
      },
    ],
    ctaTitle: "Planning your move to Switzerland?",
    ctaText: "We review your documents and get them ready for the Swiss job market – in English or German.",
  }),
  zeugnisDe: de({
    path: "/ratgeber/arbeitszeugnis-schweiz",
    alternate: "/en/guide/swiss-reference-letter",
    navLabel: "Ratgeber: Arbeitszeugnis",
    type: "article",
    title: "Arbeitszeugnis Schweiz: Formulierungen richtig verstehen",
    description: "Arbeitszeugnis in der Schweiz: Was drinstehen muss, wie Sie Formulierungen richtig lesen und wann Sie eine Berichtigung verlangen sollten.",
    eyebrow: "Ratgeber",
    h1: "Arbeitszeugnis in der Schweiz – was drinsteht und wie Sie es richtig lesen",
    intro: "In der Schweiz gehört das Arbeitszeugnis in fast jedes Bewerbungsdossier. Recruiter lesen es genau – deshalb lohnt es sich zu wissen, worauf es ankommt.",
    sections: [
      {
        heading: "Ihr Recht auf ein Zeugnis",
        paragraphs: ["Nach Art. 330a des Obligationenrechts können Sie jederzeit ein Arbeitszeugnis verlangen – nicht erst beim Austritt. Ein Vollzeugnis äussert sich zu Art und Dauer der Anstellung sowie zu Leistung und Verhalten. Eine reine Arbeitsbestätigung nennt nur Art und Dauer."],
      },
      {
        heading: "Was ein gutes Zeugnis enthält",
        links: [{"before": "Für eine stimmige Zusammenstellung können Sie Ihr ", "text": "komplettes Bewerbungsdossier überarbeiten lassen", "to": "/bewerbung-schreiben-lassen", "after": "."}],
        paragraphs: ["Ein aussagekräftiges Vollzeugnis umfasst typischerweise:"],
        list: ["Funktion, Dauer und wichtigste Aufgaben", "Beurteilung von Leistung und Fachwissen", "Beurteilung des Verhaltens gegenüber Vorgesetzten, Kollegen und Kunden", "Grund des Austritts (auf Wunsch) und eine Schlussformel mit Dank und guten Wünschen"],
      },
      {
        heading: "Zwischen den Zeilen lesen",
        paragraphs: ["Ein Zeugnis muss wahr und wohlwollend sein. Deshalb sind Kritikpunkte oft nur indirekt formuliert: Fehlende Aussagen zum Verhalten, auffällig knappe Beschreibungen oder eine fehlende Schlussformel fallen Recruitern auf."],
      },
      {
        heading: "Wann Sie eine Berichtigung verlangen sollten",
        links: [{"before": "Ihre Erfahrungen und Stärken lassen sich zudem in einem ", "text": "individuell formulierten Motivationsschreiben", "to": "/motivationsschreiben-schreiben-lassen", "after": " hervorheben."}],
        paragraphs: ["Sind Angaben falsch oder unvollständig, dürfen Sie eine Korrektur verlangen. Am besten schlagen Sie konkrete Formulierungen vor – sachlich und mit Belegen. Gerne prüfen wir Ihr Zeugnis und helfen bei der Formulierung."],
      },
    ],
    faq: [
      { q: "Muss ich alle Arbeitszeugnisse beilegen?", a: "In der Regel die Zeugnisse der letzten Stellen und die für die Zielstelle relevanten. Sehr alte Zeugnisse können Sie weglassen." },
      { q: "Was tun, wenn ein Zeugnis schlecht ist?", a: "Verlangen Sie zuerst eine Berichtigung. Lässt sich nichts ändern, stärken Sie Ihr Dossier mit Referenzen und einem überzeugenden Motivationsschreiben." },
    ],
    ctaTitle: "Unsicher, was Ihr Zeugnis aussagt?",
    ctaText: "Wir lesen es mit Ihnen und zeigen, wie Sie es im Dossier am besten einsetzen.",
  }),
  zuzugDe: de({
    path: "/ratgeber/bewerben-in-der-schweiz-aus-deutschland",
    alternate: "/en/guide/applying-to-switzerland-from-abroad",
    navLabel: "Ratgeber: aus Deutschland & Österreich",
    type: "article",
    title: "Bewerben in der Schweiz aus Deutschland und Österreich",
    description: "Als Deutsche oder Österreicherin in der Schweiz bewerben: Unterschiede bei Lebenslauf, Anschreiben und Sprache – und was Schweizer Recruiter erwarten.",
    eyebrow: "Ratgeber",
    h1: "Bewerben in der Schweiz aus Deutschland oder Österreich",
    intro: "Viele Bewerbende aus Deutschland und Österreich unterschätzen die kleinen Unterschiede. Wer sie kennt, wirkt sofort vertrauter mit dem Schweizer Arbeitsmarkt.",
    sections: [
      {
        heading: "Die wichtigsten Unterschiede",
        links: [{"before": "Bei der passenden Wortwahl unterstützt Sie unser ", "text": "Service für Schweizer Motivationsschreiben", "to": "/motivationsschreiben-schreiben-lassen", "after": "."}],
        paragraphs: ["Inhaltlich ähneln sich die Unterlagen, doch Details machen den Unterschied:"],
        list: ["Kein «ß» – in der Schweiz schreibt man immer «ss»", "«Freundliche Grüsse» ohne Komma statt «Mit freundlichen Grüßen,»", "Arbeitszeugnisse sind fester Bestandteil des Dossiers", "Ein sachlicher, eher zurückhaltender Ton wirkt besser als Selbstlob"],
      },
      {
        heading: "Aufenthalt und Verfügbarkeit angeben",
        paragraphs: ["Für Personen aus EU/EFTA-Staaten gilt das Freizügigkeitsabkommen. Geben Sie im Lebenslauf trotzdem an, ob Sie bereits eine Bewilligung haben, als Grenzgänger arbeiten möchten oder ab wann Sie umziehen können – das beantwortet die erste Frage des Recruiters."],
      },
      {
        heading: "Abschlüsse verständlich machen",
        links: [{"before": "Wir helfen Ihnen, Ihre Laufbahn mit einer ", "text": "persönlichen Schweizer Lebenslauf-Beratung", "to": "/lebenslauf-schreiben-lassen", "after": " verständlich darzustellen."}],
        paragraphs: ["Nicht jeder Schweizer Recruiter kennt ausländische Abschlüsse oder Arbeitgeber. Eine kurze Einordnung (z. B. Branche, Grösse des Unternehmens, vergleichbarer Schweizer Abschluss) hilft, Ihr Profil richtig einzuschätzen."],
      },
    ],
    faq: [
      { q: "Brauche ich ein Foto im Lebenslauf?", a: "In der Schweiz ist ein professionelles Foto weiterhin üblich und wird von vielen Recruitern erwartet." },
      { q: "Soll ich Schweizerdeutsch erwähnen?", a: "Wenn Sie Schweizerdeutsch verstehen, lohnt sich ein kurzer Hinweis bei den Sprachkenntnissen – gerade bei Kundenkontakt." },
    ],
    ctaTitle: "Planen Sie den Schritt in die Schweiz?",
    ctaText: "Wir passen Ihre Unterlagen an den Schweizer Markt an.",
  }),
  zeugnisEn: en({
    path: "/en/guide/swiss-reference-letter",
    alternate: "/ratgeber/arbeitszeugnis-schweiz",
    navLabel: "Guide: Swiss reference letters",
    type: "article",
    title: "Swiss Reference Letter: Understanding an Arbeitszeugnis",
    description: "Understand your Swiss reference letter (Arbeitszeugnis): required content, how to read its wording and when to ask your employer for a correction.",
    eyebrow: "Guide",
    h1: "The Swiss reference letter (Arbeitszeugnis) – what it says and how to read it",
    intro: "In Switzerland, reference letters from previous employers are part of almost every application. Recruiters read them closely – so it pays to understand them.",
    sections: [
      {
        heading: "Your right to a reference",
        paragraphs: ["Under Article 330a of the Swiss Code of Obligations you can request a reference letter at any time, not only when you leave. A full reference covers the type and duration of employment as well as performance and conduct; a simple confirmation only states type and duration."],
      },
      {
        heading: "What a good reference contains",
        links: [{"before": "For a coherent set of documents, we offer ", "text": "complete Swiss application dossier support", "to": "/en/job-application-switzerland", "after": "."}],
        paragraphs: ["A meaningful full reference usually includes:"],
        list: ["Job title, duration and key responsibilities", "An assessment of performance and expertise", "An assessment of conduct towards managers, colleagues and clients", "A closing statement with thanks and good wishes"],
      },
      {
        heading: "Reading between the lines",
        paragraphs: ["A reference must be truthful and benevolent, so criticism is often only implied: missing statements about conduct, unusually short descriptions or a missing closing statement stand out to recruiters."],
      },
      {
        heading: "When to ask for a correction",
        links: [{"before": "You can also highlight your strengths with our ", "text": "tailored cover letter writing service", "to": "/en/cover-letter-switzerland", "after": "."}],
        paragraphs: ["If information is wrong or incomplete, you may ask for a correction. Suggest concrete wording, politely and with evidence. We are happy to review your reference and help you phrase the request."],
      },
    ],
    faq: [
      { q: "Do I need to include all reference letters?", a: "Usually the letters from your recent positions and those relevant to the target role. Very old ones can be left out." },
      { q: "I come from abroad and have no Swiss references. Is that a problem?", a: "No. Include recommendation letters or contacts for references from your previous employers and explain them briefly." },
    ],
    ctaTitle: "Not sure what your reference says?",
    ctaText: "We read it with you and show you how to use it in your dossier.",
  }),
  zuzugEn: en({
    path: "/en/guide/applying-to-switzerland-from-abroad",
    alternate: "/ratgeber/bewerben-in-der-schweiz-aus-deutschland",
    navLabel: "Guide: applying from abroad",
    type: "article",
    title: "Applying to Swiss Jobs from Abroad: CV and Permit Tips",
    description: "Applying for a job in Switzerland from Germany, Austria or elsewhere: how Swiss CVs differ, what recruiters expect and how to present permits and degrees.",
    eyebrow: "Guide",
    h1: "Applying for Swiss jobs from abroad",
    intro: "Many applicants from abroad underestimate the small differences in Swiss applications. Knowing them makes you look familiar with the Swiss job market from the first page.",
    sections: [
      {
        heading: "The key differences",
        links: [{"before": "For wording that fits Swiss expectations, explore our ", "text": "cover letter writing service for Swiss jobs", "to": "/en/cover-letter-switzerland", "after": "."}],
        paragraphs: ["The content is similar to other countries, but details matter:"],
        list: ["Reference letters (Arbeitszeugnisse) are a standard part of the dossier", "A professional photo on the CV is still common", "A factual, modest tone works better than self-praise", "In German applications: “ss” instead of “ß” and “Freundliche Grüsse” without a comma"],
      },
      {
        heading: "State your permit and availability",
        paragraphs: ["Say clearly whether you already hold a Swiss permit, plan to commute as a cross-border worker or when you can relocate. EU/EFTA citizens benefit from the free movement agreement; other nationals usually need employer sponsorship, so mention your situation openly."],
      },
      {
        heading: "Make your background easy to understand",
        links: [{"before": "Our ", "text": "personal Swiss CV consulting service", "to": "/en/swiss-cv-writing", "after": " helps make your experience and qualifications clear."}],
        paragraphs: ["Swiss recruiters may not know foreign degrees or employers. A short explanation – industry, company size, comparable Swiss qualification – helps them place your profile correctly."],
      },
    ],
    faq: [
      { q: "Can I apply in English?", a: "Many international companies, especially in IT and finance, accept English applications. If the job ad is in German, apply in German." },
      { q: "Do you work with clients outside Switzerland?", a: "Yes. All consultations take place online, in English or German." },
    ],
    ctaTitle: "Planning your move to Switzerland?",
    ctaText: "We get your documents ready for the Swiss job market.",
  }),
  cvFehlerDe: de({
    path: "/ratgeber/lebenslauf-fehler-schweiz",
    alternate: "/ratgeber/lebenslauf-fehler-schweiz",
    noEnAlternate: true,
    navLabel: "Ratgeber: Lebenslauf-Fehler",
    type: "article",
    title: "Lebenslauf Schweiz: 7 typische Fehler und praktische Tipps",
    description: "Zu viel Text, unklare Stärken oder schlechtes Layout? Entdecken Sie 7 typische Fehler im Schweizer Lebenslauf – mit Beispielen und einer CV-Checkliste.",
    eyebrow: "Ratgeber / Lebenslauf",
    h1: "Lebenslauf Schweiz: 7 typische Fehler, die Ihren CV schwächen",
    intro: "Viele Lebensläufe sehen heute ähnlich aus. Dieselben Vorlagen, ähnliche Formulierungen und oft viel Text, der wenig über die eigentlichen Stärken einer Person aussagt. Dabei muss ein guter Lebenslauf weder besonders kreativ noch aussergewöhnlich gestaltet sein. Viel wichtiger ist, dass die relevanten Erfahrungen und Fähigkeiten schnell erkennbar sind. Gerade bei Bewerbungen in der Schweiz lohnt es sich deshalb, den eigenen CV kritisch zu überprüfen. Wir zeigen Ihnen sieben typische Schwachstellen und wie Sie Ihren Lebenslauf gezielt verbessern können.",
    dates: { published: "2026-11-21", modified: "2026-11-21" },
    sections: [
      {
        heading: "1. Zu viel Text: Die wichtigen Informationen gehen unter",
        paragraphs: [
          "Ein Lebenslauf soll einen Überblick über den beruflichen Werdegang geben und nicht jede einzelne Aufgabe ausführlich beschreiben.",
          "Besonders bei Berufserfahrenen sammeln sich im Laufe der Jahre viele Tätigkeiten und Verantwortungsbereiche an. Wer alles aufführt, riskiert, dass die für die gewünschte Stelle relevanten Informationen untergehen.",
        ],
        subsections: [
          {
            title: "So wird es übersichtlicher:",
            list: [
              "Verwenden Sie kurze, aussagekräftige Stichpunkte.",
              "Beschränken Sie sich auf die wichtigsten Aufgaben und Erfahrungen.",
              "Beschreiben Sie aktuelle und relevante Positionen ausführlicher als weit zurückliegende Tätigkeiten.",
              "Vermeiden Sie lange Fliesstexte.",
            ],
          },
        ],
        examples: [
          { label: "Weniger aussagekräftig:", lines: ["«Ich war für verschiedene administrative Tätigkeiten zuständig, habe Dokumente bearbeitet, mit Kunden kommuniziert und unterschiedliche interne Prozesse unterstützt.»"] },
          { label: "Besser:", lines: ["Administrative Betreuung von Kundenaufträgen", "Erstellung und Prüfung von Vertragsunterlagen", "Koordination zwischen Kunden und internen Fachabteilungen"] },
        ],
      },
      {
        heading: "2. Es ist nicht erkennbar, warum Sie zur Stelle passen",
        paragraphs: [
          "Ein häufiger Schwachpunkt ist ein Lebenslauf, der für jede Bewerbung unverändert verwendet wird.",
          "Natürlich müssen Sie Ihren CV nicht jedes Mal vollständig neu erstellen. Aber die wichtigsten Anforderungen einer Stelle sollten sich in Ihrem Lebenslauf wiederfinden – sofern Sie die entsprechenden Erfahrungen tatsächlich mitbringen.",
        ],
        examples: [
          { label: "Beispiel:", lines: ["Sie bewerben sich auf eine Stelle im Finanzbereich. Im Inserat werden Kenntnisse in der Rechnungsprüfung, Excel und der Zusammenarbeit mit verschiedenen Fachabteilungen verlangt. Diese Erfahrungen sind in Ihrem Lebenslauf vorhanden, stehen aber zwischen zahlreichen anderen Aufgaben. Hier hilft es, die relevanten Kompetenzen weiter oben zu platzieren und bei der Berufserfahrung deutlicher hervorzuheben."] },
        ],
      },
      {
        heading: "3. Sie beschreiben nur Aufgaben statt Ihren Beitrag",
        paragraphs: [
          "«Verantwortlich für Projekte.» «Bearbeitung von Kundenanfragen.» «Mitarbeit im Tagesgeschäft.» Solche Aussagen sind nicht grundsätzlich falsch. Sie bleiben aber sehr allgemein.",
          "Ein überzeugender Lebenslauf sollte möglichst konkret zeigen, welche Verantwortung Sie übernommen haben und welchen Beitrag Sie im Unternehmen geleistet haben.",
        ],
        examples: [
          { label: "Back Office", lines: ["Statt: «Allgemeine administrative Tätigkeiten»", "Besser: «Selbstständige Bearbeitung von Kundenaufträgen sowie Koordination mit internen Fachabteilungen»"] },
          { label: "Finance", lines: ["Statt: «Zuständig für das Reporting»", "Besser: «Erstellung monatlicher Finanzreportings und Aufbereitung von Abweichungsanalysen für die Bereichsleitung»"] },
          { label: "IT", lines: ["Statt: «Entwicklung von Software»", "Besser: «Entwicklung und Wartung interner Webanwendungen sowie Analyse und Behebung technischer Fehler»"] },
        ],
      },
      {
        heading: "4. Allgemeine Stärken werden nicht belegt",
        paragraphs: [
          "Teamfähig, belastbar, motiviert, zuverlässig. Diese Eigenschaften finden sich in vielen Lebensläufen. Ohne konkreten Zusammenhang sagen sie allerdings wenig darüber aus, wie jemand arbeitet.",
          "Statt möglichst viele persönliche Stärken aufzuzählen, sollten Sie überlegen, wie Sie diese anhand Ihrer beruflichen Erfahrungen sichtbar machen können.",
        ],
        examples: [
          { label: "Beispiel:", lines: ["Statt lediglich «organisationsstark» aufzuführen, können Sie bei einer passenden beruflichen Station erwähnen: «Eigenständige Organisation und Koordination von Terminen, Sitzungen und administrativen Abläufen für mehrere Fachabteilungen.» Damit wird nachvollziehbarer, worauf die genannte Stärke beruht."] },
        ],
      },
      {
        heading: "5. Das Design macht den Lebenslauf schwer lesbar",
        paragraphs: [
          "Ein modernes Layout kann einen Lebenslauf aufwerten. Zu viele Farben, Symbole, Grafiken oder ungewöhnliche Schriftarten können jedoch vom Inhalt ablenken.",
          "Auch eine aufwendige Vorlage ist nicht automatisch besser als ein schlicht gestalteter CV.",
        ],
        subsections: [
          {
            title: "Worauf Sie achten sollten:",
            list: [
              "Gut lesbare Schrift und angemessene Schriftgrösse",
              "Klare Überschriften und einheitliche Formatierung",
              "Genügend Abstand zwischen den Abschnitten",
              "Einheitliche Datumsangaben",
              "Eine nachvollziehbare Reihenfolge der beruflichen Stationen",
            ],
          },
        ],
      },
      {
        heading: "6. Wichtige Angaben fehlen oder sind unklar",
        paragraphs: ["Manchmal sind es kleine Unklarheiten, die einen Lebenslauf unnötig kompliziert machen. Dazu gehören beispielsweise:"],
        list: [
          "Fehlende oder veraltete Kontaktdaten",
          "Unklare Zeitangaben bei früheren Anstellungen",
          "Sprachkenntnisse ohne nachvollziehbare Einstufung",
          "Abkürzungen, die ausserhalb der eigenen Branche nicht verständlich sind",
          "Fehlende Informationen zu relevanten Weiterbildungen",
        ],
      },
      {
        heading: "7. Der Lebenslauf klingt zu generisch oder offensichtlich KI-generiert",
        paragraphs: [
          "KI-Tools können beim Formulieren eines Lebenslaufs hilfreich sein. Sie können beispielsweise Texte kürzen, die Struktur verbessern oder alternative Formulierungen vorschlagen. Schwierig wird es, wenn Vorschläge ungeprüft übernommen werden.",
          "Dann entstehen häufig sehr allgemeine Beschreibungen wie: «Ergebnisorientierte Fachperson mit ausgeprägten Kommunikationsfähigkeiten und einer Leidenschaft für innovative Lösungen.» Das klingt professionell, verrät aber kaum etwas über die tatsächliche Erfahrung.",
        ],
        examples: [
          { label: "Besser ist eine konkrete Beschreibung:", lines: ["«Kundenberaterin mit Erfahrung in der Betreuung von Privatkunden, der Bearbeitung komplexer Anfragen und der Zusammenarbeit mit internen Fachabteilungen.» Das zweite Beispiel macht das berufliche Profil verständlicher."] },
        ],
      },
      {
        heading: "Checkliste: Wie gut ist Ihr Lebenslauf?",
        paragraphs: ["Bevor Sie Ihre nächste Bewerbung verschicken, nehmen Sie sich einige Minuten für diese Fragen:"],
        checklist: [
          "Sind meine wichtigsten Stärken und Erfahrungen sofort erkennbar?",
          "Ist mein Lebenslauf übersichtlich und angenehm zu lesen?",
          "Sind die relevantesten Qualifikationen auf die gewünschte Stelle ausgerichtet?",
          "Beschreibe ich meine Aufgaben und Verantwortungsbereiche konkret?",
          "Sind alle wichtigen Angaben aktuell, korrekt und nachvollziehbar?",
          "Habe ich allgemeine Floskeln und unnötige Wiederholungen entfernt?",
          "Ist mein CV frei von Rechtschreibfehlern und korrekt als PDF gespeichert?",
        ],
      },
      {
        heading: "Wann lohnt sich ein professioneller CV-Check?",
        paragraphs: [
          "Nicht jeder Lebenslauf muss komplett neu geschrieben werden. Oft ist bereits eine gute Grundlage vorhanden. Trotzdem kann es schwierig sein, den eigenen Werdegang aus einer neutralen Perspektive zu betrachten.",
          "Eine persönliche Überprüfung ist beispielsweise sinnvoll, wenn Sie:",
        ],
        list: [
          "sich schon länger bewerben und unsicher sind, ob Ihr CV Ihre Stärken ausreichend zeigt;",
          "nach mehreren Jahren einen Stellenwechsel planen;",
          "sich beruflich neu orientieren möchten;",
          "sich aus dem Ausland auf Stellen in der Schweiz bewerben;",
          "Ihren Lebenslauf gezielt auf eine bestimmte Position ausrichten möchten.",
        ],
      },
      {
        heading: "Persönliche CV-Beratung bei der Bewerbungswerkstatt",
        links: [
          { before: "Weitere Informationen finden Sie auf unserer Seite zur ", text: "persönlichen Lebenslauf-Beratung in der Schweiz", to: "/lebenslauf-schreiben-lassen", after: "." },
          { before: "Wenn Sie sich erstmals mit dem Schweizer Bewerbungsprozess beschäftigen, empfehlen wir zusätzlich unseren ", text: "Ratgeber zum Bewerben in der Schweiz", to: "/ratgeber/bewerben-in-der-schweiz", after: "." },
        ],
        paragraphs: [
          "Bei der Bewerbungswerkstatt prüfen wir bestehende Lebensläufe persönlich und besprechen, wo Verbesserungen sinnvoll sind. Dabei berücksichtigen wir Ihren beruflichen Hintergrund, Ihre Erfahrungen und die Stellen, auf die Sie sich bewerben möchten.",
          `Das Online-Analysegespräch dauert bis zu ${consultationTerms.analysisMaxMinutes} Minuten und kostet CHF ${consultationPrices.analysis} inkl. MWST. Für eine anschliessende Überarbeitung des Lebenslaufs gilt ein Stundensatz von CHF ${consultationPrices.editingPerHour} inkl. MWST.`,
        ],
      },
      {
        heading: "Fazit: Ein guter Lebenslauf zeigt, was Sie wirklich mitbringen",
        links: [{ before: "Die Bewerbungswerkstatt unterstützt Sie mit einer persönlichen Analyse und konkreten Verbesserungsvorschlägen: ", text: "Jetzt Lebenslauf prüfen lassen und Kontakt aufnehmen", to: "/lebenslauf-schreiben-lassen", after: "." }],
        paragraphs: [
          "Ein überzeugender Lebenslauf braucht keine komplizierten Formulierungen und kein aussergewöhnliches Design. Er soll verständlich zeigen, was Sie können, welche Erfahrungen Sie mitbringen und warum Ihr Profil für eine bestimmte Stelle interessant ist.",
        ],
      },
      {
        heading: "Quellen und weiterführende Informationen",
        paragraphs: [],
        sources: [
          { label: "arbeit.swiss – Bewerbungstipps des Staatssekretariats für Wirtschaft (SECO)", href: "https://www.arbeit.swiss/de/stellensuchende/bewerbungstipps" },
          { label: "ZHAW Career Services – Bewerbungsunterlagen für die Schweiz", href: "https://www.zhaw.ch/de/studium/nach-dem-studium/career-services/bewerbungsunterlagen" },
          { label: "jobs.ch – Lebenslauf erstellen", href: "https://www.jobs.ch/de/job-coach/ratgeber-checklisten/lebenslauf-erstellen/" },
        ],
      },
    ],
    faq: [
      { q: "Wie lang sollte ein Lebenslauf in der Schweiz sein?", a: "Für viele Bewerbungen sind ein bis zwei Seiten ausreichend. Bei umfangreicher Berufserfahrung kann auch eine dritte Seite sinnvoll sein. Entscheidend sind Übersichtlichkeit und Relevanz, nicht eine starre Seitenzahl." },
      { q: "Brauche ich ein Bewerbungsfoto?", a: "Ein Bewerbungsfoto ist in der Schweiz weiterhin üblich, aber nicht gesetzlich vorgeschrieben. Wenn Sie ein Foto verwenden, sollte es aktuell und professionell sein." },
      { q: "Kann ich meinen Lebenslauf mit ChatGPT erstellen?", a: "Ja. KI kann bei Formulierungen und der Struktur helfen. Prüfen Sie jedoch alle Angaben sorgfältig und übernehmen Sie keine erfundenen Erfahrungen oder übertriebenen Aussagen." },
      { q: "Was ist der Unterschied zwischen CV-Check und Lebenslauf-Erstellung?", a: "Bei einem CV-Check wird ein bestehender Lebenslauf überprüft und es werden Verbesserungspotenziale aufgezeigt. Bei einer vollständigen Neuerstellung wird der Lebenslauf auf Basis Ihrer Informationen und Erfahrungen neu aufgebaut." },
      { q: "Muss ich meinen Lebenslauf für jede Stelle anpassen?", a: "Eine komplette Neuerstellung ist meistens nicht erforderlich. Es empfiehlt sich aber, die besonders relevanten Fähigkeiten, Erfahrungen und Fachkenntnisse passend zur ausgeschriebenen Stelle hervorzuheben." },
    ],
    ctaTitle: "Sie möchten Ihren bestehenden Lebenslauf professionell prüfen lassen?",
    ctaText: `Der Erstkontakt ist kostenlos und unverbindlich; das separate Analysegespräch kostet CHF ${consultationPrices.analysis} inkl. MWST.`,
  }),
  motivationDe: de({
    path: "/ratgeber/motivationsschreiben-schweiz",
    alternate: "/en/guide/cover-letter-switzerland",
    navLabel: "Ratgeber: Motivationsschreiben",
    type: "article",
    title: "Motivationsschreiben Schweiz: Aufbau, Tipps und Checkliste",
    description: "Motivationsschreiben für die Schweiz: Tipps zu Einstieg, Struktur und Stärken. Vermeiden Sie typische Fehler – mit konkreten Beispielen, Checkliste und FAQ.",
    eyebrow: "Ratgeber / Motivationsschreiben",
    h1: "Motivationsschreiben Schweiz: Worauf es wirklich ankommt",
    intro: "Viele Motivationsschreiben beginnen mit ähnlichen Formulierungen und enthalten Aussagen, die sich in nahezu jeder Bewerbung wiederfinden könnten. Dabei bietet gerade das Motivationsschreiben die Möglichkeit, sich persönlicher vorzustellen und zu zeigen, weshalb man für eine bestimmte Stelle geeignet ist. Ein überzeugendes Schreiben muss weder besonders kreativ noch kompliziert formuliert sein. Viel wichtiger ist, dass Ihre Motivation nachvollziehbar wird und Ihre Erfahrungen zur ausgeschriebenen Stelle passen. Doch was gehört in ein gutes Motivationsschreiben? Und welche Fehler sollten Sie vermeiden?",
    dates: { published: "2026-12-12", modified: "2026-12-12" },
    sections: [
      {
        heading: "1. Beginnen Sie mit einem Einstieg, der Interesse weckt",
        paragraphs: [
          "Der erste Satz eines Motivationsschreibens sollte möglichst direkt einen interessanten Bezug zu Ihrer Bewerbung herstellen. Vermeiden Sie allgemeine Einleitungen, die lediglich mitteilen, dass Sie sich auf die ausgeschriebene Stelle bewerben. Das weiss die lesende Person bereits.",
          "Nutzen Sie den Einstieg stattdessen, um Ihre Motivation oder einen besonders relevanten Aspekt Ihrer beruflichen Erfahrung in den Vordergrund zu stellen. Überlegen Sie, weshalb Sie sich gerade für diese Position interessieren und was Ihr Profil für die ausgeschriebene Stelle interessant macht.",
          "Ein guter Einstieg sollte neugierig machen und gleichzeitig glaubwürdig bleiben. Übertriebene Aussagen oder künstlich kreative Formulierungen sind dafür nicht notwendig.",
        ],
      },
      {
        heading: "2. Wiederholen Sie nicht einfach Ihren Lebenslauf",
        paragraphs: [
          "Ein häufiger Schwachpunkt ist ein Motivationsschreiben, das hauptsächlich den bisherigen beruflichen Werdegang zusammenfasst. Doch genau dafür ist der Lebenslauf da.",
          "Das Motivationsschreiben sollte Ihre bisherigen Erfahrungen ergänzen und erklären, weshalb diese für die gewünschte Position relevant sind. Konzentrieren Sie sich deshalb auf die Qualifikationen, die einen direkten Bezug zur Stellenausschreibung haben.",
          "Nicht jede bisherige Tätigkeit muss erwähnt werden. Viel wichtiger ist, dass die lesende Person nachvollziehen kann, weshalb Ihre Erfahrung zur ausgeschriebenen Funktion passt.",
        ],
      },
      {
        heading: "3. Stellen Sie einen klaren Bezug zur Stelle her",
        paragraphs: [
          "Ein Motivationsschreiben sollte erkennen lassen, dass Sie sich mit der ausgeschriebenen Position auseinandergesetzt haben. Lesen Sie das Stelleninserat aufmerksam und überlegen Sie, welche Aufgaben und Anforderungen besonders wichtig sind. Prüfen Sie anschliessend, welche Ihrer bisherigen Erfahrungen und Kenntnisse dazu passen.",
          "Dabei geht es nicht darum, sämtliche Anforderungen aus dem Inserat zu wiederholen. Vielmehr sollten Sie diejenigen Kompetenzen hervorheben, die Sie tatsächlich mitbringen und die für die Position von Bedeutung sind.",
          "Ein individuell ausgerichtetes Motivationsschreiben wirkt glaubwürdiger als ein allgemeiner Text, der für zahlreiche Unternehmen verwendet werden könnte.",
        ],
      },
      {
        heading: "4. Machen Sie Ihre Stärken nachvollziehbar",
        paragraphs: [
          "Teamfähigkeit, Zuverlässigkeit, Belastbarkeit und Motivation gehören zu den Eigenschaften, die in vielen Bewerbungen genannt werden. Ohne einen nachvollziehbaren Zusammenhang mit der bisherigen Erfahrung bleiben solche Aussagen allerdings wenig aussagekräftig.",
          "Überlegen Sie deshalb, welche Ihrer persönlichen und fachlichen Stärken für die angestrebte Stelle besonders relevant sind. Wichtig ist auch, wie sich diese Eigenschaften in Ihrer bisherigen beruflichen Tätigkeit gezeigt haben.",
          "Sie müssen sich dabei nicht besser darstellen, als Sie tatsächlich sind. Ein überzeugendes Motivationsschreiben entsteht nicht durch möglichst viele positive Eigenschaften, sondern durch eine glaubwürdige und individuelle Darstellung Ihrer Fähigkeiten.",
        ],
      },
      {
        heading: "5. Vermeiden Sie allgemeine KI-Formulierungen",
        paragraphs: [
          "Künstliche Intelligenz kann beim Verfassen eines Motivationsschreibens hilfreich sein. Sie kann dabei unterstützen, Gedanken zu ordnen, Texte zu kürzen oder sprachliche Fehler zu erkennen.",
          "Werden KI-generierte Formulierungen jedoch ungeprüft übernommen, besteht das Risiko, dass der Text austauschbar wirkt. Besonders allgemeine Selbstbeschreibungen, übertriebene Begeisterung und kompliziert klingende Aussagen vermitteln häufig wenig über die Person hinter der Bewerbung.",
          "Achten Sie deshalb darauf, dass die verwendeten Formulierungen zu Ihnen passen und Ihre tatsächlichen Erfahrungen widerspiegeln. Ein Motivationsschreiben sollte professionell klingen, ohne dabei seine persönliche Note zu verlieren.",
        ],
      },
      {
        heading: "6. Achten Sie auf eine übersichtliche Struktur",
        paragraphs: [
          "Ein Motivationsschreiben sollte klar aufgebaut und angenehm zu lesen sein. Als Orientierung eignet sich eine Länge von maximal einer A4-Seite. Bei Online-Bewerbungsformularen gelten die jeweiligen Vorgaben des Arbeitgebers.",
          "Achten Sie auf übersichtliche Absätze und vermeiden Sie unnötige Wiederholungen. Auch lange, verschachtelte Sätze erschweren die Lesbarkeit. Ein gut strukturiertes Motivationsschreiben hilft dabei, die wichtigsten Informationen schnell zu erfassen.",
        ],
        subsections: [
          {
            title: "Ein sinnvoller Aufbau umfasst:",
            list: [
              "Einen persönlichen und relevanten Einstieg",
              "Die wichtigsten beruflichen Qualifikationen",
              "Den Bezug zwischen Ihren Erfahrungen und der ausgeschriebenen Stelle",
              "Einen kurzen, professionellen Abschluss",
            ],
          },
        ],
      },
      {
        heading: "7. Beenden Sie Ihr Schreiben selbstbewusst und professionell",
        paragraphs: [
          "Auch der letzte Abschnitt eines Motivationsschreibens sollte bewusst formuliert werden. Vermeiden Sie einen übertrieben zurückhaltenden oder unsicheren Abschluss.",
          "Sie haben sich mit Ihrer beruflichen Erfahrung und Ihren Fähigkeiten vorgestellt. Der Schluss sollte dieses professionelle Gesamtbild unterstützen. Zeigen Sie Ihr Interesse an einem persönlichen Gespräch, ohne sich dafür zu rechtfertigen oder übermässig zu bedanken.",
          "Ein kurzer, freundlicher Abschluss reicht vollkommen aus. In der Schweiz wird als Grussformel üblicherweise «Freundliche Grüsse» ohne nachfolgendes Komma verwendet.",
        ],
      },
      {
        heading: "Checkliste: Ist Ihr Motivationsschreiben überzeugend?",
        paragraphs: [],
        checklist: [
          "Weckt mein Einstieg Interesse, ohne allgemeine Standardformulierungen zu verwenden?",
          "Ist klar erkennbar, weshalb ich mich für die Stelle interessiere?",
          "Ergänzt mein Motivationsschreiben den Lebenslauf sinnvoll?",
          "Sind meine wichtigsten Fähigkeiten und Erfahrungen sichtbar?",
          "Stelle ich einen nachvollziehbaren Bezug zur Stellenausschreibung her?",
          "Wirkt der Text persönlich und authentisch?",
          "Ist das Schreiben übersichtlich und verständlich formuliert?",
          "Habe ich sämtliche Angaben und die Rechtschreibung überprüft?",
        ],
      },
      {
        heading: "Fazit: Ein gutes Motivationsschreiben sollte zu Ihnen passen",
        paragraphs: [
          "Ein überzeugendes Motivationsschreiben muss nicht möglichst aussergewöhnlich klingen. Viel wichtiger ist, dass Ihre Motivation verständlich wird und Ihre Erfahrungen sinnvoll mit der ausgeschriebenen Stelle verbunden werden.",
          "Verzichten Sie auf unnötige Floskeln, übertriebene Selbstbeschreibungen und allgemeine Formulierungen. Ein persönlicher, klar strukturierter Text vermittelt häufig mehr als ein kompliziert formuliertes Schreiben.",
        ],
      },
      {
        heading: "Ihr Motivationsschreiben professionell überprüfen lassen",
        links: [
          { before: "", text: "Mehr über unsere Unterstützung beim Motivationsschreiben erfahren", to: "/motivationsschreiben-schreiben-lassen", after: "." },
        ],
        paragraphs: [
          "Sie sind sich unsicher, ob Ihr Motivationsschreiben Ihre Stärken überzeugend vermittelt oder ausreichend auf die gewünschte Stelle ausgerichtet ist?",
          "Die Bewerbungswerkstatt unterstützt Sie dabei, Ihr bestehendes Motivationsschreiben zu optimieren oder individuell neu erstellen zu lassen.",
        ],
      },
      {
        heading: "Quellen und weiterführende Informationen",
        paragraphs: [],
        sources: [
          { label: "arbeit.swiss – Bewerbungstipps", href: "https://www.arbeit.swiss/de/stellensuchende/bewerbungstipps" },
          { label: "Universität Zürich – Motivationsschreiben", href: "https://www.careerservices.uzh.ch/de/ratgeber/bewerbung.html" },
          { label: "ZHAW – Motivationsschreiben", href: "https://www.zhaw.ch/de/studium/nach-dem-studium/career-services/bewerbungsunterlagen" },
          { label: "Bewerbungswerkstatt – Lebenslauf Schweiz: 7 typische Fehler", href: "/ratgeber/lebenslauf-fehler-schweiz" },
        ],
      },
    ],
    faq: [
      { q: "Wie lang sollte ein Motivationsschreiben sein?", a: "In der Regel ist eine A4-Seite eine gute Orientierung. Entscheidend ist, dass Sie Ihre Motivation und die wichtigsten Qualifikationen verständlich darstellen." },
      { q: "Muss ich für jede Bewerbung ein neues Motivationsschreiben erstellen?", a: "Sie müssen nicht jedes Mal vollständig neu beginnen. Die Motivation und der Bezug zur Stelle sollten jedoch individuell angepasst werden." },
      { q: "Ist ein Motivationsschreiben in der Schweiz Pflicht?", a: "Nicht bei jeder Bewerbung. Ob ein separates Schreiben verlangt wird, hängt vom Unternehmen und dem jeweiligen Bewerbungsprozess ab." },
      { q: "Kann ich mein Motivationsschreiben mit ChatGPT erstellen?", a: "KI kann beim Formulieren und Überprüfen helfen. Achten Sie jedoch darauf, dass der fertige Text Ihre tatsächlichen Erfahrungen wiedergibt und nicht aus allgemeinen Standardformulierungen besteht." },
      { q: "Was ist wichtiger: Lebenslauf oder Motivationsschreiben?", a: "Beide Dokumente erfüllen unterschiedliche Aufgaben. Der Lebenslauf vermittelt einen Überblick über Ihre Qualifikationen und Erfahrungen. Das Motivationsschreiben ergänzt diese Informationen um Ihre Motivation und den Bezug zur Stelle." },
    ],
    ctaTitle: "Sie möchten Ihr Motivationsschreiben professionell prüfen lassen?",
    ctaText: `Der Erstkontakt ist kostenlos und unverbindlich; das separate Analysegespräch kostet CHF ${consultationPrices.analysis} inkl. MWST.`,
  }),
  motivationEn: en({
    path: "/en/guide/cover-letter-switzerland",
    alternate: "/ratgeber/motivationsschreiben-schweiz",
    navLabel: "Guide: Cover letters",
    type: "article",
    title: "Cover Letter in Switzerland: Structure, Tips & Checklist",
    description: "Write a clear, personal cover letter for Switzerland: introductions, structure, relevant strengths and common mistakes, with a checklist and FAQs.",
    eyebrow: "Guides / Cover letters",
    h1: "Cover Letter in Switzerland: What Really Matters",
    intro: "Many cover letters begin with similar phrases and contain statements that could apply to almost any job application. Yet a cover letter is an opportunity to introduce yourself more personally and explain why your experience makes you a suitable candidate for a particular position. An effective cover letter does not need to be particularly creative or complicated. What matters is that your motivation is understandable and your qualifications are relevant to the role. So what makes a good cover letter for the Swiss job market, and which mistakes should you avoid?",
    dates: { published: "2026-12-12", modified: "2026-12-12" },
    sections: [{"heading": "1. Start with an Introduction That Captures Attention", "paragraphs": ["The opening sentence should immediately give the reader a reason to continue reading.", "Avoid generic introductions that simply state you are applying for the advertised position. The recruiter already knows that.", "Instead, use the opening to highlight your motivation or a particularly relevant aspect of your professional background.", "Consider what interests you about the position and what makes your experience relevant to the employer.", "A good introduction should create interest while remaining credible and professional.", "There is no need for exaggerated enthusiasm or unnecessarily creative language."]}, {"heading": "2. Do Not Simply Repeat Your CV", "paragraphs": ["One common weakness of cover letters is that they mainly summarise the applicant’s professional history.", "That is already the purpose of the CV.", "Your cover letter should complement your CV by explaining why your previous experience is relevant to the position you are applying for.", "Focus on the qualifications and professional experiences that directly relate to the job requirements.", "Not every previous responsibility needs to be mentioned.", "What matters is that the reader understands why your background makes you a suitable candidate."], "links": [{"before": "For help presenting your experience clearly, explore our ", "text": "Swiss CV writing service", "to": "/en/swiss-cv-writing", "after": "."}]}, {"heading": "3. Make a Clear Connection to the Position", "paragraphs": ["A good cover letter should demonstrate that you have carefully considered the advertised position.", "Read the job description and identify the responsibilities and qualifications that are particularly important.", "Then consider which of your existing skills and experiences relate to these requirements.", "The aim is not to repeat the entire job advertisement.", "Instead, highlight the qualifications you genuinely possess and explain their relevance to the position.", "A cover letter tailored to a specific role is generally more informative than a standard text that could be sent to numerous employers."]}, {"heading": "4. Make Your Strengths Understandable", "paragraphs": ["Teamwork, reliability, flexibility and motivation are frequently mentioned in job applications.", "However, simply listing positive characteristics tells the reader relatively little about how someone actually works.", "Consider which personal and professional strengths are particularly relevant to the position.", "Think about how these strengths have been reflected in your previous professional experience.", "You do not need to present yourself as more experienced or qualified than you really are.", "An effective cover letter should provide a credible and individual impression of your abilities rather than rely on an extensive list of positive characteristics."]}, {"heading": "5. Avoid Generic AI-Generated Language", "paragraphs": ["Artificial intelligence can be helpful when preparing a cover letter.", "AI tools can support the writing process by organising ideas, improving clarity or identifying language errors.", "However, using AI-generated text without carefully reviewing it can result in a cover letter that feels generic or impersonal.", "Overly enthusiastic statements, exaggerated descriptions and complicated language often reveal little about the applicant’s actual experience.", "Make sure that the wording reflects your professional background and that you feel comfortable with the way you are presenting yourself.", "Your cover letter should sound professional while maintaining your personal voice."]}, {"heading": "6. Keep the Structure Clear and Easy to Read", "paragraphs": ["A cover letter should be well organised and easy to follow.", "As a general guideline, one A4 page is sufficient for most applications. If an employer uses an online application form, follow the instructions provided.", "A clear structure typically includes:", "Use clearly separated paragraphs and avoid unnecessary repetition.", "Long, complicated sentences can make a cover letter difficult to read.", "A well-structured document helps the reader identify the most relevant information without unnecessary effort."], "list": ["An introduction that establishes a relevant connection to the position", "Your most important professional qualifications", "The connection between your experience and the job requirements", "A short, professional conclusion"]}, {"heading": "7. End Your Cover Letter Confidently and Professionally", "paragraphs": ["The final paragraph deserves just as much attention as the introduction.", "Avoid ending your letter in an overly apologetic or uncertain tone.", "You have presented your experience, qualifications and motivation. The conclusion should reinforce this professional impression.", "Express your interest in discussing the opportunity further without excessive gratitude or exaggerated statements.", "A short, polite conclusion is sufficient.", "When applying to a Swiss company, pay attention to the language and conventions of the job advertisement. English-language applications should use an appropriate English closing."]}, {"heading": "Checklist: Is Your Cover Letter Effective?", "paragraphs": ["Before submitting your application, ask yourself:"], "checklist": ["Does my introduction create interest without relying on generic phrases?", "Is it clear why I am interested in this position?", "Does my cover letter complement rather than repeat my CV?", "Are my most relevant skills and experiences clearly presented?", "Have I established a meaningful connection to the job requirements?", "Does the text sound personal and authentic?", "Is the document clearly structured and easy to read?", "Have I checked all details, spelling and formatting?"]}, {"heading": "Conclusion: A Good Cover Letter Should Reflect Who You Are", "paragraphs": ["An effective cover letter does not need to sound extraordinary.", "What matters is that your motivation is understandable and your professional experience is meaningfully connected to the position.", "Avoid unnecessary clichés, exaggerated descriptions and generic wording.", "A personal, clearly structured letter often communicates more effectively than an unnecessarily complicated one."]}, {"heading": "Professional Support with Your Swiss Cover Letter", "paragraphs": ["Are you unsure whether your cover letter presents your strengths clearly or addresses the requirements of the position?", "At Bewerbungswerkstatt, we help job seekers review, improve and prepare individual cover letters tailored to positions in Switzerland.", "Our approach focuses on your actual experience, professional goals and the requirements of your desired role."], "links": [{"before": "", "text": "Learn more about our cover letter service in Switzerland", "to": "/en/cover-letter-switzerland", "after": "."}]}, {"heading": "Sources and Further Reading", "paragraphs": [], "sources": [{"label": "arbeit.swiss – Official Swiss Job Application Guidance", "href": "https://www.arbeit.swiss/de/stellensuchende/bewerbungstipps"}, {"label": "University of Zurich – Cover Letter Guidance", "href": "https://www.careerservices.uzh.ch/de/ratgeber/bewerbung.html"}, {"label": "ZHAW – Motivation Letter Guidance", "href": "https://www.zhaw.ch/de/studium/nach-dem-studium/career-services/bewerbungsunterlagen"}, {"label": "Bewerbungswerkstatt – Applying for Jobs in Switzerland", "href": "/en/guide/applying-for-jobs-in-switzerland"}]}],
    faq: [{"q": "How long should a cover letter be in Switzerland?", "a": "One A4 page is generally a useful guideline. The most important factor is presenting your motivation and relevant qualifications clearly and concisely."}, {"q": "Do I need a new cover letter for every application?", "a": "You can reuse an existing structure, but your motivation and the connection to the position should be adapted to each application."}, {"q": "Is a cover letter mandatory in Switzerland?", "a": "Not for every application. Whether a cover letter is required depends on the employer and the application process. Always follow the instructions in the job advertisement."}, {"q": "Can I use ChatGPT to write my cover letter?", "a": "AI can help you structure, edit and review your text. However, the final letter should accurately reflect your experience and avoid generic or exaggerated statements."}, {"q": "What is more important: the CV or the cover letter?", "a": "Both documents serve different purposes. Your CV provides an overview of your professional experience and qualifications. The cover letter explains your motivation and connects your background to the position."}],
    ctaTitle: "Would you like professional feedback on your cover letter?",
    ctaText: `First contact is free and non-binding; the separate analysis meeting costs CHF ${consultationPrices.analysis} including VAT.`,
  }),
  atsDe: de({
    "path": "/ratgeber/ats-lebenslauf-schweiz",
      "alternate": "/en/guide/ats-cv-switzerland",
      "navLabel": "Ratgeber: ATS und KI",
      "type": "article",
      "title": "ATS-Lebenslauf Schweiz: KI, Layout und passende Keywords",
      "description": "ATS-Lebenslauf Schweiz: Wie Bewerbungssoftware und KI funktionieren und worauf es bei Layout, Keywords und Dateiformaten ankommt – mit Checkliste und FAQ.",
      "eyebrow": "Ratgeber / Lebenslauf & KI",
      "h1": "ATS und KI im Bewerbungsprozess: Worauf es beim Lebenslauf wirklich ankommt",
      "intro": "Ein Lebenslauf soll übersichtlich, professionell und optisch ansprechend sein. Doch bei Online-Bewerbungen gibt es einen weiteren Punkt, der zunehmend Aufmerksamkeit verdient: die technische Lesbarkeit. Viele Unternehmen nutzen Bewerbermanagementsysteme, um eingehende Bewerbungen zu erfassen und zu verwalten. Einige dieser Systeme können Informationen aus Lebensläufen automatisch auslesen, nach bestimmten Kriterien suchen oder mithilfe künstlicher Intelligenz mit Stellenanforderungen vergleichen. Das bedeutet allerdings nicht, dass jede Bewerbung automatisch von einer KI beurteilt oder aussortiert wird. Was steckt hinter diesen Systemen? Welche Rolle spielen Design und Formulierungen? Und wie lässt sich ein Lebenslauf gestalten, der sowohl Menschen als auch Bewerbungssoftware überzeugt?",
      "dates": {
        "published": "2026-12-12",
        "modified": "2026-12-12"
      },
      "sections": [
        {
          "heading": "1. Was ist ein ATS und wie funktioniert es?",
          "paragraphs": [
            "ATS steht für Applicant Tracking System. Dabei handelt es sich um eine Software, mit der Unternehmen Bewerbungen erfassen, organisieren und während des Rekrutierungsprozesses verwalten.",
            "Je nach System stehen unterschiedliche Funktionen zur Verfügung.",
            "Eine davon ist das sogenannte CV-Parsing. Dabei versucht die Software, Informationen aus einem Lebenslauf automatisch zu erkennen und bestimmten Feldern zuzuordnen.",
            "Dazu können beispielsweise persönliche Kontaktdaten, berufliche Stationen, Ausbildungsabschlüsse und Fachkenntnisse gehören.",
            "Andere Funktionen ermöglichen es Personalverantwortlichen, Bewerbungen nach bestimmten Kriterien zu durchsuchen oder miteinander zu vergleichen.",
            "Ein ATS ist jedoch nicht automatisch ein KI-System. Und nicht jede eingesetzte Software bewertet die Eignung einer Person selbstständig.",
            "Welche Funktionen ein Unternehmen verwendet, hängt vom jeweiligen System und dessen Konfiguration ab."
          ]
        },
        {
          "heading": "2. Werden Bewerbungen automatisch von KI aussortiert?",
          "paragraphs": [
            "Diese Frage lässt sich nicht pauschal mit Ja oder Nein beantworten.",
            "Einige moderne Bewerbermanagementsysteme verfügen über KI-Funktionen, die den Inhalt eines Lebenslaufs analysieren und mit den Anforderungen einer Stelle vergleichen.",
            "Greenhouse bietet beispielsweise eine KI-gestützte Talent-Matching-Funktion. Diese kann Berufserfahrung, Fachkenntnisse und weitere Qualifikationen aus einem Lebenslauf berücksichtigen.",
            "Gemäss der offiziellen Produktdokumentation trifft diese Funktion jedoch keine automatischen Zu- oder Absageentscheidungen.",
            "Auch Workday bietet mit HiredScore eine Funktion, die Qualifikationen aus Bewerbungen mit Stellenanforderungen vergleicht und Personalverantwortlichen entsprechende Auswertungen bereitstellt.",
            "Daneben gibt es Systeme, bei denen Bewerbungen aufgrund bestimmter Antworten in Online-Formularen automatisch ausgeschlossen werden können.",
            "Entscheidend ist deshalb die Unterscheidung zwischen dem automatischen Auslesen eines Lebenslaufs, einer softwaregestützten Eignungsbewertung und einer tatsächlichen Bewerbungsentscheidung.",
            "Nicht jeder dieser Schritte findet bei jedem Arbeitgeber statt."
          ]
        },
        {
          "heading": "3. Kann ein aufwendiges CV-Design problematisch sein?",
          "paragraphs": [
            "Ein modernes Design kann einen Lebenslauf optisch aufwerten und dafür sorgen, dass wichtige Informationen besser zur Geltung kommen.",
            "Problematisch wird es, wenn die Gestaltung die Lesbarkeit beeinträchtigt.",
            "Der ATS-Anbieter Greenhouse weist in seiner technischen Dokumentation ausdrücklich darauf hin, dass bestimmte Formatierungen das automatische Auslesen erschweren können.",
            "Dazu gehören insbesondere:",
            "Auch die Berufs-, Studien- und Laufbahnberatung des Kantons Bern empfiehlt für Online-Bewerbungen ein einfaches Layout ohne komplexe Grafiken.",
            "Das bedeutet nicht, dass ein Lebenslauf auf Design verzichten muss.",
            "Eine klare Typografie, dezente Farben, sinnvolle Abstände und ein einheitlicher Aufbau können einen professionellen Eindruck vermitteln, ohne die technische Lesbarkeit unnötig zu erschweren.",
            "Wer auf eine möglichst robuste Darstellung Wert legt, ist mit einer klar strukturierten, einspaltigen Gestaltung gut beraten.",
            "Mehrspaltige Lebensläufe funktionieren bei manchen Systemen ebenfalls. Eine einwandfreie Verarbeitung lässt sich jedoch nicht für jede Software garantieren."
          ],
          "list": [
            "Komplexe Tabellen und mehrspaltige Layouts",
            "Grafische Elemente, die wichtige Textinformationen enthalten",
            "Textfelder mit persönlichen Angaben",
            "Ungewöhnliche Anordnungen von Überschriften und Inhalten",
            "Dokumente, die hauptsächlich aus Bildern bestehen"
          ]
        },
        {
          "heading": "4. Welche Rolle spielen Keywords im Lebenslauf?",
          "paragraphs": [
            "Neben dem Layout ist auch der tatsächliche Inhalt des Lebenslaufs wichtig.",
            "Manche Bewerbermanagementsysteme ermöglichen es Personalverantwortlichen, gezielt nach Berufsbezeichnungen, Fachkenntnissen oder anderen Begriffen zu suchen.",
            "Greenhouse dokumentiert beispielsweise eine Suchfunktion, bei der bestimmte Suchbegriffe exakt mit dem Bewerbungstext übereinstimmen müssen.",
            "Andere Systeme können mithilfe von KI auch inhaltliche Zusammenhänge zwischen unterschiedlichen Begriffen erkennen.",
            "Deshalb ist es sinnvoll, die eigene Berufserfahrung und die vorhandenen Fachkenntnisse möglichst klar und verständlich darzustellen.",
            "Achten Sie insbesondere darauf, dass:",
            "Verwenden Sie dabei die üblichen Fachbegriffe Ihrer Branche und berücksichtigen Sie die Sprache der Stellenausschreibung.",
            "Es gibt allerdings keine allgemeingültige Liste von Wörtern, die in jedem Lebenslauf vorkommen müssen.",
            "Auch das wiederholte Einfügen möglichst vieler Keywords macht einen Lebenslauf nicht automatisch besser.",
            "Entscheidend ist, dass die genannten Kenntnisse tatsächlich vorhanden sind und sinnvoll in den beruflichen Werdegang eingeordnet werden."
          ],
          "list": [
            "Ihre beruflichen Funktionen nachvollziehbar bezeichnet sind.",
            "Relevante Fachkenntnisse ausdrücklich erkennbar werden.",
            "Tatsächlich beherrschte Programme und Technologien korrekt benannt sind.",
            "Wichtige Ausbildungen und Zertifizierungen vollständig aufgeführt werden.",
            "Ihre Erfahrungen einen Bezug zur gewünschten Stelle erkennen lassen."
          ]
        },
        {
          "heading": "5. Wie wichtig ist das Dateiformat?",
          "paragraphs": [
            "Bei Online-Bewerbungen spielt auch das verwendete Dateiformat eine Rolle.",
            "Viele Unternehmen verlangen Lebensläufe als PDF. Andere akzeptieren oder bevorzugen Word-Dokumente.",
            "Das Bewerbermanagementsystem Greenhouse unterstützt beispielsweise sowohl PDF als auch DOCX und weitere Textformate.",
            "Wichtiger als die alleinige Wahl des Formats ist, dass der enthaltene Text technisch verarbeitet werden kann.",
            "Ein Lebenslauf, der lediglich als Bild gespeichert wurde, kann beim automatischen Auslesen Schwierigkeiten verursachen.",
            "Achten Sie deshalb darauf, dass der Text Ihres Dokuments tatsächlich auswählbar und kopierbar bleibt.",
            "Bevor Sie Ihre Bewerbung versenden, sollten Sie zudem überprüfen, ob beim PDF-Export sämtliche Informationen vollständig erhalten bleiben und die Reihenfolge der Inhalte nachvollziehbar ist.",
            "Eine solche Kontrolle kann technische Probleme sichtbar machen. Sie ersetzt jedoch keinen Test mit der tatsächlich eingesetzten Bewerbungssoftware.",
            "Massgebend bleiben immer die Dateivorgaben des jeweiligen Arbeitgebers."
          ]
        },
        {
          "heading": "6. Muss auch das Motivationsschreiben für KI optimiert werden?",
          "paragraphs": [
            "Beim Motivationsschreiben steht weiterhin die persönliche und fachliche Motivation für eine Stelle im Vordergrund.",
            "Es sollte verständlich erklären, weshalb Sie sich für die Position interessieren und welche Erfahrungen Sie dafür mitbringen.",
            "Ob und wie ein Motivationsschreiben von Bewerbungssoftware analysiert wird, hängt vom jeweiligen System ab.",
            "Bei manchen KI-Matching-Funktionen stehen vor allem die Informationen aus dem Lebenslauf im Mittelpunkt.",
            "Deshalb sollten wichtige Qualifikationen nicht ausschliesslich im Motivationsschreiben erwähnt werden.",
            "Achten Sie auch hier auf eine klare Struktur, ein gut lesbares Dateiformat und einen nachvollziehbaren Bezug zur Stellenausschreibung.",
            "Ein Motivationsschreiben muss nicht für einen Algorithmus formuliert werden. Es sollte vor allem persönlich, glaubwürdig und verständlich bleiben."
          ],
          "links": [
            {
              "before": "Weitere Hinweise finden Sie in unserem ",
              "text": "Ratgeber zum Motivationsschreiben",
              "to": "/ratgeber/motivationsschreiben-schweiz",
              "after": "."
            }
          ]
        },
        {
          "heading": "7. Was bedeutet das für Bewerbungen in der Schweiz?",
          "paragraphs": [
            "Die grundlegenden Empfehlungen zur technischen Lesbarkeit gelten auch für Bewerbungen in der Schweiz.",
            "Gleichzeitig sollten Sie die hiesigen Bewerbungsgewohnheiten berücksichtigen.",
            "Dazu gehören eine übersichtliche Darstellung des beruflichen Werdegangs, nachvollziehbare Zeitangaben und eine verständliche Beschreibung der bisherigen Tätigkeiten.",
            "Auch die verwendete Sprache sollte zur ausgeschriebenen Stelle passen.",
            "Bei Bewerbungen in der Deutschschweiz empfiehlt sich die Schweizer Rechtschreibung mit «ss» anstelle von «ß».",
            "Die ZHAW weist ausserdem darauf hin, dass KI-generierte Texte nicht ungeprüft übernommen werden sollten. Gerade übertriebene oder stark standardisierte Formulierungen können unpersönlich wirken.",
            "Ein technisch gut lesbarer CV sollte deshalb weiterhin individuell auf den beruflichen Werdegang und die angestrebte Position abgestimmt sein.",
            "Technische Optimierung und authentische Darstellung schliessen sich nicht aus."
          ]
        },
        {
          "heading": "Checkliste: Ist Ihr Lebenslauf gut lesbar?",
          "paragraphs": [
            "Bevor Sie Ihren Lebenslauf für eine Online-Bewerbung verwenden, sollten Sie folgende Punkte überprüfen:"
          ],
          "checklist": [
            "Ist mein Lebenslauf übersichtlich und klar strukturiert?",
            "Sind alle wichtigen Angaben als normaler Text vorhanden?",
            "Vermeide ich unnötig komplexe Tabellen und grafische Elemente?",
            "Bleiben beim PDF-Export alle Informationen erhalten?",
            "Lassen sich die Inhalte im PDF markieren und kopieren?",
            "Sind meine beruflichen Funktionen und Fachkenntnisse eindeutig erkennbar?",
            "Berücksichtigt mein CV die wichtigsten Anforderungen der gewünschten Stelle?",
            "Habe ich die Vorgaben des Bewerbungsportals überprüft?"
          ]
        },
        {
          "heading": "Fazit: Ein guter Lebenslauf sollte Menschen und Software überzeugen",
          "paragraphs": [
            "Ein professioneller Lebenslauf muss nicht zwischen einer ansprechenden Gestaltung und technischer Lesbarkeit wählen.",
            "Entscheidend ist, dass der Inhalt verständlich, klar strukturiert und individuell auf die angestrebte Stelle ausgerichtet ist.",
            "Ein aufwendiges Design allein macht einen CV nicht besser. Genauso wenig garantiert eine hohe Keyword-Dichte eine erfolgreiche Bewerbung.",
            "Am wichtigsten bleibt, dass Ihre tatsächlichen Erfahrungen und Qualifikationen erkennbar sind."
          ]
        },
        {
          "heading": "Ihren Lebenslauf professionell überprüfen lassen",
          "paragraphs": [
            "Sie möchten Ihren Lebenslauf modern gestalten und gleichzeitig auf eine übersichtliche, technisch gut lesbare Struktur achten?",
            "Die Bewerbungswerkstatt unterstützt Sie dabei, Ihre beruflichen Erfahrungen und Fachkenntnisse verständlich, individuell und professionell darzustellen."
          ],
          "links": [
            {
              "before": "",
              "text": "Mehr zur persönlichen Lebenslauf-Beratung erfahren",
              "to": "/lebenslauf-schreiben-lassen",
              "after": "."
            },
            {
              "before": "Weitere Hinweise finden Sie in unserem ",
              "text": "Ratgeber über die sieben typischen Lebenslauf-Fehler",
              "to": "/ratgeber/lebenslauf-fehler-schweiz",
              "after": "."
            }
          ]
        },
        {
          "heading": "Quellen und weiterführende Informationen",
          "paragraphs": [
            "Die technischen Aussagen dieses Artikels basieren insbesondere auf folgenden Originalquellen:",
            "Recherche- und Quellenstand: Dezember 2026. Die beschriebenen Softwarefunktionen können je nach Produktversion und Konfiguration variieren."
          ],
          "sources": [
            {
              "label": "Greenhouse – Unsuccessful Resume Parse",
              "href": "https://support.greenhouse.io/hc/en-us/articles/200989175-Unsuccessful-resume-parse"
            },
            {
              "label": "Greenhouse – Talent Filtering",
              "href": "https://support.greenhouse.io/hc/en-us/articles/27104809835291-Talent-Filtering"
            },
            {
              "label": "Greenhouse – Talent Matching, Data Processing FAQ",
              "href": "https://support.greenhouse.io/hc/en-us/articles/41131616864283-Talent-Matching-Data-Processing-FAQ"
            },
            {
              "label": "Workday – HiredScore Fit & Gap",
              "href": "https://doc.workday.com/hiredscore/en-us/workday-hiredscore/recruiter-productivity-/concept--fit---gap.html"
            },
            {
              "label": "Workable – Automatische Ausschlussfragen im Bewerbungsformular",
              "href": "https://help.workable.com/hc/en-us/articles/115012238688-Auto-disqualify-candidates-using-application-form-questions"
            },
            {
              "label": "Kanton Bern – Bewerbung",
              "href": "https://www.bst.bkd.be.ch/de/start/themen/berufseinstieg-laufbahn/berufseinstieg/bewerbung.html"
            },
            {
              "label": "ZHAW – KI und dein CV",
              "href": "https://career.sml.zhaw.ch/de/fuer-studierende/tipps-tools/cv-und-motivationsschreiben/ki-und-dein-cv/"
            }
          ]
        }
      ],
      "faq": [
        {
          "q": "Was bedeutet ATS-optimierter Lebenslauf?",
          "a": "Damit ist ein Lebenslauf gemeint, dessen Struktur und Inhalte so gestaltet sind, dass Bewerbermanagementsysteme die Informationen möglichst zuverlässig verarbeiten können. Eine einheitliche technische Zertifizierung für sämtliche ATS-Systeme gibt es nicht."
        },
        {
          "q": "Wird ein Lebenslauf mit zwei Spalten automatisch aussortiert?",
          "a": "Nein, das lässt sich nicht allgemein behaupten. Mehrspaltige Layouts können bei bestimmten Systemen Schwierigkeiten beim Auslesen verursachen. Daraus folgt jedoch nicht automatisch eine Ablehnung."
        },
        {
          "q": "Ist ein PDF oder ein Word-Dokument besser?",
          "a": "Beide Formate können geeignet sein. Wichtig sind die Vorgaben des Arbeitgebers und eine technisch gut lesbare Dokumentstruktur."
        },
        {
          "q": "Muss ich Keywords aus dem Stelleninserat übernehmen?",
          "a": "Relevante Fachbegriffe sollten in Ihrem Lebenslauf erkennbar sein, sofern Sie die entsprechenden Qualifikationen tatsächlich mitbringen. Eine möglichst häufige Wiederholung von Schlüsselwörtern ist dagegen nicht sinnvoll."
        },
        {
          "q": "Kann KI erkennen, ob ich für eine Stelle geeignet bin?",
          "a": "Bestimmte KI-Systeme können vorhandene Qualifikationen mit Stellenanforderungen vergleichen. Eine solche Auswertung ist jedoch nicht mit einer vollständigen Beurteilung Ihrer persönlichen oder beruflichen Eignung gleichzusetzen."
        },
        {
          "q": "Kann ich garantieren, dass mein Lebenslauf von jedem ATS gelesen wird?",
          "a": "Nein. Da sich Bewerbermanagementsysteme technisch unterscheiden, gibt es keine allgemein gültige Garantie. Eine klare Struktur und gut verarbeitbare Textinhalte können die Voraussetzungen für eine zuverlässige Erkennung verbessern."
        }
      ],
      "ctaTitle": "Sie möchten Ihren Lebenslauf professionell prüfen lassen?",
    ctaText: `Der Erstkontakt ist kostenlos und unverbindlich; das separate Analysegespräch kostet CHF ${consultationPrices.analysis} inkl. MWST.`,
  }),
  atsEn: en({
    "path": "/en/guide/ats-cv-switzerland",
      "alternate": "/ratgeber/ats-lebenslauf-schweiz",
      "navLabel": "Guide: ATS and AI",
      "type": "article",
      "title": "ATS and AI in Swiss Job Applications: CV Tips & Keywords",
      "description": "ATS-friendly CVs for Switzerland: learn how recruitment software and AI work, with practical guidance on layouts, keywords, file formats, a checklist and FAQs.",
      "eyebrow": "Guides / CVs & AI",
      "h1": "ATS and AI in Swiss Job Applications: What Really Matters for Your CV",
      "intro": "A CV should be clear, professional and visually appealing. However, when applying for jobs online, another aspect is becoming increasingly important: technical readability. Many companies use applicant tracking systems (ATS) to collect and manage job applications. Some of these systems can automatically extract information from CVs, search for specific qualifications or use artificial intelligence to compare applicants' profiles with job requirements. However, this does not mean that every application is automatically evaluated or rejected by AI. How do these systems work? What role do CV design and wording play? And how can you prepare a CV that is easy for both recruiters and recruitment software to read?",
      "dates": {
        "published": "2026-12-12",
        "modified": "2026-12-12"
      },
      "sections": [
        {
          "heading": "1. What Is an ATS and How Does It Work?",
          "paragraphs": [
            "ATS stands for Applicant Tracking System. It is software that companies use to collect, organise and manage applications throughout the recruitment process.",
            "Different systems offer different features.",
            "One of these is known as CV parsing. This is the process through which software attempts to identify information in a CV and assign it to structured fields.",
            "This information may include contact details, employment history, educational qualifications and professional skills.",
            "Other features allow recruiters to search applications for specific criteria or compare candidate profiles.",
            "However, an ATS is not necessarily an AI system. Not every recruitment platform independently evaluates whether a candidate is suitable for a position.",
            "The functions used depend on the software and how the employer has configured it."
          ]
        },
        {
          "heading": "2. Are Job Applications Automatically Rejected by AI?",
          "paragraphs": [
            "There is no simple yes-or-no answer to this question.",
            "Some modern applicant tracking systems include AI-powered features that analyse CV content and compare qualifications with the requirements of a particular position.",
            "Greenhouse, for instance, offers an AI-powered Talent Matching feature. It can consider professional experience, skills and other qualifications extracted from a CV.",
            "According to its official product documentation, this feature does not automatically make decisions to accept or reject applicants.",
            "Workday also offers a feature called HiredScore, which compares qualifications with job requirements and provides recruiters with information to support their assessment.",
            "In addition, some recruitment systems allow employers to automatically reject applications based on specific answers provided in online application forms.",
            "It is therefore important to distinguish between automatically extracting CV information, assessing qualifications with software and making an actual hiring decision.",
            "Not all these steps are part of every employer's recruitment process."
          ]
        },
        {
          "heading": "3. Can a Complex CV Design Cause Problems?",
          "paragraphs": [
            "A modern design can make a CV more attractive and help important information stand out.",
            "However, problems can arise when the layout affects readability.",
            "The ATS provider Greenhouse explicitly states in its technical documentation that certain formatting choices can make automatic CV parsing more difficult.",
            "These include:",
            "The career guidance services of the Canton of Bern also recommend using a simple layout without complex graphics for online job applications.",
            "This does not mean that you have to sacrifice good design.",
            "Clear typography, subtle colours, appropriate spacing and a consistent structure can create a professional appearance without unnecessarily compromising technical readability.",
            "If you want a particularly robust format, a clearly structured, single-column layout is generally a sensible choice.",
            "Multi-column CVs may also work with certain systems. However, accurate processing cannot be guaranteed across every recruitment platform."
          ],
          "list": [
            "Complex tables and multi-column layouts",
            "Graphics containing important text information",
            "Text boxes containing personal details",
            "Unusual arrangements of headings and content",
            "Documents consisting mainly of images"
          ]
        },
        {
          "heading": "4. How Important Are Keywords in a CV?",
          "paragraphs": [
            "Besides the layout, the actual content of your CV plays an important role.",
            "Some applicant tracking systems allow recruiters to search specifically for job titles, professional skills or other terms.",
            "For instance, Greenhouse documents a search feature where certain keywords must match the application text exactly.",
            "Other systems can use AI to identify relationships between different terms and concepts.",
            "It is therefore important to describe your professional experience and qualifications clearly.",
            "Pay particular attention to whether:",
            "Use commonly recognised terminology from your professional field and consider the language used in the job advertisement.",
            "However, there is no universal list of keywords that every CV must contain.",
            "Repeating as many keywords as possible does not automatically improve a CV.",
            "What matters is that the qualifications you mention are genuine and presented in a meaningful professional context."
          ],
          "list": [
            "Your previous job titles are clearly identified.",
            "Relevant professional skills are explicitly mentioned.",
            "Software applications and technologies you actually know are correctly named.",
            "Important educational qualifications and certifications are included.",
            "Your experience demonstrates a connection to the position you are applying for."
          ]
        },
        {
          "heading": "5. How Important Is the File Format?",
          "paragraphs": [
            "The file format can also affect how online applications are processed.",
            "Many employers request CVs in PDF format. Others accept or prefer Word documents.",
            "Greenhouse, for instance, supports PDF, DOCX and several other text-based formats.",
            "More important than the format alone is whether the text within the document can be processed correctly.",
            "A CV saved entirely as an image may cause difficulties during automatic parsing.",
            "Make sure the text in your document can be selected and copied.",
            "Before submitting your application, check that all information remains complete when exporting the CV to PDF and that the reading order is logical.",
            "This type of check may reveal technical problems, but it cannot replace testing with the recruitment software actually used by an employer.",
            "Always follow the file format requirements stated in the job advertisement or application portal."
          ]
        },
        {
          "heading": "6. Does Your Cover Letter Also Need to Be Optimised for AI?",
          "paragraphs": [
            "The main purpose of a cover letter remains to communicate your professional and personal motivation for applying to a particular position.",
            "It should clearly explain why you are interested in the role and which relevant experiences you bring.",
            "Whether and how recruitment software analyses cover letters depends on the system.",
            "Some AI-powered matching features primarily focus on information extracted from CVs.",
            "For this reason, important qualifications should not be mentioned exclusively in your cover letter.",
            "Your cover letter should also have a clear structure, a readable file format and a meaningful connection to the job requirements.",
            "There is no need to write your cover letter specifically for an algorithm. Above all, it should remain personal, credible and easy to understand."
          ],
          "links": [
            {
              "before": "Read more in our ",
              "text": "Swiss cover letter guide",
              "to": "/en/guide/cover-letter-switzerland",
              "after": "."
            }
          ]
        },
        {
          "heading": "7. What Does This Mean for Job Applications in Switzerland?",
          "paragraphs": [
            "The general recommendations for technical readability also apply to job applications in Switzerland.",
            "At the same time, you should consider local application conventions.",
            "These include a clear presentation of your professional background, understandable employment dates and accurate descriptions of previous responsibilities.",
            "The language of your application should also match the position.",
            "When applying in German-speaking Switzerland, Swiss Standard German is generally appropriate, including the use of “ss” rather than the German “ß”.",
            "The Zurich University of Applied Sciences (ZHAW) also advises applicants not to use AI-generated text without carefully reviewing it. Exaggerated or highly standardised wording can make an application appear impersonal.",
            "A technically readable CV should therefore still be individually tailored to your professional background and the position you are applying for.",
            "Technical optimisation and an authentic presentation of your experience are not mutually exclusive."
          ]
        },
        {
          "heading": "Checklist: Is Your CV Easy to Read?",
          "paragraphs": [
            "Before submitting your CV through an online application system, consider the following questions:"
          ],
          "checklist": [
            "Is my CV clearly structured and easy to navigate?",
            "Is all essential information presented as actual text?",
            "Have I avoided unnecessarily complex tables and graphics?",
            "Does all information remain intact when exporting the CV to PDF?",
            "Can the text in my PDF be selected and copied?",
            "Are my professional roles and qualifications clearly identifiable?",
            "Does my CV reflect the most important requirements of the position?",
            "Have I followed the instructions provided by the application portal?"
          ]
        },
        {
          "heading": "Conclusion: A Good CV Should Work for People and Software",
          "paragraphs": [
            "A professional CV does not have to choose between an attractive design and technical readability.",
            "What matters is that the content is easy to understand, clearly structured and individually tailored to the position you are applying for.",
            "A sophisticated design alone does not make a CV better. Equally, including a large number of keywords does not guarantee a successful application.",
            "The most important thing is that your actual experience and qualifications are clearly recognisable."
          ]
        },
        {
          "heading": "Have Your CV Professionally Reviewed",
          "paragraphs": [
            "Would you like a modern, professional CV that also takes technical readability into account?",
            "At Bewerbungswerkstatt, we help job seekers present their professional experience and qualifications clearly, individually and professionally.",
            "We focus on your actual skills, career background and the requirements of the Swiss job market."
          ],
          "links": [
            {
              "before": "",
              "text": "Learn more about our professional Swiss CV service",
              "to": "/en/swiss-cv-writing",
              "after": "."
            },
            {
              "before": "For additional guidance, visit our ",
              "text": "guide to applying for jobs in Switzerland",
              "to": "/en/guide/applying-for-jobs-in-switzerland",
              "after": "."
            }
          ]
        },
        {
          "heading": "Sources and Further Reading",
          "paragraphs": [
            "The technical information in this article is primarily based on the following official product documentation and Swiss career guidance resources:",
            "Research and source reference date: December 2026. Software functions may vary depending on product versions and employer configurations."
          ],
          "sources": [
            {
              "label": "Greenhouse – Unsuccessful Resume Parse",
              "href": "https://support.greenhouse.io/hc/en-us/articles/200989175-Unsuccessful-resume-parse"
            },
            {
              "label": "Greenhouse – Talent Filtering",
              "href": "https://support.greenhouse.io/hc/en-us/articles/27104809835291-Talent-Filtering"
            },
            {
              "label": "Greenhouse – Talent Matching, Data Processing FAQ",
              "href": "https://support.greenhouse.io/hc/en-us/articles/41131616864283-Talent-Matching-Data-Processing-FAQ"
            },
            {
              "label": "Workday – HiredScore Fit & Gap",
              "href": "https://doc.workday.com/hiredscore/en-us/workday-hiredscore/recruiter-productivity-/concept--fit---gap.html"
            },
            {
              "label": "Workable – Automatic Candidate Disqualification",
              "href": "https://help.workable.com/hc/en-us/articles/115012238688-Auto-disqualify-candidates-using-application-form-questions"
            },
            {
              "label": "Canton of Bern – Job Application Guidance",
              "href": "https://www.bst.bkd.be.ch/de/start/themen/berufseinstieg-laufbahn/berufseinstieg/bewerbung.html"
            },
            {
              "label": "ZHAW – AI and Your CV",
              "href": "https://career.sml.zhaw.ch/de/fuer-studierende/tipps-tools/cv-und-motivationsschreiben/ki-und-dein-cv/"
            }
          ]
        }
      ],
      "faq": [
        {
          "q": "What Is an ATS-Friendly CV?",
          "a": "An ATS-friendly CV is designed so that applicant tracking systems can process its structure and content as reliably as possible. There is no universal technical certification that guarantees compatibility with every ATS platform."
        },
        {
          "q": "Will a Two-Column CV Be Automatically Rejected?",
          "a": "No. Such a general claim would be incorrect. Multi-column layouts can cause parsing difficulties in certain systems, but this does not automatically lead to rejection."
        },
        {
          "q": "Is PDF or Word Better for an ATS?",
          "a": "Both formats can be suitable. The employer's requirements and the document's technical readability are more important than choosing one format in every situation."
        },
        {
          "q": "Should I Include Keywords From the Job Advertisement?",
          "a": "Relevant professional terms should be clearly identifiable in your CV, provided you genuinely have the corresponding qualifications. Repeating keywords excessively is not a useful strategy."
        },
        {
          "q": "Can AI Determine Whether I Am Suitable for a Job?",
          "a": "Certain AI systems can compare professional qualifications with job requirements. However, such an assessment is not equivalent to a complete evaluation of your professional and personal suitability."
        },
        {
          "q": "Can I Guarantee That Every ATS Will Read My CV Correctly?",
          "a": "No. Applicant tracking systems vary in their technical capabilities. A clear structure and properly formatted text can improve the chances of accurate processing, but no universal guarantee is possible."
        }
      ],
      "ctaTitle": "Would you like professional feedback on your CV?",
    ctaText: `First contact is free and non-binding; the separate analysis meeting costs CHF ${consultationPrices.analysis} including VAT.`,
  }),
  schoolDe: de({
    path: "/bewerbungstraining-schulklassen",
    alternate: "/bewerbungstraining-schulklassen",
    noEnAlternate: true,
    navLabel: "Bewerbungstraining für Schulklassen",
    type: "service",
    title: "Bewerbungstraining für Schulklassen | Oberstufe Schweiz",
    description: "Bewerbungstraining für Oberstufenklassen: Lebenslauf, Motivationsschreiben und eigene Stärken für die Lehrstellensuche – individuell auf Ihre Klasse abgestimmt.",
    eyebrow: "Für Schulen und Oberstufenklassen",
    h1: "Bewerbungstraining für Schulklassen",
    intro: "Der Einstieg in die Berufswelt beginnt oft mit der ersten Bewerbung. Ich unterstütze Schülerinnen und Schüler dabei, ihre Bewerbungsunterlagen zu erstellen, ihre Stärken zu erkennen und sich auf die Lehrstellensuche vorzubereiten. Mit praktischen Tipps, persönlicher Unterstützung und Erfahrungen aus der Bewerbungsberatung.",
    heroCta: "Bewerbungstraining anfragen",
    ctaButton: "Jetzt unverbindlich anfragen",
    sections: [
      {
        heading: "Die erste Bewerbung ist nicht immer einfach",
        paragraphs: [
          "Für viele Jugendliche ist die Lehrstellensuche der erste Kontakt mit der Berufswelt.",
          "Einen Lebenslauf erstellen, ein Motivationsschreiben verfassen und die eigenen Stärken beschreiben – das klingt zunächst einfach, ist für viele Schülerinnen und Schüler aber eine Herausforderung.",
          "Oft fehlt nicht die Motivation, sondern die Erfahrung, wie man sich bei einem Unternehmen richtig präsentiert.",
          "Genau hier möchte ich unterstützen.",
          "Mir ist wichtig, den Jugendlichen verständlich zu vermitteln, worauf es bei einer Bewerbung ankommt und wie sie ihre persönlichen Fähigkeiten und Interessen überzeugend darstellen können.",
        ],
      },
      {
        heading: "Wobei ich Schulklassen unterstütze",
        paragraphs: ["Die Inhalte können auf den aktuellen Stand und die Bedürfnisse der Klasse abgestimmt werden."],
        subsections: [
          { title: "Lebenslauf erstellen und verbessern", paragraphs: ["Wie ist ein Lebenslauf aufgebaut? Welche Angaben sind wichtig? Und wie können Jugendliche ihre bisherigen Erfahrungen, schulischen Kenntnisse und persönlichen Stärken verständlich darstellen?"] },
          { title: "Motivationsschreiben verstehen", paragraphs: ["Weshalb ist ein individuell verfasstes Motivationsschreiben wichtig? Wie lässt sich ein Bezug zur gewünschten Lehrstelle herstellen und was sollte man bei allgemeinen Standardformulierungen beachten?"] },
          { title: "Bewerbungsunterlagen überprüfen", paragraphs: ["Worauf achten Unternehmen bei Bewerbungsunterlagen? Welche typischen Fehler lassen sich vermeiden und weshalb sind eine klare Struktur und eine sorgfältige Gestaltung wichtig?"] },
          { title: "Eigene Stärken erkennen", paragraphs: ["Gerade am Anfang der beruflichen Laufbahn fällt es Jugendlichen häufig schwer, die eigenen Fähigkeiten einzuschätzen und zu beschreiben.", "Ich unterstütze sie dabei, sich mit ihren Interessen und Stärken auseinanderzusetzen und diese in ihren Bewerbungen sichtbar zu machen."] },
        ],
      },
      {
        heading: "Meine Erfahrung mit Schulklassen",
        paragraphs: [
          "Was ursprünglich mit der Unterstützung von Freunden und Bekannten bei ihren Bewerbungen begann, ist über die Jahre Schritt für Schritt gewachsen.",
          "Neben der Beratung von Stellensuchenden durfte ich bereits in sechs Oberstufenklassen mein Wissen weitergeben und gemeinsam mit den Schülerinnen und Schülern an ihren Bewerbungsunterlagen arbeiten.",
          "Die Arbeit mit Jugendlichen liegt mir besonders am Herzen.",
          "Es ist mir wichtig, dass sie verstehen, wie sie sich mit ihren eigenen Erfahrungen und Fähigkeiten präsentieren können – ohne austauschbare Standardtexte oder Bewerbungen, die nicht zu ihnen passen.",
          "Diese Erfahrungen möchte ich mit der Bewerbungswerkstatt auch weiteren Schulklassen zugänglich machen.",
        ],
      },
      {
        heading: "Individuell auf Ihre Schulklasse abgestimmt",
        paragraphs: [
          "Jede Klasse bringt unterschiedliche Voraussetzungen mit. Während sich einige Jugendliche bereits intensiv mit der Lehrstellensuche beschäftigen, stehen andere noch am Anfang.",
          "Deshalb möchte ich die Inhalte gemeinsam mit den verantwortlichen Lehrpersonen auf den Bedarf der Klasse abstimmen.",
          "Ob es um die Grundlagen einer Bewerbung, die Überprüfung bestehender Unterlagen oder die gezielte Vorbereitung auf Lehrstellenbewerbungen geht – wir besprechen gemeinsam, welche Unterstützung sinnvoll ist.",
          "Durchführung, Umfang und Kosten werden individuell vereinbart.",
        ],
      },
    ],
    faq: [
      { q: "Für welche Schulstufen eignet sich das Angebot?", a: "Das Bewerbungstraining richtet sich insbesondere an Oberstufenklassen, die sich mit der Berufswahl und der Lehrstellensuche beschäftigen." },
      { q: "Können wir bestimmte Themen auswählen?", a: "Ja. Die Schwerpunkte können auf die Bedürfnisse der Klasse und die bereits im Unterricht behandelten Inhalte abgestimmt werden." },
      { q: "Wie lange dauert ein Bewerbungstraining?", a: "Der zeitliche Umfang wird individuell mit der Schule besprochen." },
      { q: "Was kostet ein Bewerbungstraining für Schulklassen?", a: "Die Kosten richten sich nach dem vereinbarten Umfang und der Durchführung. Gerne erstelle ich auf Anfrage ein passendes Angebot." },
    ],
    ctaTitle: "Bewerbungstraining für Ihre Schulklasse anfragen",
    ctaText: "Sie möchten Ihre Schülerinnen und Schüler bei der Lehrstellensuche unterstützen und ihnen praktische Einblicke in die Erstellung von Bewerbungsunterlagen ermöglichen? Ich freue mich, von Ihnen zu hören und gemeinsam zu besprechen, wie ich Ihre Klasse unterstützen kann.",
  }),
} satisfies Record<string, SeoPage>;

export const pagesByLang = (lang: Lang) => Object.values(seoPages).filter((p) => p.lang === lang);

const SITE = "https://www.bewerbungswerkstatt.ch";

export function seoHead(page: SeoPage) {
  const de = SITE + (page.lang === "de" ? page.path : page.alternate);
  const en = SITE + (page.lang === "en" ? page.path : page.alternate);
  const self = SITE + page.path;
  const alternates = page.noEnAlternate
    ? [
        { rel: "alternate", hrefLang: "de-CH", href: de },
        { rel: "alternate", hrefLang: "x-default", href: de },
      ]
    : [
        { rel: "alternate", hrefLang: "de-CH", href: de },
        { rel: "alternate", hrefLang: "en", href: en },
        { rel: "alternate", hrefLang: "x-default", href: de },
      ];
  return {
    meta: [
      { title: page.title },
      { name: "description", content: page.description },
      { property: "og:title", content: page.title },
      { property: "og:description", content: page.description },
      { property: "og:url", content: self },
      { property: "og:type", content: page.type === "article" ? "article" : "website" },
      { property: "og:locale", content: page.lang === "de" ? "de_CH" : "en_GB" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: self }, ...alternates],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          page.type === "article"
            ? {
                "@context": "https://schema.org",
                "@type": "BlogPosting",
                "@id": self + "#article",
                url: self,
                mainEntityOfPage: { "@type": "WebPage", "@id": self },
                headline: page.h1,
                description: page.description,
                inLanguage: page.lang === "de" ? "de-CH" : "en",
                author: { "@type": "Organization", name: "Bewerbungswerkstatt" },
                ...(page.dates ? { datePublished: page.dates.published, dateModified: page.dates.modified } : {}),
              }
            : { "@context": "https://schema.org", "@type": "Service", "@id": self + "#service", url: self, name: page.h1, description: page.description, areaServed: "CH", provider: { "@type": "ProfessionalService", name: "Bewerbungswerkstatt", email: "audelia@bewerbungswerkstatt.ch", address: { "@type": "PostalAddress", postalCode: "6418", addressLocality: "Rothenthurm", addressCountry: "CH" } } },
        ),
      },
    ],
  };
}
