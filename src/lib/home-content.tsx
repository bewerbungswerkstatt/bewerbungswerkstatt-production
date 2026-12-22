import { consultationPrices, consultationTerms, expertYears, formatVat } from "@/lib/verified-facts";

const years = expertYears();
import type { ReactNode } from "react";

export type Lang = "de" | "en";

export const applicationPositioning: Record<Lang, string> = {
  de: "Unabhängige, private und professionelle Bewerbungsberatung für Stellensuchende in der Schweiz – spezialisiert auf Finance, Versicherungen, Backoffice und IT.",
  en: "Independent, private and professional application consulting for jobseekers in Switzerland – specialising in finance, insurance, back office and IT.",
};

type Comparison = [string, string, string];

export type HomeContent = {
  menu: Array<[string, string]>;
  sectionIds: [string, string, string, string, string, string];
  cta: string;
  menuOpen: string;
  menuClose: string;
  navLabel: string;
  mobileNavLabel: string;
  switchLabel: string;
  switchHref: string;
  switchText: string;
  heroEyebrow: string;
  heroTitle: ReactNode;
  heroLead: ReactNode;
  heroCaption: string;
  marketTitle: string;
  marketSub: string;
  stats: [[string, string], [string, string, string], [string, string, string]];
  marketMore: string;
  sources: [string];
  diffTitle: string;
  diffSub: string;
  steps: Array<[string, string]>;
  compTitle: string;
  compSub: string;
  comparisons: Comparison[];
  servicesTitle: string;
  servicesSub: string;
  audiences: Array<{ title: string; text: string; href: string; link: string }>;
  services: Array<[string, string, string]>;
  more: string;
  bannerAlt: string;
  flagLabel: string;
  bannerTitle: string;
  bannerText: string;
  reviewsTitle: string;
  pricingTitle: string;
  pricingSub: string;
  price1: { pill: string; title: string; unit: string; items: string[]; button: string; refund: string };
  price3: HomeContent["price1"];
  price2: { pill: string; title: string; unit: string; items: string[]; button: string };
  expertsTitle: string;
  audelia: { role: string; lead: string; texts: string[] };
  daniel: { role: string; texts: [string, string] };
  contact: {
    eyebrow: string;
    title: ReactNode;
    text: string;
    email: string;
    location: string;
    name: string;
    message: string;
    send: string;
    sending: string;
    successTitle: string;
    successText: string;
    close: string;
    genericError: string;
    fieldErrors: Record<string, string>;
  };
};

export const homeContent: Record<Lang, HomeContent> = {
  de: {
    menu: [
      ["#angebot", "Angebot"],
      ["/bewerbungstraining-schulklassen", "Schulklassen"],
      ["#preise", "Preise"],
      ["/ueber-uns", "Über uns"],
      ["#kontakt", "Kontakt"],
    ],
    sectionIds: ["herausforderung", "loesung", "angebot", "preise", "experten", "kontakt"],
    cta: "Kontakt aufnehmen",
    menuOpen: "Menü öffnen",
    menuClose: "Menü schliessen",
    navLabel: "Hauptnavigation",
    mobileNavLabel: "Mobile Navigation",
    switchLabel: "English version",
    switchHref: "/en",
    switchText: "EN",
    heroEyebrow: "Für Professionals in Tech, Finance & Back Office",
    heroTitle: <>Heben Sie sich ab <strong>von der KI-generierten<br />Masse</strong></>,
    heroLead: <>Wir helfen Ihnen, mit Ihrem Lebenslauf und Motivationsschreiben zu überzeugen – authentisch, individuell und menschlich. Statt austauschbarer Standardformulierungen bringen wir Ihre tatsächlichen Stärken und Erfahrungen zur Geltung.</>,
    heroCaption: "Standardformulierungen oder ein persönliches Profil: Was macht Ihre Bewerbung aus?",
    marketTitle: "Die Realität des Schweizer Arbeitsmarkts",
    marketSub: "Aktuelle Zahlen und Herausforderungen für Stellensuchende – Stand {period}.",
    stats: [
      ["Arbeitslosenquote: {itSector}", "Nach Wirtschaftszweig des letzten Arbeitgebers, Stand {period}. Die Branchenquote ist laut SECO leicht überschätzt und nicht direkt mit der allgemeinen Arbeitslosenquote vergleichbar."],
      ["{seekersRatio}", "Stellensuchende pro gemeldete offene Stelle", "{seekers} registrierte Stellensuchende und {vacancies} gemeldete offene Stellen in der Schweiz, Stand {period}. Das Verhältnis beschreibt Bestände, nicht Bewerbungen pro Stelle."],
      ["1’000", "Bewerber auf eine Entwicklerstelle – im Spitzenfall", "Gemäss unserer eigenen Umfrage. Die meisten Entwicklerstellen erhalten rund 100 Bewerbungen."],
    ],
    marketMore: "Mehr Fakten über den Arbeitsmarkt",
    sources: ["Quelle: SECO, Die Lage auf dem Arbeitsmarkt, {period} – Tabellen 11, 12, 18 und 24 · Bewerbungszahlen: eigene Umfrage."],
    diffTitle: "So machen Sie den Unterschied",
    diffSub: "Drei Schritte zu einer Bewerbung, die wirklich überzeugt.",
    steps: [
      ["Menschliche Analyse", "Ein erfahrener Bewerbungsexperte analysiert Ihren Lebenslauf – mit einem Verständnis für Ihre Branche, Ihre berufliche Laufbahn und den Schweizer Arbeitsmarkt."],
      ["Ersten Eindruck optimieren", "Wir optimieren Struktur, Layout und Kernaussagen – alles, was beim ersten Eindruck zählt."],
      ["Ehrlicher, menschlicher Text", "Keine generischen KI-Phrasen. Echte Worte, die Ihre tatsächlichen Stärken und Erfahrungen zeigen."],
    ],
    compTitle: "Der Unterschied auf einen Blick",
    compSub: "Typische Fehler in Schweizer Bewerbungen — und wie es besser geht.",
    comparisons: [
      ["Fliesstext im CV", "Wichtige Informationen gehen unter und werden leicht übersehen.", "Ein Abschnitt «Das bringe ich mit» und stichwortartige Aufzählungen Ihrer wichtigsten Stärken und Erfahrungen."],
      ["Person auf dem Bild wendet sich GEGEN den CV", "Die Blickrichtung führt vom Inhalt des Lebenslaufs weg.", "Das Bild spiegeln, damit der Blick zum Inhalt des Lebenslaufs führt."],
      ["Wichtiges fehlt im Lebenslauf", "Personalverantwortliche finden entscheidende Informationen nicht.", "Relevante Qualifikationen, Fachkenntnisse, Sprachkenntnisse und gegebenenfalls die Arbeitsbewilligung klar aufführen."],
      ["„Sehr geehrte Damen und Herren”", "Generische Anrede — zeigt keine Mühe beim Finden der Ansprechsperson.", "Die zuständige Person namentlich ansprechen"],
      ["„Hiermit bewerbe ich mich...”", "Nutzlos — sagt nur das Offensichtliche", "Direkt mit Ihrem Mehrwert oder Interesse einsteigen"],
      ["„Mit grosser Freude habe ich Ihr Stelleninserat gesehen...”", "08/15", "Auch hier: direkt mit Ihrem Mehrwert oder Interesse einsteigen"],
      ["Das Motivationsschreiben ist nicht auf die Stelle zugeschnitten", "Auf die konkreten Anforderungen des Stellenprofils wird nicht eingegangen.", "Stellen Sie gezielt jene Qualifikationen und Erfahrungen in den Vordergrund, die für die ausgeschriebene Stelle relevant sind."],
      ["„Ich bin teamfähig, motiviert und belastbar.”", "Leere Standardfloskeln ohne Nachweis", "Was macht Sie tatsächlich als Person aus und anhand welcher Erfahrungen können Sie das zeigen?"],
      ["„Ich würde mich sehr auf ein Interview freuen.”", "08/15, passiv und scheu", "„Ich freue mich darauf, Ihnen zu zeigen, wer hinter diesem Bewerbungsschreiben steckt.”"],
      ["„Mit freundlichen Grüssen,”", "Entspricht nicht der Schweizerischen Schreibnorm.", "„Freundliche Grüsse” (ohne Komma)"],
    ],
    servicesTitle: "Unsere Dienstleistungen",
    servicesSub: `${applicationPositioning.de} Massgeschneiderte Unterstützung in Deutsch und Englisch.`,
    audiences: [
      { title: "Für Stellensuchende und Berufserfahrene", text: "Persönliche Unterstützung für Ihren nächsten Karriereschritt: Wir prüfen, überarbeiten oder erstellen Ihre Bewerbungsunterlagen – mit Schwerpunkt auf Tech, Finance, Versicherungen und Backoffice.", href: "/lebenslauf-pruefen-lassen", link: "Persönlichen CV-Check entdecken" },
      { title: "Für Schüler und Schulklassen", text: "Praxisnahe Unterstützung bei der Lehrstellensuche: Lebenslauf, Motivationsschreiben und eigene Stärken verständlich darstellen. Audelia hat bereits mit sechs Oberstufenklassen an ihren Bewerbungen gearbeitet.", href: "/bewerbungstraining-schulklassen", link: "Bewerbungstraining für Schulklassen" },
    ],
    services: [
      ["Einen CV, der beim ersten Eindruck überzeugt.", "Persönliche Analyse Ihres Lebenslaufs mit einem Experten. Wir identifizieren Schwachstellen und erarbeiten gemeinsam eine überzeugende Darstellung Ihrer Laufbahn.", "/lebenslauf-schreiben-lassen"],
      ["Ein Motivationsschreiben, das aus der Masse heraussticht", "Gemeinsam erarbeiten wir ein individuelles Motivationsschreiben, das Ihre Persönlichkeit, Ihre Qualifikationen und Ihre Motivation mit den konkreten Anforderungen der Stelle verbindet.", "/motivationsschreiben-schreiben-lassen"],
      ["Ein überzeugendes Bewerbungsdossier", "Professionelle Überarbeitung oder Neuerstellung Ihres Lebenslaufs und Motivationsschreibens. Beide Dokumente werden aufeinander abgestimmt und jedes Wort wird sorgfältig gewählt.", "/bewerbung-schreiben-lassen"],
      ["Bewerbungstraining für Schulklassen", "Für Oberstufenklassen: Wir zeigen Schülern, wie sie Lebenslauf und Motivationsschreiben erstellen, ihre Stärken erkennen und sich auf die Lehrstellensuche vorbereiten.", "/bewerbungstraining-schulklassen"],
    ],
    more: "Mehr erfahren",
    bannerAlt: "Zürich Panorama",
    flagLabel: "Schweizer Flagge",
    bannerTitle: "Lokale Expertise. Persönlich engagiert.",
    bannerText: "Unsere Berater leben und arbeiten in der Deutschschweiz — sie kennen den Markt, die Kultur und die Erwartungen Ihrer zukünftigen Arbeitgeber.",
    reviewsTitle: "Das sagen unsere Kunden",
    pricingTitle: "Transparente Preise",
    pricingSub: "Der Erstkontakt ist kostenlos und unverbindlich. Nach dem Analysegespräch besprechen wir mit Ihnen den voraussichtlichen Bearbeitungsaufwand. Sie entscheiden, ob und in welchem Umfang Sie eine Weiterbearbeitung wünschen.",
    price1: { pill: "Analyse", title: "CV-Analyse", unit: `Online-Besprechung bis zu ${consultationTerms.analysisMaxMinutes} Min. · ${formatVat("de")}`, items: ["Persönliche Analyse Ihres Lebenslaufs", "Beurteilung von Struktur, Layout und Inhalt", "Identifikation der grössten Verbesserungspotenziale", "Konkrete Handlungsempfehlungen", "Keine Verpflichtung zur Weiterbearbeitung"], button: "CV-Analyse anfragen", refund: "Nicht zufrieden? Volle Rückerstattung." },
    price3: { pill: "Umfassende Analyse", title: "CV & Motivationsschreiben", unit: `Online-Besprechung bis zu ${consultationTerms.comprehensiveAnalysisMaxMinutes} Min. · ${formatVat("de")}`, items: ["Persönliche Analyse Ihres Lebenslaufs", "Detaillierte Analyse Ihres Motivationsschreibens", "Beurteilung des Zusammenspiels beider Dokumente", "Konkrete Handlungsempfehlungen", "Keine Verpflichtung zur Weiterbearbeitung"], button: "Analyse anfragen", refund: "Nicht zufrieden? Volle Rückerstattung." },
    price2: { pill: "Weiterführend", title: "Erstellung & Optimierung", unit: `Pro Stunde · ${formatVat("de")}`, items: ["Überarbeitung oder Neuerstellung Ihres Lebenslaufs", "Erstellung und Optimierung Ihres Motivationsschreibens", "Individuelle Gestaltung und Formulierung", "Laufende Anpassungen & Feedback", "Auf Ihre Zielbranche zugeschnitten"], button: "" },
    expertsTitle: "Ihre Experten",
    audelia: {
      role: "Bewerbungsspezialistin für Finance, Versicherungen & Backoffice",
      lead: `Mit zehn Jahren Berufserfahrung im Backoffice bei verschiedenen Finanzdienstleistern und meiner Mitwirkung an Rekrutierungsprozessen kenne ich beide Seiten des Bewerbungsprozesses. Seit über ${years.audelia} Jahren unterstütze ich Stellensuchende dabei, ihre beruflichen Erfahrungen, Fähigkeiten und persönlichen Stärken authentisch und überzeugend in ihren Bewerbungsunterlagen zur Geltung zu bringen.`,
      texts: [
        "Auch die Begleitung junger Menschen beim Einstieg in die Berufswelt liegt mir besonders am Herzen. In sechs Oberstufenklassen durfte ich mein Wissen bereits weitergeben und gemeinsam mit den Schülern an ihren Bewerbungen arbeiten.",
        "Ich schreibe Bewerbungen mit Leidenschaft und bin überzeugt, dass jede Bewerbung die Persönlichkeit des Menschen dahinter widerspiegeln sollte – unabhängig davon, ob es um die erste Lehrstelle oder den nächsten Karriereschritt nach vielen Jahren Berufserfahrung geht.",
      ],
    },
    daniel: {
      role: "Bewerbungsspezialist für IT & Tech",
      texts: [
        `Als Softwareingenieur mit über ${years.daniel} Jahren Berufserfahrung weiss ich, worauf es bei technischen Bewerbungen ankommt. Ich verstehe Ihre technischen Kenntnisse, Projekte und Fähigkeiten und weiss, wie diese überzeugend und professionell im Lebenslauf dargestellt werden können.`,
        "Da ich selbst für die Besetzung mehrerer Stellen verantwortlich war, kenne ich auch die andere Seite des Bewerbungsprozesses. Diese Erfahrung fliesst direkt in die Gestaltung und Optimierung Ihrer Bewerbungsunterlagen ein.",
      ],
    },
    contact: {
      eyebrow: "Persönlich. Unverbindlich. Auf Augenhöhe.",
      title: <>Bereit für den nächsten<br />Karriereschritt?</>,
      text: "Der Erstkontakt zur Klärung Ihres Anliegens ist kostenlos und unverbindlich.",
      email: "E-Mail",
      location: "Standort",
      name: "Name",
      message: "Nachricht",
      send: "Unverbindliche Anfrage senden",
      sending: "Wird gesendet …",
      successTitle: "Vielen Dank für Ihre Nachricht.",
      successText: "Wir melden uns innerhalb von zwei Arbeitstagen bei Ihnen.",
      close: "Schliessen",
      genericError: "Ihre Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es später erneut.",
      fieldErrors: {},
    },
  },
  en: {
    menu: [
      ["#services", "Services"],
      ["#pricing", "Pricing"],
      ["/en/about-us", "About us"],
      ["#contact", "Contact"],
    ],
    sectionIds: ["challenge", "solution", "services", "pricing", "experts", "contact"],
    cta: "Get in touch",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    navLabel: "Main navigation",
    mobileNavLabel: "Mobile navigation",
    switchLabel: "Deutsche Version",
    switchHref: "/",
    switchText: "DE",
    heroEyebrow: "For professionals in tech, finance & back office",
    heroTitle: <>Stand out <strong>from the AI-generated<br />crowd</strong></>,
    heroLead: <>We help you make a convincing impression with your CV and cover letter – authentic, individual and human. Instead of interchangeable standard phrases, we highlight your actual strengths and experience.</>,
    heroCaption: "Standard phrases or a personal profile: what makes your application yours?",
    marketTitle: "The reality of the Swiss job market",
    marketSub: "Current figures and challenges for job seekers – as of {period}.",
    stats: [
      ["Unemployment rate: {itSector}", "By economic sector of the last employer, {period}. According to SECO, this sector-specific rate is slightly overestimated and not directly comparable with the general unemployment rate."],
      ["{seekersRatio}", "Job seekers per reported vacancy", "{seekers} registered job seekers and {vacancies} reported vacancies in Switzerland, as of {period}. This ratio compares registered totals, not applications per job."],
      ["1,000", "applicants for a single developer job – at the peak", "According to our own survey. Most developer positions receive around 100 applications."],
    ],
    marketMore: "More facts about the Swiss job market",
    sources: ["Source: SECO, Die Lage auf dem Arbeitsmarkt, {period} – tables 11, 12, 18 and 24 (German) · Application numbers: our own survey."],
    diffTitle: "How you make the difference",
    diffSub: "Three steps to an application that truly convinces.",
    steps: [
      ["Human analysis", "An experienced application expert reviews your CV with an understanding of your industry, career background and the Swiss job market."],
      ["Optimise the first impression", "Structure, layout, key messages — we optimise everything that counts for the first impression."],
      ["Honest, human writing", "No generic AI phrases. Real words that show your actual strengths and experience."],
    ],
    compTitle: "The difference at a glance",
    compSub: "Typical mistakes in Swiss applications — and how to do better.",
    comparisons: [
      ["Running text in the CV", "Important information gets lost and is easily overlooked.", "A “What I bring” section and bullet points highlighting your most important strengths and experience."],
      ["The person in the photo faces AWAY from the CV", "The direction of the gaze leads away from the CV content.", "Mirror the photo so the gaze leads towards the CV content."],
      ["Key information missing from the CV", "Recruiters cannot find essential information.", "Clearly list relevant qualifications, professional skills, language skills and, where applicable, your work permit."],
      ["“Dear Sir or Madam”", "Generic greeting — shows no effort to find the contact person.", "Address the responsible person by name"],
      ["“I hereby apply...”", "Useless — only states the obvious", "Open directly with your value or interest"],
      ["“It was with great pleasure that I saw your job ad...”", "Run-of-the-mill", "Again: open directly with your value or interest"],
      ["The cover letter is not tailored to the role", "It ignores the requirements of the job profile.", "Highlight the qualifications and experience that are relevant to the advertised position."],
      ["“I am a team player, motivated and resilient.”", "Empty clichés without proof", "What actually makes you who you are, and which experiences demonstrate this?"],
      ["“I would be very happy to have an interview.”", "Run-of-the-mill, passive and shy", "“I look forward to showing you who is behind this application.”"],
      ["German letters signed “Mit freundlichen Grüssen,”", "Does not follow the Swiss writing standard.", "“Freundliche Grüsse” (without a comma)"],
    ],
    servicesTitle: "Our services",
    servicesSub: `${applicationPositioning.en} Tailored support in German and English.`,
    audiences: [
      { title: "For job seekers and experienced professionals", text: "Personal support for your next career step: we review, revise or create your application documents, with a focus on tech, finance, insurance and back office.", href: "/en/cv-review-switzerland", link: "Explore our personal CV review" },
      { title: "For pupils and school classes", text: "Practical support with apprenticeship applications: presenting CVs, cover letters and personal strengths clearly. Audelia has already worked with six lower-secondary school classes on their applications.", href: "/bewerbungstraining-schulklassen", link: "School application training (German)" },
    ],
    services: [
      ["A CV that convinces at first glance.", "Personal analysis of your CV with an expert. We identify weak points and work together on a convincing presentation of your career.", "/en/swiss-cv-writing"],
      ["A cover letter that stands out from the crowd", "Together, we develop an individual cover letter that connects your personality, qualifications and motivation with the specific requirements of the role.", "/en/cover-letter-switzerland"],
      ["A convincing application dossier", "Professional revision or creation of your CV and cover letter. Both documents are coordinated and every word is chosen carefully.", "/en/job-application-switzerland"],
    ],
    more: "Learn more",
    bannerAlt: "Zurich panorama",
    flagLabel: "Swiss flag",
    bannerTitle: "Local expertise. Personally committed.",
    bannerText: "Our consultants live and work in German-speaking Switzerland — they know the market, the culture and the expectations of your future employers.",
    reviewsTitle: "What our clients say",
    pricingTitle: "Transparent pricing",
    pricingSub: "First contact is free and non-binding. After the analysis meeting, we discuss the estimated editing effort with you. You decide whether and to what extent you would like further work.",
    price1: { pill: "Analysis", title: "CV analysis", unit: `Online meeting of up to ${consultationTerms.analysisMaxMinutes} min. · ${formatVat("en")}`, items: ["Personal analysis of your CV", "Assessment of structure, layout and content", "Identification of the biggest improvement opportunities", "Specific recommendations", "No obligation to book further editing"], button: "Request a CV analysis", refund: "Not satisfied? Full refund." },
    price3: { pill: "Comprehensive analysis", title: "CV & cover letter", unit: `Online meeting of up to ${consultationTerms.comprehensiveAnalysisMaxMinutes} min. · ${formatVat("en")}`, items: ["Personal analysis of your CV", "Detailed analysis of your cover letter", "Assessment of how both documents work together", "Specific recommendations", "No obligation to book further editing"], button: "Request an analysis", refund: "Not satisfied? Full refund." },
    price2: { pill: "Further support", title: "Creation & optimisation", unit: `Per hour · ${formatVat("en")}`, items: ["Revision or creation of your CV", "Creation and optimisation of your cover letter", "Individual design and wording", "Ongoing adjustments & feedback", "Tailored to your target industry"], button: "" },
    expertsTitle: "Your experts",
    audelia: {
      role: "Application specialist for finance, insurance & back office",
      lead: `With ten years of professional experience in back-office roles at various financial service providers and my involvement in recruitment processes, I know both sides of the application process. For more than ${years.audelia} years, I have been helping job seekers present their professional experience, skills and personal strengths authentically and convincingly in their application documents.`,
      texts: [
        "Supporting young people as they enter the world of work is also especially close to my heart. I have already shared my knowledge in six lower-secondary school classes and worked with the pupils on their applications.",
        "I write applications with passion and believe that every application should reflect the personality of the person behind it – whether it is for a first apprenticeship or the next career step after many years of experience.",
      ],
    },
    daniel: {
      role: "Application specialist for IT & tech",
      texts: [
        `As a software engineer with over ${years.daniel} years of professional experience, I know what matters in technical applications. I understand your technical knowledge, projects and skills and know how to present them convincingly and professionally in your CV.`,
        "Having been responsible for filling several positions myself, I also know the other side of the application process. This experience directly informs the design and optimisation of your application documents.",
      ],
    },
    contact: {
      eyebrow: "Personal. No obligation. On equal terms.",
      title: <>Ready for your next<br />career step?</>,
      text: "First contact to clarify your needs is free and non-binding.",
      email: "Email",
      location: "Location",
      name: "Name",
      message: "Message",
      send: "Send a non-binding enquiry",
      sending: "Sending …",
      successTitle: "Thank you for your message.",
      successText: "We will get back to you within two working days.",
      close: "Close",
      genericError: "Your message could not be sent. Please try again later.",
      fieldErrors: {
        name: "Please enter your name.",
        email: "Please enter a valid email address.",
        message: "Please enter a message.",
      },
    },
  },
};
