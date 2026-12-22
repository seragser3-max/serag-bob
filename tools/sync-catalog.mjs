#!/usr/bin/env node
/**
 * Regenerates catalog.json (and copies any new product photos) for the Serag BoB app
 * from the store page's own source project. The store page stays the single source
 * of truth; this app never gets hand-edited product data.
 *
 * Usage, in the workspace box:
 *   1) tools box:    tools file checkout --file-id file-01MAFB3XHDTKAB4Z5VTSRR2Y2N --path /downloads/serag-bob-src
 *   2) workspace:    node tools/sync-catalog.mjs /downloads/serag-bob-src
 *
 * Needs Node 22.18+ (runs the .tsx source directly with type stripping).
 */
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const srcRoot = process.argv[2] || '/downloads/serag-bob-src';
const appRoot = path.resolve(new URL('..', import.meta.url).pathname);
const appTsx = path.join(srcRoot, 'src', 'App.tsx');

if (!fs.existsSync(appTsx)) {
  console.error('App.tsx not found at ' + appTsx + ' — check out the store File first.');
  process.exit(1);
}

// Store sections in the order the app shows them: [id, label, source arrays]
const SECTIONS = [
  ['appliances', 'أجهزة كهربائية', ['applianceProducts']],
  ['home', 'أدوات منزلية', ['thermosProducts', 'kitchenProducts']],
  ['women', 'ملابس حريمي', ['womenProducts']],
  ['men', 'ملابس رجالي', ['menProducts']],
  ['kids', 'ملابس أطفال', ['kidsProducts']],
  ['furniture', 'أثاث منزلي', ['furnitureProducts']],
];

const raw = fs.readFileSync(appTsx, 'utf8');

// 1. photo imports become plain path constants
let src = '';
for (const m of raw.matchAll(/import\s+(\w+)\s+from\s+'(\.\/photos\/[^']+)';/g)) {
  src += "const " + m[1] + " = '" + m[2] + "';\n";
}

// 2. lift each product array out of the JSX file, wherever it sits
const names = SECTIONS.flatMap(([, , arrays]) => arrays);
for (const name of names) {
  const start = raw.indexOf('const ' + name + ': Product[] = [');
  if (start === -1) throw new Error('array not found: ' + name);
  const bodyStart = raw.indexOf('[', start);
  const end = raw.indexOf('\n];', bodyStart);
  if (end === -1) throw new Error('array not closed: ' + name);
  let body = raw.slice(bodyStart, end + 3);
  // JSX in a meta field becomes a plain string
  body = body.replace(/meta:\s*<>([^<]*(?:<(?:bdi|\/bdi)>[^<]*)*)<\/>/g,
    (_m, inner) => "meta: '" + inner.replace(/<\/?bdi>/g, '') + "'");
  src += 'const ' + name + ' = ' + body + ';\n';
}
src += '\nexport { ' + names.join(', ') + ' };\n';

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sb-sync-'));
const tmp = path.join(tmpDir, 'data.ts');
fs.writeFileSync(tmp, src, 'utf8');

const mod = await import('file://' + tmp);
const catalog = { sections: [] };
let count = 0;
const images = path.join(appRoot, 'images');
fs.mkdirSync(images, { recursive: true });

for (const [id, name, arrays] of SECTIONS) {
  const rows = arrays.flatMap((a) => mod[a]);
  const items = rows.map((p, i) => {
    let img = null;
    if (p.img) {
      const rel = String(p.img).replace(/^\.\//, '');
      const base = path.basename(rel);
      const from = path.join(srcRoot, 'src', rel);
      const to = path.join(images, base);
      if (fs.existsSync(from) && !fs.existsSync(to)) fs.copyFileSync(from, to);
      img = 'images/' + base;
    }
    return {
      id: p.id || id + '-' + (i + 1),
      name: p.name,
      price: p.price || null,
      was: p.was || null,
      meta: typeof p.meta === 'string' ? p.meta : null,
      img,
    };
  });
  count += items.length;
  catalog.sections.push({ id, name, items });
}

catalog.count = count;
catalog.generatedAt = new Date().toISOString();
fs.writeFileSync(path.join(appRoot, 'catalog.json'), JSON.stringify(catalog, null, 1), 'utf8');

// bump the service worker cache so installed apps pick the new catalog up
const swPath = path.join(appRoot, 'sw.js');
const sw = fs.readFileSync(swPath, 'utf8');
const next = sw.replace(/var VERSION = '([^']+)';/, (_m, v) => {
  const n = parseInt(String(v).replace(/\D/g, ''), 10) + 1;
  return "var VERSION = 'sb-v" + n + "';";
});
fs.writeFileSync(swPath, next, 'utf8');

console.log('catalog.json: ' + count + ' products — ' +
  catalog.sections.map((s) => s.name + ': ' + s.items.length).join(' · '));
