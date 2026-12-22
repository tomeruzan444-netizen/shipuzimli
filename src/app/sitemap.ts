import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { getAllPages } from "@/lib/content";
import lastmod from "@/config/lastmod.json";

const dates = lastmod as Record<string, string>;

/** תאריך השינוי האחרון של עמוד: מ-git (npm run lastmod), ואם חסר, משדה updated (YYYY-MM) */
function modified(slug: string, updated?: string): Date | undefined {
  if (dates[slug]) return new Date(dates[slug]);
  if (updated) return new Date(`${updated}-01`);
  return undefined;
}

// עמודים שנבנים מקוד: התאריך של העמוד האחרון שהשתנה באתר
const latest = Object.values(dates).sort().at(-1);
const siteDate = latest ? new Date(latest) : undefined;

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, lastModified: siteDate, priority: 1 },
    { url: `${site.url}/contact`, priority: 0.8 },
    { url: `${site.url}/service-areas`, lastModified: siteDate, priority: 0.6 },
    { url: `${site.url}/site-map`, lastModified: siteDate, priority: 0.3 },
    ...getAllPages().map((p) => ({
      url: `${site.url}/${encodeURIComponent(p.slug)}`,
      lastModified: modified(p.slug, p.frontmatter.updated),
      priority: p.kind === "services" ? 0.9 : 0.5,
    })),
  ];
}
