import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/site/AboutPage";
import { aboutHead } from "@/lib/about-content";

export const Route = createFileRoute("/ueber-uns")({
  staticData: { sitemap: true },
  head: () => aboutHead("de"),
  component: () => <AboutPage lang="de" />,
});
