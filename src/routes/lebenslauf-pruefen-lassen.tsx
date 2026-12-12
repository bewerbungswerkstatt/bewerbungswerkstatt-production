import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/ContentPage";
import { seoHead, seoPages } from "@/lib/seo-pages";

export const Route = createFileRoute("/lebenslauf-pruefen-lassen")({
  staticData: { sitemap: true },
  head: () => seoHead(seoPages.cvCheckDe),
  component: () => <ContentPage page={seoPages.cvCheckDe} />,
});
