"use client";

import { useState } from "react";
import { site } from "@/config/site";
import { sendLead, leadMailto } from "@/lib/sendLead";

type Status = "idle" | "sending" | "sent" | "error";
const SUBJECT = "ליד חדש מעמוד צור קשר - שיפוצים לי";

/** טופס עמוד צור קשר. שולח דרך Web3Forms, ובכישלון מציע mailto עם הפרטים. */
export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [fields, setFields] = useState<Record<string, string> | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("_honey")) return; // בוט מילא את שדה המלכודת
    const f = {
      שם: String(data.get("name") ?? ""),
      טלפון: String(data.get("phone") ?? ""),
      עיר: String(data.get("city") ?? ""),
      "סוג העבודה": String(data.get("service") ?? ""),
      פרטים: String(data.get("details") ?? ""),
      "עמוד מקור": window.location.href,
    };
    setFields(f);
    setStatus("sending");
    try {
      await sendLead(SUBJECT, f);
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  const inputCls =
    "w-full rounded-lg border border-slate-300 p-3 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100";

  return (
    <form onSubmit={handleSubmit} className="rounded-xl border border-slate-200 bg-slate-50 p-6">
      <h2 className="mb-4 text-lg font-bold text-ink-900">השאירו פרטים ונחזור אליכם</h2>
      <div className="space-y-3">
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-ink-700">שם מלא</span>
          <input name="name" required autoComplete="name" className={inputCls} />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-ink-700">טלפון נייד</span>
          <input name="phone" type="tel" required autoComplete="tel" dir="ltr" className={inputCls} />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-ink-700">עיר</span>
          <input name="city" autoComplete="address-level2" className={inputCls} />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-ink-700">סוג העבודה</span>
          <select name="service" className={inputCls} defaultValue="שיפוץ כללי">
            {[
              "שיפוץ כללי",
              "שיפוץ דירה / בית",
              "שיפוץ אמבטיה / מקלחת",
              "צביעה",
              "איטום",
              "ריצוף",
              "עבודות גבס",
              "אחר",
            ].map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-ink-700">פרטים נוספים</span>
          <textarea name="details" rows={3} className={inputCls} />
        </label>
      </div>
      <input
        type="text"
        name="_honey"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-4 w-full rounded-lg bg-brand-600 py-3 font-bold text-white hover:bg-brand-700 disabled:opacity-60"
      >
        {status === "sending" ? "שולח..." : "שליחה"}
      </button>
      {status === "sent" && (
        <p role="status" className="mt-3 text-sm font-medium text-navy-700">
          הפרטים התקבלו, תודה. נחזור אליכם בטלפון בהקדם.
        </p>
      )}
      {status === "error" && (
        <p role="alert" className="mt-3 text-sm font-medium text-red-700">
          השליחה לא הצליחה.{" "}
          {fields && (
            <a href={leadMailto(SUBJECT, fields)} className="font-bold underline">
              שלחו את הפרטים במייל
            </a>
          )}{" "}
          או התקשרו אלינו:{" "}
          <a href={`tel:${site.phoneIntl}`} className="font-bold underline" dir="ltr">
            {site.phone}
          </a>
        </p>
      )}
      <p className="mt-3 text-xs text-ink-500">
        השירות ניתן בחינם וללא התחייבות. הפרטים ישמשו אך ורק לחזרה אליכם.
      </p>
    </form>
  );
}
