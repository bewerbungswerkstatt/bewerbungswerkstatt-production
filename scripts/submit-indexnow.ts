import { readdir, readFile } from "node:fs/promises";
import { indexNowHost, indexNowPayload, sendIndexNow } from "../src/lib/indexnow";
import { sitemapHeadForPath } from "../src/lib/sitemap-metadata";

// Run after deployment, never during a build or from visitors' browser requests.
// Default is a local dry run; --check reads production, --submit additionally notifies IndexNow.
const args = process.argv.slice(2);
const submit = args.includes("--submit");
const check = submit || args.includes("--check");
const fromSitemap = args.includes("--from-sitemap");
const paths = args.filter((arg) => !arg.startsWith("--"));
// --from-sitemap reads every public page from the live sitemap, for automated runs after deployment.
if (fromSitemap) {
  const response = await fetch(`https://${indexNowHost}/sitemap.xml`, { signal: AbortSignal.timeout(30_000) });
  if (response.status !== 200) throw new Error(`Öffentliche Sitemap HTTP ${response.status}`);
  for (const [, loc] of (await response.text()).matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const url = new URL(loc);
    if (url.host === indexNowHost) paths.push(url.pathname);
  }
}
const keyFiles = (await readdir(new URL("../public/", import.meta.url))).filter((file) => /^[a-f0-9]{32}\.txt$/.test(file));
if (keyFiles.length !== 1) throw new Error("Genau eine öffentliche IndexNow-Schlüsseldatei ist erforderlich.");
const key = (await readFile(new URL(`../public/${keyFiles[0]}`, import.meta.url), "utf8")).trim();
if (keyFiles[0] !== `${key}.txt`) throw new Error("IndexNow-Dateiname und Schlüssel stimmen nicht überein.");
if (!paths.length) throw new Error("Bitte die aktualisierten öffentlichen Seitenpfade angeben.");
if (args.some((arg) => arg.startsWith("--") && !["--check", "--submit", "--dry-run", "--from-sitemap"].includes(arg))) {
  throw new Error("Unbekannte Option.");
}
const heads = paths.map((path) => {
  const head = sitemapHeadForPath(path);
  if (!head) throw new Error(`Keine öffentliche Seiten-Metadatenquelle: ${path}`);
  return head;
});
const payload = indexNowPayload(key, paths, paths);
if (check) {
  const get = async (url: string) => {
    const response = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(30_000) });
    if (response.status !== 200) throw new Error(`Öffentlicher Abruf HTTP ${response.status}: ${url}`);
    if (/noindex|none/i.test(response.headers.get("x-robots-tag") ?? "")) throw new Error(`Indexierung gesperrt: ${url}`);
    return response.text();
  };
  if ((await get(payload.keyLocation)).trim() !== key) {
    throw new Error("IndexNow-Schlüssel ist noch nicht öffentlich verfügbar. Zuerst auf Vercel veröffentlichen.");
  }
  const sitemap = await get(`https://${indexNowHost}/sitemap.xml`);
  const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;");
  for (const [i, url] of payload.urlList.entries()) {
    if (!sitemap.includes(`<loc>${url}</loc>`)) throw new Error(`Seite fehlt in der öffentlichen Sitemap: ${url}`);
    const html = await get(url);
    const head = heads[i];
    const title = head?.meta.find((meta) => "title" in meta)?.title;
    const description = head?.meta.find((meta) => "name" in meta && meta.name === "description")?.content;
    if (!title || !description || !html.includes(`<title>${escape(title)}</title>`) || !html.includes(`content="${escape(description)}"`)) {
      throw new Error(`Suchangaben noch nicht auf dem aktuellen Projektstand: ${url}`);
    }
    if (!html.includes(`rel="canonical" href="${url}"`)) throw new Error(`Canonical fehlt oder stimmt nicht: ${url}`);
    if (/<meta[^>]+name=["']robots["'][^>]+content=["'][^"']*(?:noindex|none)/i.test(html)) throw new Error(`Seite enthält noindex: ${url}`);
  }
  console.log(`${payload.urlList.length} veröffentlichte Seiten und IndexNow-Schlüssel geprüft.`);
}
if (submit) {
  const result = await sendIndexNow(payload);
  console.log(result.validationPending
    ? "IndexNow HTTP 202: URLs empfangen, Schlüsselvalidierung ausstehend. Keine Indexierung zugesichert."
    : "IndexNow HTTP 200: URLs empfangen. Keine Indexierung zugesichert.");
} else {
  console.log(`${check ? "Prüfung" : "Trockenlauf"}: ${payload.urlList.length} URLs, keine Meldung versendet.`);
  console.log(JSON.stringify(payload, null, 2));
}