// Revisa dist/: enlaces internos, anclas, imágenes, títulos y descripciones. Sin dependencias.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = 'dist';
const pages = readdirSync(root, { recursive: true }).filter((f) => f.endsWith('.html')).map((f) => f.replaceAll('\\', '/'));
const html = new Map(pages.map((f) => [`/${f.replace(/index\.html$/, '')}`, readFileSync(join(root, f), 'utf8')]));
const errors = [], titles = new Map(), descriptions = new Map();

for (const [url, text] of html) {
  const fail = (m) => errors.push(`${url}: ${m}`);
  const targets = [...text.matchAll(/\s(?:href|src)="([^"]*)"/g)].map((m) => m[1]);
  for (const m of text.matchAll(/\ssrcset="([^"]*)"/g)) targets.push(...m[1].split(',').map((s) => s.trim().split(' ')[0]));
  for (const t of targets) {
    if (!t) { fail('enlace vacío'); continue; }
    if (/^(https?:|mailto:|data:)/.test(t)) continue;
    const [path, hash] = t.split('#');
    const page = path || url;
    if (html.has(page)) { if (hash && !html.get(page).includes(`id="${hash}"`)) fail(`no existe el ancla ${t}`); }
    else if (page.endsWith('/') || !existsSync(join(root, page))) fail(`no existe ${t}`);
  }
  if ((text.match(/<h1[\s>]/g) ?? []).length !== 1) fail('debe tener un solo h1');
  let last = 0;
  for (const [, l] of text.matchAll(/<h([1-6])[\s>]/g)) { if (+l > last + 1) fail(`salta de h${last} a h${l}`); last = +l; }
  for (const [seen, re, what] of [[titles, /<title>(.*?)<\/title>/, 'título'], [descriptions, /<meta name="description" content="(.*?)"/, 'descripción']]) {
    const v = text.match(re)?.[1];
    if (!v) fail(`sin ${what}`); else if (seen.has(v)) fail(`${what} repetido con ${seen.get(v)}`); else seen.set(v, url);
  }
}
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`${html.size} páginas revisadas, sin problemas`);
