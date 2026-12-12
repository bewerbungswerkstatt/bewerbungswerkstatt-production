import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/site/HomePage";
import { LabourMarketRouteError, LabourMarketRouteNotFound } from "@/components/site/LabourMarketPage";
import { getLabourMarket } from "@/lib/labour-market.functions";
import { homeHead } from "@/lib/home-head";

export const Route = createFileRoute("/en/")({
  staticData: { sitemap: true },
  head: () => homeHead("en"),
  loader: () => getLabourMarket(),
  staleTime: 60 * 60 * 1000,
  gcTime: 24 * 60 * 60 * 1000,
  errorComponent: LabourMarketRouteError,
  notFoundComponent: LabourMarketRouteNotFound,
  component: () => {
    const market = Route.useLoaderData();
    return <HomePage lang="en" market={market} />;
  },
});
