// IndexNow keys are intentionally public ownership proofs, not private API credentials.
export const indexNowHost = "www.bewerbungswerkstatt.ch";
export const indexNowEndpoint = "https://api.indexnow.org/indexnow";

export function indexNowPayload(key: string, paths: string[], sitemapPaths: string[]) {
  if (!/^[a-zA-Z0-9-]{8,128}$/.test(key)) throw new Error("Ungültiger IndexNow-Schlüssel.");
  const unique = [...new Set(paths)];
  if (unique.length === 0 || unique.length > 10_000) throw new Error("IndexNow benötigt 1 bis 10’000 URLs.");
  for (const path of unique) {
    if (!path.startsWith("/") || path.startsWith("//") || /[?#\\]/.test(path) || !sitemapPaths.includes(path)) {
      throw new Error(`Keine öffentliche Sitemap-Seite: ${path}`);
    }
  }
  return {
    host: indexNowHost,
    key,
    keyLocation: `https://${indexNowHost}/${key}.txt`,
    urlList: unique.map((path) => `https://${indexNowHost}${path}`),
  };
}

export async function sendIndexNow(payload: ReturnType<typeof indexNowPayload>, request: typeof fetch = fetch) {
  const response = await request(indexNowEndpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(30_000),
  });
  const body = await response.text();
  if (response.status !== 200 && response.status !== 202) {
    throw new Error(`IndexNow HTTP ${response.status}: ${body}`);
  }
  return { status: response.status, validationPending: response.status === 202, body };
}