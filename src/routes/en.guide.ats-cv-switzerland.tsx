import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/ContentPage";
import { seoHead, seoPages } from "@/lib/seo-pages";

export const Route = createFileRoute("/en/guide/ats-cv-switzerland")({
  staticData: { sitemap: true },
  head: () => seoHead(seoPages.atsEn),
  component: () => <ContentPage page={seoPages.atsEn} />,
});
