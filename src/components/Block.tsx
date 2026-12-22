import Infographic from "@/components/Infographic";
import type { PageFrontmatter, BlockData } from "@/lib/content";

/**
 * ספריית הבלוקים של עמודי התוכן.
 * הנתונים של כל בלוק יושבים ב-frontmatter תחת blocks.<id>, והמיקום שלו נקבע ב-MDX: <Block id="compare" />.
 * כך לכל עמוד יש הרכב וסדר משלו, בלי תנאים בקוד. העיצוב אחיד לכל הבלוקים.
 * (MDX באתר לא מעביר ביטויי JS, ולכן הנתונים לא נכתבים כ-props.)
 */
export default function Block({ id, fm }: { id: string; fm: PageFrontmatter }) {
  const b = fm.blocks?.[id];
  if (!b) return null;
  return <BlockView b={b} />;
}

const box = "my-7 rounded-xl border border-slate-200 bg-white";
const head = "border-b border-slate-200 bg-navy-50 px-4 py-3 text-base font-bold text-navy-900";

function Title({ text }: { text?: string }) {
  return text ? <p className={head}>{text}</p> : null;
}

function BlockView({ b }: { b: BlockData }) {
  switch (b.type) {
    case "compare":
      return (
        <figure className={`${box} overflow-hidden`}>
          {b.title && <figcaption className={head}>{b.title}</figcaption>}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-navy-900 text-right text-white">
                  {b.columns.map((c) => (
                    <th key={c} scope="col" className="bg-navy-900! p-3 font-bold text-white!">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {b.rows.map((r, i) => (
                  <tr key={i} className="border-t border-slate-200 even:bg-slate-50">
                    {r.map((cell, j) =>
                      j === 0 ? (
                        <th key={j} scope="row" className="p-3 text-right font-bold text-navy-900">
                          {cell}
                        </th>
                      ) : (
                        <td key={j} className="p-3 text-ink-700">
                          {cell}
                        </td>
                      )
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {b.note && <p className="bg-slate-50 p-3 text-xs text-ink-500">{b.note}</p>}
        </figure>
      );

    case "diagnosis":
      return (
        <section className={box} aria-label={b.title}>
          <Title text={b.title} />
          <ul className="divide-y divide-slate-200">
            {b.items.map((it) => (
              <li key={it.symptom} className="grid gap-1 p-4 sm:grid-cols-[1fr_1fr] sm:gap-4">
                <div>
                  <p className="text-xs font-bold text-ink-500">מה רואים</p>
                  <p className="font-bold text-navy-900">{it.symptom}</p>
                </div>
                <div className="text-sm text-ink-700">
                  {it.cause && (
                    <p>
                      <span className="font-bold text-ink-900">הסיבה: </span>
                      {it.cause}
                    </p>
                  )}
                  <p>
                    <span className="font-bold text-ink-900">הפתרון: </span>
                    {it.fix}
                  </p>
                  {it.price && (
                    <p className="mt-1 font-bold text-navy-700">{it.price}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>
      );

    case "included":
      return (
        <section className={box} aria-label={b.title}>
          <Title text={b.title} />
          <div className="grid gap-0 sm:grid-cols-2">
            <div className="p-4">
              <p className="mb-2 text-sm font-bold text-navy-900">{b.includedLabel ?? "כלול במחיר"}</p>
              <ul className="space-y-1.5 text-sm text-ink-700">
                {b.included.map((x) => (
                  <li key={x} className="flex gap-2">
                    <span aria-hidden className="font-bold text-navy-700">✓</span>
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-t border-slate-200 p-4 sm:border-r sm:border-t-0">
              <p className="mb-2 text-sm font-bold text-navy-900">{b.excludedLabel ?? "לא כלול, ומתומחר בנפרד"}</p>
              <ul className="space-y-1.5 text-sm text-ink-700">
                {b.excluded.map((x) => (
                  <li key={x} className="flex gap-2">
                    <span aria-hidden className="font-bold text-ink-500">✕</span>
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      );

    case "dodont":
      return (
        <section className={box} aria-label={b.title}>
          <Title text={b.title} />
          <div className="grid sm:grid-cols-2">
            <div className="p-4">
              <p className="mb-2 text-sm font-bold text-navy-900">כן</p>
              <ul className="list-disc space-y-1.5 pr-5 text-sm text-ink-700">
                {b.do.map((x) => <li key={x}>{x}</li>)}
              </ul>
            </div>
            <div className="border-t border-slate-200 p-4 sm:border-r sm:border-t-0">
              <p className="mb-2 text-sm font-bold text-navy-900">לא</p>
              <ul className="list-disc space-y-1.5 pr-5 text-sm text-ink-700">
                {b.dont.map((x) => <li key={x}>{x}</li>)}
              </ul>
            </div>
          </div>
        </section>
      );

    case "calc":
      return (
        <figure className={box}>
          {b.title && <figcaption className={head}>{b.title}</figcaption>}
          <dl className="divide-y divide-slate-200 text-sm">
            {b.lines.map((l) => (
              <div key={l.label} className="flex items-baseline justify-between gap-4 px-4 py-2.5">
                <dt className="text-ink-700">{l.label}</dt>
                <dd className="whitespace-nowrap font-bold text-ink-900">{l.value}</dd>
              </div>
            ))}
            {b.total && (
              <div className="flex items-baseline justify-between gap-4 bg-navy-50 px-4 py-3">
                <dt className="font-bold text-navy-900">{b.total.label}</dt>
                <dd className="whitespace-nowrap text-base font-black text-navy-900">{b.total.value}</dd>
              </div>
            )}
          </dl>
          {b.note && <p className="p-3 text-xs text-ink-500">{b.note}</p>}
        </figure>
      );

    case "list":
      // רשימה עם כותרת: טעויות נפוצות, שאלות לקבלן, מתי לא כדאי, אחריות ותחזוקה
      return (
        <section className={box} aria-label={b.title}>
          <Title text={b.title} />
          <ul className="divide-y divide-slate-200">
            {b.items.map((it) => (
              <li key={it.label} className="p-4 text-sm">
                <p className="font-bold text-navy-900">{it.label}</p>
                {it.text && <p className="mt-1 text-ink-700">{it.text}</p>}
              </li>
            ))}
          </ul>
        </section>
      );

    case "infographic":
      // view = סוג התצוגה של האינפוגרפיקה (steps, bars, factors, stats, timeline, checklist)
      return <Infographic data={{ title: b.title, note: b.note, items: b.items, type: b.view }} />;
  }
}
