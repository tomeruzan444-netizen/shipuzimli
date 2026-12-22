import { site, footerColumns, footerBusinessLinks } from "@/config/site";
import ReviewsSlider from "@/components/ReviewsSlider";

/**
 * פוטר רזה: 4 עמודות ועד 25 קישורים בסך הכול.
 * כותרות העמודות הן p ולא h2-h6, כדי לא להיכנס להיררכיית הכותרות של העמוד.
 */
export default function Footer() {
  return (
    <footer className="mt-16 bg-navy-950 text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <ReviewsSlider />
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {footerColumns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="mb-3 text-sm font-bold text-white">{col.title}</p>
              <ul className="space-y-1.5 text-sm">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="hover:text-white">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <nav aria-label={site.name}>
            <p className="mb-3 text-sm font-bold text-white">{site.name}</p>
            <ul className="space-y-1.5 text-sm">
              {footerBusinessLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={`tel:${site.phoneIntl}`} className="hover:text-white" dir="ltr">
                  {site.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="hover:text-white">
                  {site.email}
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <p className="mt-8 border-t border-slate-700 pt-5 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </footer>
  );
}
