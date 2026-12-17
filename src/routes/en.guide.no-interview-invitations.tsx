import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/ContentPage";
import { seoHead, seoPages } from "@/lib/seo-pages";

export const Route = createFileRoute("/en/guide/no-interview-invitations")({
  staticData: { sitemap: true },
  head: () => seoHead(seoPages.interviewEn),
  component: () => <ContentPage page={seoPages.interviewEn} />,
});
