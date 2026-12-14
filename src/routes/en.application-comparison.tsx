import { createFileRoute } from "@tanstack/react-router";
import { ComparisonPage } from "@/components/site/ComparisonPage";
import { comparisonHead } from "@/lib/comparison-content";

export const Route = createFileRoute("/en/application-comparison")({
  staticData: { sitemap: true },
  head: () => comparisonHead("en"),
  component: () => <ComparisonPage lang="en" />,
});
