import { createFileRoute } from "@tanstack/react-router";
import { getRouterInstance } from "@tanstack/react-start";
import { sitemapStaticPaths, sitemapXML, type SitemapEntry } from "@/lib/sitemap";
import { sitemapPageMetadata } from "@/lib/sitemap-metadata";

const BASE_URL = "https://www.bewerbungswerkstatt.ch";

export const Route = createFileRoute("/sitemap.xml")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async () => {
        const router = await getRouterInstance();
        const paths = sitemapStaticPaths(router).map((path) => path === "/" ? path : path.replace(/\/$/, ""));
        const entries: SitemapEntry[] = paths.map((path) => ({ path, ...sitemapPageMetadata(path, paths) }));
        if (entries.length === 0) {
          return new Response("No public pages are included in the sitemap", { status: 404, headers: { "Cache-Control": "no-store" } });
        }
        return new Response(sitemapXML(BASE_URL, entries), {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
