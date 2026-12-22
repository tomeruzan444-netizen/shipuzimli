// בדיקת ייחודיות בין עמודי התוכן. רץ על התוכן המרכזי בלבד: גוף ה-MDX, ה-answer, הבלוקים וה-FAQ.
// לא כולל הדר, פוטר, סיידבר, ביקורות, טופס ותיבת מחבר, כי הם לא חלק מקבצי התוכן.
// שימוש: node scripts/check-uniqueness.mjs [--json] [--limit=30]
// מדווח:
//   1. דמיון בין זוגות לפי shingles של 5 מילים (Jaccard). יעד: 15% ומטה.
//   2. משפטים שחוזרים ביותר משני עמודים.
//   3. רצפי בלוקים זהים (סדר ה-<Block id> וה-<PriceTable/>) בין עמודים.
//   4. כותרות H2 ושאלות FAQ שחוזרות.
//   5. title, description או H1 כפולים.
// הסקריפט מדווח בלבד, לא משנה קבצים. אסור "לעבור" את היעד בהחלפת מילים נרדפות.
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const ROOT = process.cwd();
const DIRS = ["content/services", "content/pages"];
const args = process.argv.slice(2);
const asJson = args.includes("--json");
const limit = Number((args.find((a) => a.startsWith("--limit=")) || "--limit=30").split("=")[1]);
const TARGET = 0.15;

const pages = [];
for (const d of DIRS) {
  const dir = path.join(ROOT, d);
  if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir)) {
    if (!f.endsWith(".mdx")) continue;
    const { data, content } = matter(fs.readFileSync(path.join(dir, f), "utf8"));
    pages.push({ slug: f.replace(/\.mdx$/, ""), fm: data, body: content.replace(/\r\n/g, "\n") });
  }
}

const blockText = (b) => {
  if (!b) return "";
  const parts = [b.title, b.note];
  for (const r of b.rows || []) parts.push(...r);
  for (const it of b.items || []) parts.push(it.label, it.text, it.note, it.symptom, it.cause, it.fix);
  for (const l of b.lines || []) parts.push(l.label);
  parts.push(...(b.included || []), ...(b.excluded || []), ...(b.do || []), ...(b.dont || []));
  return parts.filter(Boolean).join(". ");
};

function mainText(p) {
  let t = p.body
    .replace(/<ProjectImage[\s\S]*?\/>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[#*_>`|]/g, " ");
  if (p.fm.answer) t = p.fm.answer + "\n" + t;
  for (const b of Object.values(p.fm.blocks || {})) t += "\n" + blockText(b);
  for (const q of p.fm.faq || []) t += "\n" + q.q + ". " + q.a;
  return t;
}

const norm = (s) =>
  s
    .replace(/[0-9][0-9,.\-–]*/g, "#")
    .replace(/[^\u0590-\u05FFa-zA-Z#\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

for (const p of pages) {
  p.text = mainText(p);
  const w = norm(p.text).split(" ").filter(Boolean);
  p.words = w.length;
  p.sh = new Set();
  for (let i = 0; i + 5 <= w.length; i++) p.sh.add(w.slice(i, i + 5).join(" "));
  p.seq = [...p.body.matchAll(/<(Block id="([^"]+)"|PriceTable|Infographic|Callout|ProjectImage)/g)]
    .map((m) => (m[2] ? "B:" + (p.fm.blocks?.[m[2]]?.type || m[2]) : m[1]))
    .join(" > ");
  p.h2 = [...p.body.matchAll(/^##\s+(.+)$/gm)].map((m) => m[1].trim());
}

// 1. דמיון זוגות
const pairs = [];
for (let i = 0; i < pages.length; i++)
  for (let j = i + 1; j < pages.length; j++) {
    const a = pages[i], b = pages[j];
    if (!a.sh.size || !b.sh.size) continue;
    let inter = 0;
    const [s, l] = a.sh.size < b.sh.size ? [a.sh, b.sh] : [b.sh, a.sh];
    for (const x of s) if (l.has(x)) inter++;
    const sim = inter / (a.sh.size + b.sh.size - inter);
    if (sim > 0.05) pairs.push({ a: a.slug, b: b.slug, sim: +(sim * 100).toFixed(1) });
  }
pairs.sort((x, y) => y.sim - x.sim);

// 2. משפטים חוזרים
const sentMap = new Map();
for (const p of pages) {
  const seen = new Set();
  for (const raw of p.text.split(/(?<=[.!?:])\s+|\n+/)) {
    const s = norm(raw);
    if (s.split(" ").length < 7 || seen.has(s)) continue;
    seen.add(s);
    if (!sentMap.has(s)) sentMap.set(s, []);
    sentMap.get(s).push(p.slug);
  }
}
const repeatedSentences = [...sentMap].filter(([, v]) => v.length > 2).map(([s, v]) => ({ sentence: s, pages: v }));

// 3. רצפי בלוקים זהים (רק כשיש לפחות 3 רכיבים)
const seqMap = new Map();
for (const p of pages) {
  if (p.seq.split(" > ").length < 3) continue;
  if (!seqMap.has(p.seq)) seqMap.set(p.seq, []);
  seqMap.get(p.seq).push(p.slug);
}
const sameSequences = [...seqMap].filter(([, v]) => v.length > 1).map(([seq, v]) => ({ seq, pages: v }));

// 4. H2 ו-FAQ חוזרים
const dupBy = (fn) => {
  const m = new Map();
  for (const p of pages) for (const k of new Set(fn(p))) {
    const key = k.replace(/\s+/g, " ").trim();
    if (!m.has(key)) m.set(key, []);
    m.get(key).push(p.slug);
  }
  return [...m].filter(([, v]) => v.length > 1).map(([k, v]) => ({ text: k, pages: v }));
};
const repeatedH2 = dupBy((p) => p.h2);
const repeatedFaq = dupBy((p) => (p.fm.faq || []).map((q) => q.q));

// 5. title / description / H1 כפולים (H1 = title)
const dupTitle = dupBy((p) => [p.fm.metaTitle || p.fm.title].filter(Boolean));
const dupH1 = dupBy((p) => [p.fm.title].filter(Boolean));
const dupDesc = dupBy((p) => [p.fm.description].filter(Boolean));

const over = pairs.filter((x) => x.sim > TARGET * 100);
const report = {
  pages: pages.length,
  target: TARGET * 100 + "%",
  pairsOverTarget: over,
  topPairs: pairs.slice(0, limit),
  repeatedSentences,
  sameSequences,
  repeatedH2,
  repeatedFaq,
  duplicateTitle: dupTitle,
  duplicateH1: dupH1,
  duplicateDescription: dupDesc,
};

if (asJson) {
  console.log(JSON.stringify(report, null, 2));
} else {
  console.log(`עמודים: ${pages.length} | יעד דמיון זוגי: עד ${TARGET * 100}%`);
  console.log(`\n[1] זוגות מעל היעד: ${over.length}`);
  for (const x of pairs.slice(0, limit)) console.log(`  ${x.sim}%  ${x.a} <> ${x.b}${x.sim > TARGET * 100 ? "  << מעל היעד" : ""}`);
  console.log(`\n[2] משפטים שחוזרים ביותר משני עמודים: ${repeatedSentences.length}`);
  for (const r of repeatedSentences.slice(0, limit)) console.log(`  (${r.pages.length}) ${r.sentence.slice(0, 90)}…  [${r.pages.slice(0, 5).join(", ")}${r.pages.length > 5 ? ", …" : ""}]`);
  console.log(`\n[3] רצפי רכיבים זהים: ${sameSequences.length}`);
  for (const r of sameSequences.slice(0, limit)) console.log(`  (${r.pages.length}) ${r.seq}  [${r.pages.slice(0, 6).join(", ")}${r.pages.length > 6 ? ", …" : ""}]`);
  console.log(`\n[4א] H2 שחוזרות: ${repeatedH2.length}`);
  for (const r of repeatedH2.slice(0, limit)) console.log(`  (${r.pages.length}) ${r.text}  [${r.pages.slice(0, 5).join(", ")}]`);
  console.log(`\n[4ב] שאלות FAQ שחוזרות: ${repeatedFaq.length}`);
  for (const r of repeatedFaq.slice(0, limit)) console.log(`  (${r.pages.length}) ${r.text}  [${r.pages.slice(0, 5).join(", ")}]`);
  console.log(`\n[5] כפילויות: title ${dupTitle.length}, H1 ${dupH1.length}, description ${dupDesc.length}`);
  for (const r of [...dupTitle, ...dupH1, ...dupDesc]) console.log(`  ${r.text.slice(0, 80)}  [${r.pages.join(", ")}]`);
}
