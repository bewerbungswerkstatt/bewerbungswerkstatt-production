import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/ContentPage";
import { seoHead, seoPages } from "@/lib/seo-pages";

export const Route = createFileRoute("/en/guide/cover-letter-switzerland")({
  staticData: { sitemap: true },
  head: () => seoHead(seoPages.motivationEn),
  component: () => <ContentPage page={seoPages.motivationEn} />,
});
