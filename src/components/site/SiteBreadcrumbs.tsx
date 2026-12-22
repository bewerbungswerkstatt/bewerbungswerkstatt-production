import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import type { Lang } from "@/lib/home-content";
import { breadcrumbSchema, siteBreadcrumbs } from "@/lib/site-breadcrumbs";

export function SiteBreadcrumbs({ lang, path, label }: { lang: Lang; path: string; label: string }) {
  const items = siteBreadcrumbs(lang, path, label);
  return <>
    <nav className="site-breadcrumbs" aria-label={lang === "de" ? "Brotkrümelnavigation" : "Breadcrumbs"}>
      <ol>
        {items.map((item, index) => <li key={item.path}>
          {index > 0 && <ChevronRight aria-hidden="true" />}
          {index === items.length - 1
            ? <span aria-current="page">{item.label}</span>
            : <Link to={item.path === "/ratgeber" ? "/ratgeber" : item.path === "/en/guide" ? "/en/guide" : lang === "de" ? "/" : "/en"}>{item.label}</Link>}
        </li>)}
      </ol>
    </nav>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(items)).replace(/</g, "\\u003c") }} />
  </>;
}