import { createFileRoute, redirect } from "@tanstack/react-router";

// Old school-offer URL from the previous website; permanently forward to the school training page.
export const Route = createFileRoute("/schulen")({
  staticData: { sitemap: false },
  beforeLoad: () => {
    throw redirect({ to: "/bewerbungstraining-schulklassen", statusCode: 301 });
  },
});
