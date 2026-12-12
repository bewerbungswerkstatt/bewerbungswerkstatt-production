import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/ContentPage";
import { seoHead, seoPages } from "@/lib/seo-pages";

export const Route = createFileRoute("/ratgeber/ats-lebenslauf-schweiz")({
  staticData: { sitemap: true },
  head: () => seoHead(seoPages.atsDe),
  component: () => <ContentPage page={seoPages.atsDe} />,
});
