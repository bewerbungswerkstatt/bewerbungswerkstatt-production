<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Project architecture

- Reviews use a static CSS grid with a local expand/collapse control and CSS-controlled initial mobile/desktop limits, avoiding hydration-dependent counts and duplicate cards.
- Full comparison pages reuse the localized homepage comparison data and provide reciprocal metadata to keep both views consistent.

- Scope site-footer styling to `.site-footer`, never the `footer` element, so article source notes retain their own readable layout and light-surface contrast.

- Main Ratgeber/Guides navigation targets bilingual card overviews at `/ratgeber` and `/en/guide`; retain existing article URLs and contextual links to preserve indexed content.

- Load labour-market figures during SSR from the latest SECO monthly PDF through the server function, with a six-hour cache and the verified fallback in `verified-facts.ts`; keep the figures as stable SSR text and the card reveal animations independent so crawlers never capture transient values, and never move the external PDF fetch into browser code.
- Source consultation duration and all DE/EN price copy, including SEO descriptions, from `verified-facts.ts` so offer changes stay consistent across pages.

- Keep contextual service/guide links on their relevant section in `seo-pages.ts` and render them with typed router links in `ContentPage`; this preserves existing prose and makes thematic cross-links explicit.

- The homepage stays one anchor-navigated landing page (rendered by `src/components/site/HomePage.tsx` for `/` in German and `/en` in English, copy in `src/lib/home-content.tsx`); SEO subpages are separate routes driven by data in `src/lib/seo-pages.ts` and rendered by `ContentPage`, each with canonical + hreflang alternates, because search visibility for DE and international visitors needs distinct indexable URLs.
- Keep the three labour-market statistic cards equal-height, stack them below 980px, and reveal them upward on first scroll into view so the layout stays legible.
- The contact form must not depend on the database: the POST route `src/routes/api/contact.ts` validates with Zod, then sends only via the `resend` package (`RESEND_API_KEY`, recipient `CONTACT_TO_EMAIL`, from `Bewerbungswerkstatt <kontakt@bewerbungswerkstatt.ch>`, visitor address as replyTo, no auto-reply) and returns `200 {success:true}` only after Resend accepted the mail; failures are logged server-side with details and answered with the generic German error message. Never add Supabase, `SUPABASE_URL` or `SUPABASE_SERVICE_ROLE_KEY` back into this route, because the site is deployed on Vercel where those credentials do not exist.
- `vite.config.ts` sets `nitro.preset` to `"vercel"` whenever `VERCEL=1` is present, because the Lovable build default targets `cloudflare-module` and Vercel could not deploy that output; the Lovable sandbox still forces its own target, so the preview is unaffected.

- Generate sitemap URLs from typed router inclusion decisions; derive language alternates and authoritative modification dates from page metadata, never a manual URL inventory or generation date.

- Keep CV-only analysis, comprehensive CV/cover-letter analysis and hourly editing as distinct shared offers; derive localized durations and VAT labels from verified facts so price cards remain consistent.

- Submit IndexNow only after verifying the public ownership key, live sitemap membership and deployed page metadata; the GitHub workflow `.github/workflows/indexnow.yml` runs it on successful Vercel production `deployment_status` events, never in builds or visitor requests, so unpublished changes are never reported.

- Derive expert experience from shared mid-year start dates in `verified-facts.ts` across DE/EN home and service copy; this keeps annual updates consistent.
- Render the German school training offer using the shared service page template with optional contact CTA labels and no invented English alternate; this preserves existing pages and metadata.
- Keep the fixed bilingual CV-review offer in cv-check-content.ts and register it in seoPages; optional introduction, FAQ and CTA paragraphs preserve approved copy without changing older pages. Prices and durations come from verified-facts.ts.
- Keep the approved DE/EN revisions of the CV-mistakes, reference-letter, general-application and Germany/Austria guides in guide-revisions-content.ts; register them in seoPages so existing URLs and reciprocal metadata stay intact.
- Use TanStack `Link` for internal pages with instant scroll restoration; keep native section/external anchors so Back restores reading positions.
