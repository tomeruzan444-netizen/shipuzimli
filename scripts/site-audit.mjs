// Weekly site-wide quality audit (CLAUDE.md content checklist).
// Checks across all content/services pages:
//   1. prices  - the same price item (same label) quoted with different prices on different pages
//   2. h2      - the same H2 heading used on more than one page
//   3. dupes   - the same sentence (45+ characters) in the body of more than one page
//   4. orphans - pages with fewer than 2 contextual links from the body of other pages
// Usage:
//   node scripts/site-audit.mjs            -> full report
//   node scripts/site-audit.mjs --summary  -> counts only
// Report only: never fails the build. The routine fixes findings in priority order.
import fs from "node:fs";
import path from "node:path";

const DIR = "content/services";
const MIN_SENT = 45;
const MIN_INBOUND = 2;
const summary = process.argv.includes("--summary");

const pages = fs.readdirSync(DIR).filter((f) => f.endsWith(".mdx")).map((f) => {
  const src = fs.readFileSync(path.join(DIR, f), "utf8").replace(/\r\n/g, "\n");
  const m = src.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  return { slug: f.slice(0, -4), fm: m ? m[1] : "", body: m ? m[2] : src };
});
const slugs = new Set(pages.map((p) => p.slug));

// 1. Price consistency: item label -> set of prices.
const norm = (s) => s.replace(/[״"']/g, "").replace(/\s+/g, " ").trim();
const priceMap = new Map();
for (const p of pages) {
  const re = /-\s*item:\s*"([^"]+)"\s*\n\s*price:\s*"([^"]+)"/g;
  for (const m of p.fm.matchAll(re)) {
    const k = norm(m[1]);
    if (!priceMap.has(k)) priceMap.set(k, []);
    priceMap.get(k).push({ slug: p.slug, price: m[2].trim() });
  }
}
// City pages price each city on purpose (local differentiation), so only general pages are compared.
// Prices are compared by their numbers only, so "800-1,500 ₪" equals "800-1,500 ₪ למ״ר".
const CITY = /^(apartment-painting|renovation-contractor|door-repair|kitchen-renovation|bathroom-renovation|apartment-renovation)-[a-z-]+$/;
const nums = (s) => (s.match(/\d[\d,]*/g) || []).join("-");
const priceIssues = [...priceMap]
  .map(([k, v]) => [k, v.filter((x) => !CITY.test(x.slug))])
  .filter(([, v]) => new Set(v.map((x) => nums(x.price))).size > 1);

// 2. Duplicate H2 headings.
const h2Map = new Map();
for (const p of pages) for (const l of p.body.split("\n")) if (l.startsWith("## ")) {
  const k = l.trim();
  if (!h2Map.has(k)) h2Map.set(k, new Set());
  h2Map.get(k).add(p.slug);
}
const h2Issues = [...h2Map].filter(([, v]) => v.size > 1);

// 3. Duplicate body sentences.
const clean = (t) => t.replace(/<[^>]*>/g, " ").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[*#>]/g, " ");
const sentMap = new Map();
for (const p of pages) {
  const seen = new Set();
  for (const s of clean(p.body).split(/[.!?\n]+/).map((x) => x.replace(/\s+/g, " ").trim())) {
    if (s.length < MIN_SENT || seen.has(s)) continue;
    seen.add(s);
    if (!sentMap.has(s)) sentMap.set(s, []);
    sentMap.get(s).push(p.slug);
  }
}
const dupeIssues = [...sentMap].filter(([, v]) => v.length > 1);

// 4. Orphans: inbound links from other pages' body text.
const inbound = new Map([...slugs].map((s) => [s, new Set()]));
for (const p of pages) for (const m of p.body.matchAll(/\]\(\/([a-z0-9-]+)\/?\)/g)) {
  if (m[1] !== p.slug && inbound.has(m[1])) inbound.get(m[1]).add(p.slug);
}
const orphanIssues = [...inbound].filter(([, v]) => v.size < MIN_INBOUND).sort((a, b) => a[1].size - b[1].size);

console.log(`site-audit: ${pages.length} עמודים`);
console.log(`  מחירים סותרים: ${priceIssues.length} | כותרות H2 כפולות: ${h2Issues.length} | משפטים כפולים: ${dupeIssues.length} | עמודים עם פחות מ-${MIN_INBOUND} קישורים נכנסים: ${orphanIssues.length}`);
if (summary) process.exit(0);

console.log("\n== מחירים סותרים (אותו פריט, מחיר שונה)");
for (const [k, v] of priceIssues) console.log(`- ${k}\n    ${v.map((x) => `${x.slug}: ${x.price}`).join(" | ")}`);
console.log("\n== כותרות H2 כפולות");
for (const [k, v] of h2Issues) console.log(`- ${k}\n    ${[...v].join(", ")}`);
console.log(`\n== משפטים כפולים (${MIN_SENT}+ תווים)`);
for (const [k, v] of dupeIssues) console.log(`- ${k.slice(0, 100)}\n    ${v.join(", ")}`);
console.log(`\n== עמודים עם פחות מ-${MIN_INBOUND} קישורים נכנסים מגוף הטקסט`);
for (const [k, v] of orphanIssues) console.log(`- ${k}: ${v.size}${v.size ? ` (${[...v].join(", ")})` : ""}`);
