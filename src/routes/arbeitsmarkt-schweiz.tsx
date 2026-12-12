import { createFileRoute } from "@tanstack/react-router";
import { LabourMarketPage, LabourMarketRouteError, LabourMarketRouteNotFound } from "@/components/site/LabourMarketPage";
import { getLabourMarket } from "@/lib/labour-market.functions";
import { labourMarketHead } from "@/lib/labour-market-head";

export const Route = createFileRoute("/arbeitsmarkt-schweiz")({
  staticData: { sitemap: true },
  head: () => labourMarketHead("de"),
  loader: () => getLabourMarket(),
  staleTime: 60 * 60 * 1000,
  gcTime: 24 * 60 * 60 * 1000,
  errorComponent: LabourMarketRouteError,
  notFoundComponent: LabourMarketRouteNotFound,
  component: () => {
    const market = Route.useLoaderData();
    return <LabourMarketPage lang="de" market={market} />;
  },
});
