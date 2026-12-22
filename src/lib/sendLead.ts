import { site } from "@/config/site";

/**
 * שליחת ליד דרך Web3Forms. המייל שאליו הליד מגיע נקבע בחשבון Web3Forms
 * שמשויך ל-site.web3formsKey (המפתח ציבורי בהגדרה ובטוח בקוד צד לקוח).
 * מחזיר שגיאה אם השליחה נכשלה או לא ענתה תוך 20 שניות.
 */
export async function sendLead(subject: string, fields: Record<string, string>) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: site.web3formsKey,
        subject,
        from_name: "שיפוצים לי - טופס לידים",
        ...fields,
      }),
      signal: controller.signal,
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || !json.success) throw new Error(json.message || "web3forms failed");
  } finally {
    clearTimeout(timer);
  }
}

/** קישור mailto לגיבוי, כשהשליחה נכשלת. */
export function leadMailto(subject: string, fields: Record<string, string>) {
  const body = Object.entries(fields)
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");
  return `mailto:${site.leadEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
