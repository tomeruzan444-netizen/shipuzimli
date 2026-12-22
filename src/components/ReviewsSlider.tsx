"use client";

import { usePathname } from "next/navigation";
import { reviews } from "@/config/reviews";

/** כמה ביקורות מוצגות בכל עמוד */
const PER_PAGE = 3;

function Stars() {
  return (
    <div className="flex gap-0.5" aria-label="דירוג 5 מתוך 5 כוכבים">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 24 24" aria-hidden className="h-[18px] w-[18px] fill-[#fbbc04]">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

/** בחירה קבועה לכל כתובת: אותו עמוד מציג תמיד אותן 3 ביקורות, ועמודים שונים מציגים ביקורות שונות */
function pick(path: string) {
  let h = 0;
  for (const ch of path) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const start = h % reviews.length;
  return Array.from({ length: Math.min(PER_PAGE, reviews.length) }, (_, i) => reviews[(start + i) % reviews.length]);
}

/** ביקורות לקוחות בפוטר: עד 3 בעמוד. הנוסח מוצג כפי שהוא ב-src/config/reviews.ts */
export default function ReviewsSlider() {
  const shown = pick(usePathname() ?? "/");
  return (
    <section aria-label="ביקורות לקוחות" className="mb-10 border-b border-white/10 pb-10">
      <div className="mb-6">
        <p className="text-xl font-black text-white md:text-2xl">מה הלקוחות שלנו אומרים</p>
        <div className="mt-1.5 flex items-center gap-2 text-sm text-slate-300">
          <Stars />
          <span>5.0 מתוך 5 · {reviews.length} ביקורות</span>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {shown.map((r) => (
          <article key={r.name + r.city} className="flex flex-col rounded-xl bg-white p-5 text-right shadow-lg">
            <div className="mb-3 flex items-center justify-between">
              <Stars />
              <span aria-hidden className="text-3xl leading-none text-navy-700">&rdquo;</span>
            </div>
            <p className="flex-1 text-sm leading-relaxed text-ink-700">{r.text}</p>
            <footer className="mt-4 border-t border-slate-100 pt-3">
              <span className="font-bold text-navy-900">{r.name}</span>
              <span className="text-ink-500"> - {r.city}</span>
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
}
