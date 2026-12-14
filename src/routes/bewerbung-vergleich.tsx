import { createFileRoute } from "@tanstack/react-router";
import { ComparisonPage } from "@/components/site/ComparisonPage";
import { comparisonHead } from "@/lib/comparison-content";

export const Route = createFileRoute("/bewerbung-vergleich")({
  staticData: { sitemap: true },
  head: () => comparisonHead("de"),
  component: () => <ComparisonPage lang="de" />,
});
