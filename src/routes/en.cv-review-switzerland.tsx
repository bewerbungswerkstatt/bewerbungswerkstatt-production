import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/ContentPage";
import { seoHead, seoPages } from "@/lib/seo-pages";

export const Route = createFileRoute("/en/cv-review-switzerland")({
  staticData: { sitemap: true },
  head: () => seoHead(seoPages.cvCheckEn),
  component: () => <ContentPage page={seoPages.cvCheckEn} />,
});
