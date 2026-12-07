"use client";

import { useState } from "react";
import { site } from "@/config/site";

type Status = "idle" | "sending" | "sent" | "error";
type Lead = { name: string; phone: string; city: string; message: string; page: string; url: string };

/**
 * טופס לידים קצר שמוצג מתחת ל-H1 בעמודי השירות.
 * שליחה ל-site.leadEmail: קודם Web3Forms (אם הוגדר site.web3formsKey), ואם לא, FormSubmit.
 * ב-FormSubmit, בפעם הראשונה נשלח לכתובת היעד מייל אקטיבציה, וצריך ללחוץ עליו פעם אחת.
 * אם שני השירותים נכשלים, הגולש מקבל קישור לשליחה במייל (mailto) עם הפרטים, וגם את מספר הטלפון.
 */
async function sendWeb3Forms(lead: Lead) {
  if (!site.web3formsKey) throw new Error("no key");
  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: site.web3formsKey,
      subject: `ליד חדש מהאתר: ${lead.page}`,
      from_name: "שיפוצים לי - טופס לידים",
      שם: lead.name,
      טלפון: lead.phone,
      עיר: lead.city,
      "איך אפשר לעזור": lead.message,
      "עמוד מקור": `${lead.page} - ${lead.url}`,
    }),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || !json.success) throw new Error("web3forms failed");
}

async function sendFormSubmit(lead: Lead) {
  const res = await fetch(`https://formsubmit.co/ajax/${site.leadEmail}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      שם: lead.name,
      טלפון: lead.phone,
      עיר: lead.city,
      "איך אפשר לעזור": lead.message,
      "עמוד מקור": `${lead.page} - ${lead.url}`,
      _subject: `ליד חדש מהאתר: ${lead.page}`,
      _template: "table",
      _captcha: "false",
    }),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.success === false || json.success === "false") throw new Error("formsubmit failed");
}

function mailtoHref(lead: Lead) {
  const body = [
    `שם: ${lead.name}`,
    `טלפון: ${lead.phone}`,
    `עיר: ${lead.city}`,
    `איך אפשר לעזור: ${lead.message}`,
    `עמוד: ${lead.url}`,
  ].join("\n");
  return `mailto:${site.leadEmail}?subject=${encodeURIComponent(
    `פנייה מהאתר: ${lead.page}`
  )}&body=${encodeURIComponent(body)}`;
}

export default function LeadForm({ pageTitle }: { pageTitle: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [lastLead, setLastLead] = useState<Lead | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("_honey")) return; // בוט מילא את שדה המלכודת

    const lead: Lead = {
      name: String(data.get("name") ?? ""),
      phone: String(data.get("phone") ?? ""),
      city: String(data.get("city") ?? ""),
      message: String(data.get("message") ?? ""),
      page: pageTitle,
      url: window.location.href,
    };
    setLastLead(lead);
    setStatus("sending");
    try {
      try {
        await sendWeb3Forms(lead);
      } catch {
        await sendFormSubmit(lead);
      }
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  const inputCls =
    "w-full rounded-lg border border-slate-300 bg-white p-3 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100";

  if (status === "sent") {
    return (
      <div role="status" className="mb-8 rounded-xl border border-green-200 bg-green-50 p-5 text-ink-900">
        <p className="font-bold">הפרטים התקבלו, תודה.</p>
        <p className="mt-1 text-sm text-ink-700">
          נחזור אליכם בטלפון בהקדם. אם זה דחוף, אפשר להתקשר ישירות:{" "}
          <a href={`tel:${site.phoneIntl}`} className="font-bold text-brand-700" dir="ltr">
            {site.phone}
          </a>
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-8 rounded-xl border border-brand-100 bg-slate-50 p-5"
      aria-label="טופס יצירת קשר"
    >
      {/* p ולא h2, כדי לא לשבש את היררכיית הכותרות ותוכן העניינים של העמוד */}
      <p className="mb-3 text-lg font-bold text-ink-900">השאירו פרטים ונחזור אליכם עם הצעת מחיר</p>
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-ink-700">שם</span>
          <input name="name" required autoComplete="name" className={inputCls} />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-ink-700">טלפון</span>
          <input
            name="phone"
            type="tel"
            required
            inputMode="tel"
            autoComplete="tel"
            pattern="[0-9+\-\s]{9,15}"
            title="מספר טלפון, לדוגמה 050-1234567"
            dir="ltr"
            className={inputCls}
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-ink-700">עיר</span>
          <input name="city" required autoComplete="address-level2" className={inputCls} />
        </label>
      </div>
      <label className="mt-3 block">
        <span className="mb-1 block text-sm font-medium text-ink-700">איך אפשר לעזור?</span>
        <textarea name="message" rows={2} className={inputCls} />
      </label>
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
        className="mt-3 w-full rounded-lg bg-brand-600 py-3 font-bold text-white hover:bg-brand-700 disabled:opacity-60 sm:w-auto sm:px-10"
      >
        {status === "sending" ? "שולח..." : "שליחה"}
      </button>
      {status === "error" && (
        <p role="alert" className="mt-3 text-sm font-medium text-red-700">
          השליחה לא הצליחה.{" "}
          {lastLead && (
            <a href={mailtoHref(lastLead)} className="font-bold underline">
              שלחו את הפרטים במייל
            </a>
          )}{" "}
          או התקשרו אלינו:{" "}
          <a href={`tel:${site.phoneIntl}`} className="font-bold underline" dir="ltr">
            {site.phone}
          </a>
        </p>
      )}
      <p className="mt-2 text-xs text-ink-500">בחינם וללא התחייבות. הפרטים ישמשו רק לחזרה אליכם.</p>
    </form>
  );
}
