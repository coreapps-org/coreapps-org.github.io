// Revisa dist/: enlaces internos, anclas, imágenes, títulos y descripciones. Sin dependencias.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = 'dist';
const pages = readdirSync(root, { recursive: true }).filter((f) => f.endsWith('.html')).map((f) => f.replaceAll('\\', '/'));
const html = new Map(pages.map((f) => [`/${f.replace(/index\.html$/, '')}`, readFileSync(join(root, f), 'utf8')]));
// Las redirecciones (direcciones anteriores) no son páginas: sólo cuentan como destino válido.
const redirects = new Set([...html].filter(([, t]) => t.includes('http-equiv="refresh"')).map(([u]) => u));
const site = html.get('/').match(/rel="canonical" href="(https:\/\/[^/]+)/)[1];
const errors = [], titles = new Map(), descriptions = new Map();

for (const [url, text] of html) {
  if (redirects.has(url)) continue;
  const fail = (m) => errors.push(`${url}: ${m}`);
  const targets = [...text.matchAll(/\s(?:href|src)="([^"]*)"/g)].map((m) => m[1]);
  for (const m of text.matchAll(/\ssrcset="([^"]*)"/g)) targets.push(...m[1].split(',').map((s) => s.trim().split(' ')[0]));
  targets.push(...[...text.matchAll(/<meta property="og:(?:url|image)" content="([^"]*)"/g)].map((m) => m[1]));
  for (const raw of targets) {
    const t = raw.startsWith(`${site}/`) ? raw.slice(site.length) : raw;
    if (!t) { fail('enlace vacío'); continue; }
    if (/^(https?:|mailto:|data:)/.test(t)) continue;
    const [path, hash] = t.split('#');
    const page = path || url;
    if (url === '/404.html' && page === '/404/') continue;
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
const rss = readFileSync(join(root, 'rss.xml'), 'utf8');
for (const [, l] of rss.matchAll(/<link>(.*?)<\/link>/g)) if (!html.has(l.replace(site, ''))) errors.push(`rss.xml: no existe ${l}`);
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`${html.size - redirects.size} páginas revisadas, sin problemas`);
