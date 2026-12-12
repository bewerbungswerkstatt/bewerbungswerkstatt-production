import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/ContentPage";
import { seoHead, seoPages } from "@/lib/seo-pages";

export const Route = createFileRoute("/bewerbungstraining-schulklassen")({
  staticData: { sitemap: true },
  head: () => seoHead(seoPages.schoolDe),
  component: () => <ContentPage page={seoPages.schoolDe} />,
});
