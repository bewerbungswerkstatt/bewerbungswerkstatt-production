import { useEffect, useRef, useState, type ReactNode } from "react";
import type { HomeContent, Lang } from "@/lib/home-content";
import {
  formatMarketText,
  formatNumber,
  formatPercent,
  type LabourMarketData,
} from "@/lib/verified-facts";

export function MarketStatCard({
  value,
  title,
  text,
  word = false,
}: {
  value: ReactNode;
  title: string;
  text: string;
  word?: boolean;
}) {
  return (
    <article className="stat-card">
      <div className={`stat ${word ? "stat--word" : ""}`}><span>{value}</span><sup>*</sup></div>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}

export function MarketStats({ t, lang, market }: { t: HomeContent; lang: Lang; market: LabourMarketData }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.18 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const text = (value: string) => formatMarketText(value, lang, market);
  return (
    <div ref={ref} className={`market-grid ${visible ? "market-grid--visible" : ""}`}>
      <MarketStatCard value={formatPercent(market.itUnemploymentRate, lang)} title={text(t.stats[0][0])} text={text(t.stats[0][1])} />
      <MarketStatCard value={t.stats[1][0]} title={t.stats[1][1]} text={t.stats[1][2]} word />
      <MarketStatCard value={formatNumber(market.reportedVacancies, lang)} title={text(t.stats[2][0])} text={text(t.stats[2][1])} />
    </div>
  );
}
