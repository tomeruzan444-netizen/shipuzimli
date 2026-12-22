import { site } from "@/config/site";
import NavMenu from "@/components/NavMenu";

/**
 * הדר רזה: לוגו, שורת ניווט אחת וכפתור טלפון. נדבק בגלילה, גובה 64px.
 * כל הקישורים נמצאים ב-HTML מהשרת; NavMenu רק פותח וסוגר אותם.
 */
export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="/" className="flex shrink-0 items-center gap-2" aria-label="שיפוצים לי - דף הבית">
          <span className="rounded-lg bg-navy-900 px-2.5 py-1 text-lg font-black text-white">
            שיפוצים
          </span>
          <span className="text-lg font-black text-brand-600">לי</span>
        </a>
        <NavMenu />
        <a
          href={`tel:${site.phoneIntl}`}
          aria-label={`חיוג לשיפוצים לי: ${site.phone}`}
          className="hidden h-10 shrink-0 items-center whitespace-nowrap rounded-lg bg-brand-600 px-4 text-sm font-bold text-white hover:bg-brand-700 md:flex"
        >
          {site.phone}
        </a>
      </div>
    </header>
  );
}
