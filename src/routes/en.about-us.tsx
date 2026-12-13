import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/site/AboutPage";
import { aboutHead } from "@/lib/about-content";

export const Route = createFileRoute("/en/about-us")({
  staticData: { sitemap: true },
  head: () => aboutHead("en"),
  component: () => <AboutPage lang="en" />,
});
