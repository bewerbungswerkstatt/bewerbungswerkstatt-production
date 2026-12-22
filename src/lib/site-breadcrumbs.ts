import type { Lang } from "./home-content";

export function siteBreadcrumbs(lang: Lang, path: string, label: string) {
  const de = lang === "de";
  const items = [{ path: de ? "/" : "/en", label: de ? "Startseite" : "Home" }];
  if (path.startsWith(de ? "/ratgeber/" : "/en/guide/")) {
    items.push({ path: de ? "/ratgeber" : "/en/guide", label: de ? "Ratgeber" : "Guides" });
  }
  items.push({ path, label: label.replace(/^(Ratgeber|Guide):\s*/i, "") });
  return items;
}

export function breadcrumbSchema(items: ReturnType<typeof siteBreadcrumbs>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: `https://www.bewerbungswerkstatt.ch${item.path}`,
    })),
  };
}