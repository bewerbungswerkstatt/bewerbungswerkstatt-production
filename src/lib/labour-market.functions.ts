import { createServerFn } from "@tanstack/react-start";
import type { LabourMarketData } from "@/lib/verified-facts";

export const getLabourMarket = createServerFn({ method: "GET" }).handler(async (): Promise<LabourMarketData> => {
  const { getLatestLabourMarket } = await import("@/lib/labour-market.server");
  return getLatestLabourMarket();
});
