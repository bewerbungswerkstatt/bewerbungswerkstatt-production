import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/ContentPage";
import { seoHead, seoPages } from "@/lib/seo-pages";

export const Route = createFileRoute("/en/guide/cv-mistakes-switzerland")({
  staticData: { sitemap: true },
  head: () => seoHead(seoPages.cvFehlerEn),
  component: () => <ContentPage page={seoPages.cvFehlerEn} />,
});
