# SEO-Abschlussprüfung – 12. Dezember 2026

## Ergebnis und Grenzen

Die Prüfung unterscheidet die öffentliche Vercel-Website von der aktuellen Vorschau. Öffentlich stehen 20 Seiten in der Sitemap; die Vorschau enthält 23 öffentliche Seiten. Die drei zusätzlichen Ratgeber liefern öffentlich noch 404 und fehlen in der öffentlichen Sitemap. Sie sind im Projekt vorhanden; ein neues Vercel-Deployment ist nötig, keine neue URL oder manuelle Sitemap-Liste.

Suchtexte wurden gezielt gekürzt bzw. ergänzt, ohne H1, sichtbare Inhalte, Keyword-Schwerpunkte, URLs oder Gestaltung zu ändern. Bereits passende Suchtexte bleiben erhalten. Die automatische Sitemap, öffentliche robots.txt, Canonicals und Sprachverweise wurden nicht unnötig umgestellt.

## Höchste Priorität: Bing

Für `/en/cover-letter-switzerland` und `/en/guide/swiss-reference-letter` wurde öffentlich geprüft:

- HTTP 200, auch mit Bingbot- und Googlebot-User-Agent (das simuliert deren Kennung, nicht ihren tatsächlichen Infrastrukturzugriff).
- Kein noindex im HTML und kein X-Robots-Tag-Verbot.
- Ein selbstreferenzierender HTTPS-/www-Canonical; reziproke DE/EN-Verweise und x-default.
- Aufnahme in die öffentliche Sitemap, jeweils Links von zehn anderen Sitemap-Seiten im initialen HTML.
- JSON-LD vorhanden und syntaktisch gültig.

My Bing Webmaster Tools: Die Eigenschaft `https://bewerbungswerkstatt.ch/` ist verifiziert. GetBlockedUrls und GetCrawlIssues liefern jeweils eine leere Liste. GetUrlInfo liefert für die Leistungsseite LastCrawledDate 15.11.2026, 21:58:05 UTC, und für den Ratgeber 21.11.2026, 07:22:57 UTC. Beide Datensätze enthalten HttpStatus 0, DocumentSize 0 und AnchorCount 0. Diese Nullwerte sind kein tatsächlicher HTTP-Fehler der heute erreichbaren Seiten und nennen keinen Indexierungs-Ausschlussgrund. IsPage ist kein Indexierungsnachweis.

Ein aktuelles technisches Indexierungsverbot lässt sich damit nicht nachweisen. Die gemeldete Bing-Ablehnung kann aus diesen API-Daten nicht konkret begründet werden. Es wurde weder Indexierung noch Crawl-Erfolg garantiert; die detaillierte URL-Prüfung in Bing bleibt massgebend für die dortige Indexentscheidung.

Die automatische Google-Search-Console-Diagnose ist hier nicht verfügbar, weil Lovable dieses extern auf Vercel veröffentlichte Projekt als nicht veröffentlicht meldet. Daraus wird kein Rückschluss auf den tatsächlichen Google-Index gezogen.

## Metadaten: öffentliche Ausgangswerte und geprüfte Vorschau

Zeichenlängen sind Richtwerte; eine kurze, klare Formulierung nahe dem Zielbereich wurde nicht künstlich verlängert. Beschreibungen mit 138 Zeichen und ein Titel mit 48 Zeichen wurden bewusst belassen. Jede Seite besitzt einen eindeutigen Titel und eine eindeutige Beschreibung.

| Seite | Titel live → Vorschau | Beschreibung live → Vorschau | Neuer/geprüfter Titel |
|---|---:|---:|---|
| `/` | 69 → 54 | 179 → 156 | Bewerbung & Lebenslauf schreiben lassen in der Schweiz |
| `/arbeitsmarkt-schweiz` | 70 → 57 | 145 → 145 | Arbeitsmarkt Schweiz: Aktuelle SECO-Zahlen und Informatik |
| `/bewerbung-schreiben-lassen` | 74 → 51 | 151 → 151 | Bewerbung schreiben lassen: Bewerbungscoach Schweiz |
| `/en` | 64 → 57 | 152 → 152 | Swiss CV Writing & Job Applications / Bewerbungswerkstatt |
| `/en/cover-letter-switzerland` | 57 → 57 | 142 → 142 | Cover Letter Writing for Swiss Jobs / Bewerbungswerkstatt |
| `/en/guide` | 64 → 50 | 120 → 157 | Swiss Job Application Guides / Bewerbungswerkstatt |
| `/en/guide/applying-for-jobs-in-switzerland` | 73 → 52 | 146 → 146 | Applying for Jobs in Switzerland: A Guide for Expats |
| `/en/guide/applying-to-switzerland-from-abroad` | 66 → 54 | 154 → 154 | Applying to Swiss Jobs from Abroad: CV and Permit Tips |
| `/en/guide/ats-cv-switzerland` | nicht live → 56 | nicht live → 159 | ATS and AI in Swiss Job Applications: CV Tips & Keywords |
| `/en/guide/cover-letter-switzerland` | nicht live → 56 | nicht live → 146 | Cover Letter in Switzerland: Structure, Tips & Checklist |
| `/en/guide/swiss-reference-letter` | 71 → 55 | 128 → 146 | Swiss Reference Letter: Understanding an Arbeitszeugnis |
| `/en/job-application-switzerland` | 72 → 50 | 141 → 141 | Job Application Service Switzerland / Career Coach |
| `/en/swiss-cv-writing` | 74 → 52 | 175 → 146 | Swiss CV Writing Service & CV Consultant Switzerland |
| `/en/swiss-job-market` | 65 → 55 | 131 → 150 | Swiss Job Market: Latest SECO Figures and IT Employment |
| `/lebenslauf-schreiben-lassen` | 71 → 55 | 161 → 147 | Lebenslauf schreiben lassen: CV-Beratung in der Schweiz |
| `/motivationsschreiben-schreiben-lassen` | 69 → 53 | 164 → 156 | Motivationsschreiben schreiben lassen für die Schweiz |
| `/ratgeber` | 64 → 48 | 127 → 149 | Bewerbungsratgeber Schweiz / Bewerbungswerkstatt |
| `/ratgeber/arbeitszeugnis-schweiz` | 71 → 56 | 138 → 138 | Arbeitszeugnis Schweiz: Formulierungen richtig verstehen |
| `/ratgeber/ats-lebenslauf-schweiz` | nicht live → 56 | nicht live → 154 | ATS-Lebenslauf Schweiz: KI, Layout und passende Keywords |
| `/ratgeber/bewerben-in-der-schweiz` | 69 → 55 | 165 → 155 | Bewerben in der Schweiz: Dossier und Tipps für Zuzügler |
| `/ratgeber/bewerben-in-der-schweiz-aus-deutschland` | 74 → 54 | 150 → 150 | Bewerben in der Schweiz aus Deutschland und Österreich |
| `/ratgeber/lebenslauf-fehler-schweiz` | 58 → 58 | 151 → 151 | Lebenslauf Schweiz: 7 typische Fehler und praktische Tipps |
| `/ratgeber/motivationsschreiben-schweiz` | 78 → 58 | 166 → 156 | Motivationsschreiben Schweiz: Aufbau, Tipps und Checkliste |

## Strukturierte Daten

- BlogPosting erhält eine eigene URL, eine stabile Artikel-ID und eine Zuordnung zur tatsächlichen Seite. Vorhandene artikelbezogene Veröffentlichungs- und Änderungsdaten bleiben unverändert.
- Service erhält eine eigene URL und stabile ID. Die nicht zum Schema-Typ Service gehörende inLanguage-Angabe ist entfernt; die HTML-Sprachangabe bleibt erhalten.
- Der Preisbereich der Startseite umfasst die vorhandenen Angebote CHF 85–165 und verwendet weiterhin die gemeinsamen Angebotswerte.
- Ratgeberübersichten sind als CollectionPage, die Arbeitsmarktseiten als WebPage beschrieben, mit eigener URL und korrekter Sprache. Keine erfundenen Bewertungen, Fakten oder Datumsangaben wurden hinzugefügt.

## Sitemap, robots.txt und Weiterleitungen

Alle 23 Vorschau-URLs liefern HTTP 200. Sitemap-Sprachverweise stimmen mit dem HTML überein und sind reziprok; Deutsch-only-Artikel erhalten keine erfundene englische Entsprechung. lastmod stammt nur aus vorhandenen artikelbezogenen Änderungsdaten, nicht aus dem aktuellen Datum oder dem Generierungszeitpunkt. Keine API- oder Weiterleitungsseiten stehen in der Sitemap.

Die öffentliche Sitemap enthält 20 URLs. Noch nicht veröffentlicht sind:

- `/en/guide/cover-letter-switzerland`
- `/ratgeber/ats-lebenslauf-schweiz`
- `/en/guide/ats-cv-switzerland`

robots.txt erlaubt Googlebot, Bingbot und weitere benannte Suchbots; der Sitemap-Verweis zeigt auf den bevorzugten Host. HTTP und die Adresse ohne www werden mit permanenten 308-Weiterleitungen auf HTTPS/www vereinheitlicht. HTTP ohne www führt über zwei Schritte; das ist kein Indexierungsverbot und wurde nicht unnötig verändert.

## IndexNow

Im Projekt war keine IndexNow-Integration vorhanden. Eine öffentliche UTF-8-Schlüsseldatei und `scripts/submit-indexnow.ts` sind ergänzt. Der Schlüssel ist ausdrücklich ein öffentlicher Eigentumsnachweis, kein privates Dienstgeheimnis.

Das Werkzeug läuft nach Veröffentlichung, niemals beim Build oder bei Besucheraufrufen. Es prüft vor der Meldung die öffentliche Schlüsseldatei, die Aufnahme jeder URL in die Live-Sitemap, HTTP 200, den selbstreferenzierenden Canonical, noindex und die Übereinstimmung der Live-Suchtexte mit dem Projekt. Fehler verhindern eine vorzeitige Meldung. HTTP 200 bedeutet empfangen; HTTP 202 bedeutet empfangen mit ausstehender Schlüsselvalidierung, nicht indexiert. Andere Statuscodes bleiben sichtbare Fehler, ohne endlose Wiederholungen.

Der Trockenlauf und die Versandlogik wurden geprüft. Die echte Veröffentlichungskontrolle wurde ebenfalls ausgeführt: Die neue Schlüsseldatei liefert öffentlich noch 404. Daher wurde ausdrücklich keine IndexNow-Meldung versendet. Eine Meldung neuer, noch nicht veröffentlichter Suchtexte wäre irreführend.

Nach dem Vercel-Deployment alle geänderten Seiten mit `bun scripts/submit-indexnow.ts --submit <Seitenpfade>` melden. Die Pfade stehen in der Tabelle; nur `/en/cover-letter-switzerland` und `/ratgeber/lebenslauf-fehler-schweiz` hatten keine Metadatenänderung. Die erste kann zusätzlich entsprechend dem ausdrücklichen Auftrag zur erneuten Entdeckung mitgemeldet werden. Die zweite muss nicht unnötig erneut gemeldet werden.

## Prüfungen

- 24 Tests erfolgreich, inklusive IndexNow-Host-/Sitemap-Beschränkung und Fehlerbehandlung.
- Alle 23 Vorschau-Seiten anhand des initialen HTML geprüft: Status, Sprache, eindeutige Suchtexte, Canonical, reziprokes Hreflang, JSON-LD und Sitemap.
- Beide Bing-Prioritätsseiten im Browser geladen, keine Laufzeitfehler.
- Öffentliche Prüfung aller 20 Sitemap-Seiten, der drei fehlenden Ratgeber und der Weiterleitungen.
- Neueste Projektprüfung: build OK.

## Noch offen

Vercel-Deployment der Korrekturen und Schlüsseldatei; anschliessende Live-Kontrolle und echte IndexNow-Meldung. Eine positive Indexierungsentscheidung von Bing oder Google ist weder steuerbar noch zugesichert.
