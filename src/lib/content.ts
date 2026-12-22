import fs from "fs";
import path from "path";
import matter from "gray-matter";

/** frontmatter אחיד לכל עמוד תוכן (שירות / עמוד מידע / אזור) */
export interface PageFrontmatter {
  title: string; // H1 של העמוד
  metaTitle?: string; // title ל-SEO (ברירת מחדל: title)
  description: string; // meta description
  keyword: string; // הביטוי המרכזי של העמוד
  updated?: string; // YYYY-MM - אם חסר, מוצג חודש הבנייה הנוכחי
  sidebar: string[]; // slugs של שירותים רלוונטיים לסיידבר
  parent?: string; // slug של עמוד קטגוריה-אב (להיררכיית breadcrumbs)
  areas?: string[]; // slugs של אזורי שירות (ריק בשלב זה)
  prices?: {
    title: string;
    note?: string;
    rows: { item: string; price: string; note?: string }[];
  };
  // אינפוגרפיקה ויזואלית (נטענת כמו prices). שש תצוגות - יש לגוון ביניהן בין עמוד לעמוד:
  // steps (שלבי עבודה), bars (השוואת עלות/היקף), factors (גורמי מחיר),
  // stats (נתוני מפתח בולטים), timeline (לוח זמנים לפרויקט), checklist (מה כולל / על מה לשים לב)
  infographic?: {
    title?: string;
    type?: "steps" | "bars" | "factors" | "stats" | "timeline" | "checklist";
    note?: string;
    items: { label: string; value?: string; note?: string; pct?: number }[];
  };
  faq?: { q: string; a: string }[];
  // תשובה ישירה של 40-60 מילים עם מחיר או עובדה מרכזית, מוצגת מתחת ל-H1.
  // אם חסרה, מוצגת הפסקה הראשונה של גוף העמוד (והיא לא חוזרת בגוף).
  answer?: string;
  // ספריית בלוקים (ראו src/components/Block.tsx). המיקום נקבע ב-MDX: <Block id="..." />
  blocks?: Record<string, BlockData>;
}

type InfographicData = NonNullable<PageFrontmatter["infographic"]>;

export type BlockData =
  | { type: "compare"; title?: string; columns: string[]; rows: string[][]; note?: string }
  | {
      type: "diagnosis";
      title?: string;
      items: { symptom: string; cause?: string; fix: string; price?: string }[];
    }
  | {
      type: "included";
      title?: string;
      includedLabel?: string;
      excludedLabel?: string;
      included: string[];
      excluded: string[];
    }
  | { type: "dodont"; title?: string; do: string[]; dont: string[] }
  | {
      type: "calc";
      title?: string;
      lines: { label: string; value: string }[];
      total?: { label: string; value: string };
      note?: string;
    }
  | { type: "list"; title?: string; items: { label: string; text?: string }[] }
  | ({ type: "infographic" } & Omit<InfographicData, "type"> & { view?: InfographicData["type"] });

export interface ContentPage {
  slug: string;
  kind: "services" | "pages" | "areas";
  frontmatter: PageFrontmatter;
  body: string;
}

const CONTENT_ROOT = path.join(process.cwd(), "content");
const KINDS: ContentPage["kind"][] = ["services", "pages", "areas"];

function readDir(kind: ContentPage["kind"]): ContentPage[] {
  const dir = path.join(CONTENT_ROOT, kind);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(dir, file), "utf-8");
      const { data, content } = matter(raw);
      return {
        slug: file.replace(/\.mdx$/, ""),
        kind,
        frontmatter: data as PageFrontmatter,
        body: content,
      };
    });
}

/** מטמון ברמת המודול - קובצי התוכן נקראים מהדיסק פעם אחת לכל תהליך בילד */
let pagesCache: ContentPage[] | undefined;
let pagesBySlug: Map<string, ContentPage> | undefined;

export function getAllPages(): ContentPage[] {
  if (!pagesCache) {
    pagesCache = KINDS.flatMap(readDir);
  }
  return pagesCache;
}

export function getPageBySlug(slug: string): ContentPage | undefined {
  if (!pagesBySlug) {
    pagesBySlug = new Map(getAllPages().map((p) => [p.slug, p]));
  }
  return pagesBySlug.get(slug);
}

export function getPageTitle(slug: string): string {
  return getPageBySlug(slug)?.frontmatter.title ?? slug.replace(/-/g, " ");
}

/** הביטוי המרכזי של העמוד - לתוויות קצרות בפוטר ובתפריטים */
export function getPageKeyword(slug: string): string {
  const fm = getPageBySlug(slug)?.frontmatter;
  return fm?.keyword ?? fm?.title ?? slug.replace(/-/g, " ");
}

/** מזהה anchor יציב מטקסט כותרת (עברית נשמרת; פיסוק מוסר) */
export function headingId(text: string): string {
  return text
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .trim()
    .replace(/\s+/g, "-");
}

export interface Heading {
  text: string;
  id: string;
}

/** מחלץ את כותרות ה-H2 מגוף ה-MDX, לפי סדר הופעתן, עם מזהים ייחודיים */
export function extractHeadings(body: string): Heading[] {
  const seen = new Map<string, number>();
  const out: Heading[] = [];
  for (const line of body.split(/\r?\n/)) {
    const m = /^##\s+(.+?)\s*$/.exec(line); // רק H2 (## ) - ### לא תואם
    if (!m) continue;
    const text = m[1].trim();
    const base = headingId(text);
    const n = seen.get(base) ?? 0;
    seen.set(base, n + 1);
    out.push({ text, id: n > 0 ? `${base}-${n + 1}` : base });
  }
  return out;
}

/** "יולי 2026" - מתוך frontmatter.updated או חודש הבנייה הנוכחי */
export function formatUpdated(updated?: string): string {
  const months = [
    "ינואר", "פברואר", "מרץ", "אפריל", "מאי", "יוני",
    "יולי", "אוגוסט", "ספטמבר", "אוקטובר", "נובמבר", "דצמבר",
  ];
  let d = new Date();
  if (updated) {
    const [y, m] = updated.split("-").map(Number);
    if (y && m) d = new Date(y, m - 1, 1);
  }
  return `${months[d.getMonth()]} ${d.getFullYear()}`;
}
