import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/ContentPage";
import { seoHead, seoPages } from "@/lib/seo-pages";

export const Route = createFileRoute("/ratgeber/keine-einladung-vorstellungsgespraech")({
  staticData: { sitemap: true },
  head: () => seoHead(seoPages.interviewDe),
  component: () => <ContentPage page={seoPages.interviewDe} />,
});
