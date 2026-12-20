// Verify every built page exists in both ja (root) and en (/en/).
// Run after `npm run build`. Exits 1 if any page is missing a counterpart.
import { readdirSync, existsSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const dist = process.argv[2] ?? 'dist';
if (!existsSync(dist)) {
  console.error(`"${dist}" not found. Run \`npm run build\` first.`);
  process.exit(2);
}

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)],
  );

// Site paths of every HTML page, e.g. "/articles/foo/".
const pages = walk(dist)
  .map((f) => relative(dist, f).split(sep).join('/'))
  .filter((f) => f.endsWith('index.html'))
  .map((f) => '/' + f.replace(/index\.html$/, ''));

const isEn = (p) => p === '/en/' || p.startsWith('/en/');
const ja = new Set(pages.filter((p) => !isEn(p)));
const en = new Set(pages.filter(isEn).map((p) => p.slice('/en'.length)));

const missingEn = [...ja].filter((p) => !en.has(p)).sort();
const missingJa = [...en].filter((p) => !ja.has(p)).sort();

for (const p of missingEn) console.error(`MISSING en: /en${p}  (ja exists: ${p})`);
for (const p of missingJa) console.error(`MISSING ja: ${p}  (en exists: /en${p})`);

if (missingEn.length || missingJa.length) {
  console.error(`\ni18n check failed: ${missingEn.length + missingJa.length} page(s) missing a translation.`);
  process.exit(1);
}
console.log(`i18n check passed: ${ja.size} pages exist in both ja and en.`);
