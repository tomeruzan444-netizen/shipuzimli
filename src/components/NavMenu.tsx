"use client";

import { useEffect, useRef, useState } from "react";
import { servicesMenu, pricesMenu, headerLinks, site } from "@/config/site";

type MenuId = "services" | "prices" | "mobile" | null;

const linkCls = "rounded-md px-2.5 py-2 text-sm font-medium text-ink-700 hover:text-brand-600";
const chevron = (open: boolean) => (
  <span aria-hidden className={`inline-block text-[0.55rem] transition-transform ${open ? "rotate-180" : ""}`}>
    &#x25BC;
  </span>
);

/**
 * ניווט ראשי. במחשב: שורה אחת עם שני תפריטים נפתחים ("שירותים", "מחירונים") וקישורים ישירים.
 * בנייד: כפתור שפותח את אותם קישורים ברשימה אחת.
 * דפוס disclosure: כפתור עם aria-expanded, Escape סוגר ומחזיר פוקוס, לחיצה בחוץ סוגרת.
 * התפריטים נשארים ב-DOM (hidden), כך שכל הקישורים נמצאים ב-HTML מהשרת.
 */
export default function NavMenu() {
  const [open, setOpen] = useState<MenuId>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttons = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        buttons.current[open]?.focus();
        setOpen(null);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  const toggle = (id: Exclude<MenuId, null>) => setOpen((cur) => (cur === id ? null : id));
  // סגירה כשהפוקוס יוצא מהתפריט (טאב החוצה)
  const onBlurMenu = (e: React.FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(null);
  };

  return (
    <div ref={rootRef} className="flex flex-1 items-center justify-end lg:justify-center">
      {/* מחשב */}
      <nav aria-label="ניווט ראשי" className="hidden items-center gap-1 lg:flex">
        <div className="relative" onBlur={onBlurMenu}>
          <button
            ref={(el) => { buttons.current.services = el; }}
            type="button"
            aria-expanded={open === "services"}
            aria-controls="menu-services"
            onClick={() => toggle("services")}
            className={`${linkCls} flex items-center gap-1`}
          >
            שירותים {chevron(open === "services")}
          </button>
          <div
            id="menu-services"
            hidden={open !== "services"}
            className="absolute right-0 top-full z-50 mt-2 w-[44rem] rounded-xl border border-slate-200 bg-white p-5 shadow-lg"
          >
            <div className="grid grid-cols-4 gap-5">
              {servicesMenu.map((col) => (
                <div key={col.title}>
                  <p className="mb-2 text-xs font-bold text-navy-900">{col.title}</p>
                  <ul className="space-y-1">
                    {col.links.map((l) => (
                      <li key={l.href}>
                        <a href={l.href} className="block rounded px-1 py-1 text-sm text-ink-700 hover:bg-brand-50 hover:text-brand-600">
                          {l.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="relative" onBlur={onBlurMenu}>
          <button
            ref={(el) => { buttons.current.prices = el; }}
            type="button"
            aria-expanded={open === "prices"}
            aria-controls="menu-prices"
            onClick={() => toggle("prices")}
            className={`${linkCls} flex items-center gap-1`}
          >
            מחירונים {chevron(open === "prices")}
          </button>
          <ul
            id="menu-prices"
            hidden={open !== "prices"}
            className="absolute right-0 top-full z-50 mt-2 w-64 rounded-xl border border-slate-200 bg-white py-2 shadow-lg"
          >
            {pricesMenu.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="block px-4 py-1.5 text-sm text-ink-700 hover:bg-brand-50 hover:text-brand-600">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {headerLinks.map((l) => (
          <a key={l.href} href={l.href} className={linkCls}>
            {l.label}
          </a>
        ))}
      </nav>

      {/* נייד וטאבלט */}
      <button
        ref={(el) => { buttons.current.mobile = el; }}
        type="button"
        aria-expanded={open === "mobile"}
        aria-controls="menu-mobile"
        aria-label={open === "mobile" ? "סגירת תפריט הניווט" : "פתיחת תפריט הניווט"}
        onClick={() => toggle("mobile")}
        className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-navy-900 lg:hidden"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden className="h-6 w-6">
          <path d={open === "mobile" ? "M6 6l12 12 M18 6L6 18" : "M4 7h16 M4 12h16 M4 17h16"} />
        </svg>
      </button>
      <nav
        id="menu-mobile"
        aria-label="ניווט ראשי לנייד"
        hidden={open !== "mobile"}
        className="absolute inset-x-0 top-16 max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-slate-200 bg-white px-4 pb-24 pt-2 shadow-lg lg:hidden"
      >
        <ul className="divide-y divide-slate-100">
          <li>
            <details className="group/acc">
              <summary className="flex cursor-pointer list-none items-center justify-between py-3 font-medium text-navy-900">
                שירותים <span aria-hidden className="text-[0.6rem] text-ink-500 group-open/acc:rotate-180">&#x25BC;</span>
              </summary>
              {servicesMenu.map((col) => (
                <div key={col.title} className="pb-2 pr-3">
                  <p className="pt-1 text-xs font-bold text-ink-500">{col.title}</p>
                  <ul>
                    {col.links.map((l) => (
                      <li key={l.href}>
                        <a href={l.href} className="block py-2 text-sm text-ink-700">{l.label}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </details>
          </li>
          <li>
            <details className="group/acc">
              <summary className="flex cursor-pointer list-none items-center justify-between py-3 font-medium text-navy-900">
                מחירונים <span aria-hidden className="text-[0.6rem] text-ink-500 group-open/acc:rotate-180">&#x25BC;</span>
              </summary>
              <ul className="pb-2 pr-3">
                {pricesMenu.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="block py-2 text-sm text-ink-700">{l.label}</a>
                  </li>
                ))}
              </ul>
            </details>
          </li>
          {headerLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(null)} className="block py-3 font-medium text-navy-900">
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a href={`tel:${site.phoneIntl}`} className="block py-3 font-bold text-brand-700" dir="ltr">
              {site.phone}
            </a>
          </li>
        </ul>
      </nav>
    </div>
  );
}
