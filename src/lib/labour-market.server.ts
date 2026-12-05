import { labourMarket, secoReportsPage, type LabourMarketData } from "@/lib/verified-facts";
import { findLatestSecoReport, parseLabourMarketReport } from "@/lib/labour-market-parser";

const CACHE_MS = 6 * 60 * 60 * 1000;
const RETRY_MS = 15 * 60 * 1000;
const REQUEST_TIMEOUT_MS = 10_000;

let cached: LabourMarketData = { ...labourMarket };
let fetchedAt = 0;
let lastAttempt = 0;
let pending: Promise<LabourMarketData> | null = null;

async function fetchSeco(url: string) {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    headers: { "User-Agent": "Bewerbungswerkstatt labour-market updater" },
  });
  if (!response.ok) throw new Error(`SECO request failed with status ${response.status}`);
  return response;
}

async function downloadLatestLabourMarket(): Promise<LabourMarketData> {
  const listing = await fetchSeco(secoReportsPage);
  const report = findLatestSecoReport(await listing.text());
  const pdfResponse = await fetchSeco(report.url);
  const { getDocumentProxy, extractText } = await import("unpdf");
  const pdf = await getDocumentProxy(new Uint8Array(await pdfResponse.arrayBuffer()));
  const extracted = await extractText(pdf, { mergePages: true });
  const text = Array.isArray(extracted.text) ? extracted.text.join("\n") : extracted.text;
  return parseLabourMarketReport(text, report.url, report.period);
}

export async function getLatestLabourMarket(): Promise<LabourMarketData> {
  const now = Date.now();
  if (now - fetchedAt < CACHE_MS) return cached;
  if (now - lastAttempt < RETRY_MS) return cached;
  if (pending) return pending;

  lastAttempt = now;
  pending = downloadLatestLabourMarket()
    .then((data) => {
      cached = data;
      fetchedAt = Date.now();
      return data;
    })
    .catch((error: unknown) => {
      console.error("SECO labour market update failed", error instanceof Error ? error.message : error);
      return cached;
    })
    .finally(() => {
      pending = null;
    });
  return pending;
}
