import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { serviceRegions, cityServices } from "@/config/site";
import { getPageBySlug } from "@/lib/content";

export const metadata: Metadata = {
  title: "אזורי שירות - קבלן שיפוצים, צביעה ותיקון דלתות לפי עיר",
  description:
    "כל הערים והאזורים שבהם יש לנו מדריך מקומי: קבלן שיפוצים, צביעת דירה ותיקון דלתות, מסודרים לפי אזור. בחרו עיר וראו מחירים מקומיים.",
  alternates: { canonical: "/service-areas" },
};

/** שם העיר מתוך ה-keyword של אחד מעמודי העיר ("קבלן שיפוצים בחיפה" -> "חיפה") */
function cityName(city: string): string | null {
  for (const s of cityServices) {
    const kw = getPageBySlug(`${s.prefix}${city}`)?.frontmatter.keyword;
    if (kw) {
      const rest = kw.slice(s.label.length).trim();
      return rest.startsWith("ב") ? rest.slice(1) : rest;
    }
  }
  return null;
}

export default function ServiceAreasPage() {
  const regions = serviceRegions.map((r) => ({
    ...r,
    rows: r.cities
      .map((city) => ({
        city,
        name: cityName(city),
        links: cityServices.map((s) => {
          const slug = `${s.prefix}${city}`;
          return getPageBySlug(slug) ? { href: `/${slug}`, label: s.label } : null;
        }),
      }))
      .filter((row) => row.name),
    regional: r.regionSlugs
      .map((slug) => getPageBySlug(slug))
      .filter((p) => p !== undefined)
      .map((p) => ({ href: `/${p.slug}`, label: p.frontmatter.keyword })),
  }));

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <Breadcrumbs crumbs={[{ title: "אזורי שירות" }]} />
      <h1 className="text-3xl font-black text-navy-900 md:text-4xl">אזורי שירות</h1>
      <p className="mt-3 max-w-2xl text-ink-700">
        לכל עיר ברשימה יש מדריך מקומי עם מחירים, סוגי הבנייה בעיר ומה חשוב לבדוק לפני שמתחילים.
        הערים מסודרות לפי אזור, ולצד כל עיר מופיעים השירותים שיש לה עמוד משלה.
      </p>
      <p className="mt-2 text-sm text-ink-500">
        המדריכים הארציים:{" "}
        {cityServices.map((s, i) => (
          <span key={s.hub}>
            {i > 0 && " · "}
            <a href={s.hub} className="font-medium text-navy-900 underline-offset-2 hover:text-brand-600 hover:underline">
              {s.label}
            </a>
          </span>
        ))}
      </p>

      {regions.map((r) => (
        <section key={r.title} className="mt-10">
          <h2 className="border-b-2 border-brand-600 pb-2 text-xl font-bold text-navy-900">{r.title}</h2>
          {r.regional.length > 0 && (
            <p className="mt-3 text-sm text-ink-700">
              מדריך אזורי:{" "}
              {r.regional.map((l, i) => (
                <span key={l.href}>
                  {i > 0 && " · "}
                  <a href={l.href} className="font-medium text-navy-900 hover:text-brand-600">
                    {l.label}
                  </a>
                </span>
              ))}
            </p>
          )}
          <div className="mt-3 overflow-x-auto">
            <table className="w-full table-fixed border-collapse text-xs sm:text-sm">
              <caption className="sr-only">ערים ושירותים באזור {r.title}</caption>
              <thead>
                <tr className="bg-navy-900 text-white">
                  <th scope="col" className="p-2 text-right font-bold sm:p-2.5">עיר</th>
                  {cityServices.map((s) => (
                    <th key={s.prefix} scope="col" className="p-2 text-right font-bold sm:p-2.5">
                      {s.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {r.rows.map((row) => (
                  <tr key={row.city} className="border-b border-slate-200">
                    <th scope="row" className="p-2 text-right font-bold text-navy-900 sm:p-2.5">
                      {row.name}
                    </th>
                    {row.links.map((l, i) =>
                      l ? (
                        <td key={i} className="p-2 sm:p-2.5">
                          <a href={l.href} className="text-brand-700 hover:underline">
                            {l.label} ב{row.name}
                          </a>
                        </td>
                      ) : (
                        <td key={i} className="p-2 text-ink-500 sm:p-2.5">
                          <span className="sr-only">אין עמוד</span>
                          <span aria-hidden>-</span>
                        </td>
                      )
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}

    </div>
  );
}
