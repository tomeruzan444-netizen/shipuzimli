"use client";

import { site, whatsappNumber } from "@/config/site";

/**
 * סרגל פעולות קבוע בתחתית המסך בנייד: חיוג, וואטסאפ (רק אם הוגדר מספר), הצעת מחיר.
 * "הצעת מחיר" גולל לטופס הלידים בעמוד אם קיים (#lead-form), ואחרת עובר לעמוד יצירת הקשר.
 * ה-body מקבל ריווח תחתון בגובה הסרגל (ב-layout), כך שהסרגל לא מסתיר תוכן או הודעות של הטופס.
 */
export default function MobileActionBar() {
  function goToForm(e: React.MouseEvent<HTMLAnchorElement>) {
    const form = document.getElementById("lead-form");
    if (!form) return; // אין טופס בעמוד: הקישור ל-/contact עובד כרגיל
    e.preventDefault();
    form.scrollIntoView({ behavior: "smooth", block: "start" });
    form.querySelector<HTMLInputElement>("input:not([type=hidden]):not(.hidden)")?.focus({ preventScroll: true });
  }

  const btn = "flex flex-1 flex-col items-center justify-center gap-0.5 py-2 text-xs font-bold";
  return (
    <nav
      aria-label="פעולות מהירות"
      className="fixed inset-x-0 bottom-0 z-40 flex border-t border-slate-200 bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-2px_8px_rgba(0,0,0,0.06)] md:hidden"
    >
      <a href={`tel:${site.phoneIntl}`} className={`${btn} text-navy-900`} aria-label={`חיוג: ${site.phone}`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="h-5 w-5">
          <path d="M5 4h4l1.5 4.5-2.2 1.7a13 13 0 0 0 5.5 5.5l1.7-2.2L20 15v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z" />
        </svg>
        חיוג
      </a>
      {whatsappNumber && (
        <a
          href={`https://wa.me/${whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          className={`${btn} border-r border-slate-200 text-navy-900`}
          aria-label="שליחת הודעת וואטסאפ"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="h-5 w-5">
            <path d="M4 20l1.3-3.9A8 8 0 1 1 8 18.8z M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 1a4 4 0 0 1-2-2l1-1-1-2z" />
          </svg>
          וואטסאפ
        </a>
      )}
      <a href="/contact" onClick={goToForm} className={`${btn} bg-brand-600 text-white`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="h-5 w-5">
          <path d="M5 4h14v16H5z M8.5 9h7 M8.5 12.5h7 M8.5 16h4" />
        </svg>
        הצעת מחיר
      </a>
    </nav>
  );
}
