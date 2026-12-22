// מחשב לכל עמוד תוכן את תאריך השינוי האחרון שלו ב-git וכותב ל-src/config/lastmod.json.
// sitemap.ts קורא את הקובץ, כך ש-lastmod משתנה רק לעמוד שהקובץ שלו באמת השתנה.
// Vercel מושך היסטוריה רדודה, ולכן הקובץ מחושב מקומית ונשמר ב-git: מריצים `npm run lastmod` לפני commit של תוכן.
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const out = {};
for (const kind of ["services", "pages", "areas"]) {
  const dir = path.join("content", kind);
  if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".mdx"))) {
    const file = path.join(dir, f).replace(/\\/g, "/");
    const iso = execSync(`git log -1 --format=%cI -- "${file}"`, { encoding: "utf8" }).trim();
    // קובץ שעוד לא נשמר ב-git: התאריך של היום
    out[f.replace(/\.mdx$/, "")] = (iso || new Date().toISOString()).slice(0, 10);
  }
}
const sorted = Object.fromEntries(Object.entries(out).sort(([a], [b]) => a.localeCompare(b)));
fs.writeFileSync("src/config/lastmod.json", JSON.stringify(sorted, null, 2) + "\n");
console.log(`lastmod: ${Object.keys(sorted).length} עמודים`);
