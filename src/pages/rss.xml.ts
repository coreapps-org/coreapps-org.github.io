import { news } from '../news';
import { SITE } from '../config';
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

// Mediodía UTC: a medianoche, en México se vería la fecha del día anterior.
const noon = (d: Date) => new Date(+d + 12 * 3600e3).toUTCString();

export const GET = async () => {
  const items = (await news()).map(({ id, data: d }) => {
    const url = `${SITE}/novedades/${id}/`;
    return `<item><title>${esc(d.title)}</title><link>${url}</link><guid>${url}</guid><pubDate>${noon(d.date)}</pubDate><dc:creator>${esc(d.author)}</dc:creator>${[d.kind, ...d.tags].map((t) => `<category>${esc(t)}</category>`).join('')}<description>${esc(d.summary)}</description></item>`;
  });
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/"><channel><title>Novedades de CoreApps</title><link>${SITE}/novedades/</link><description>Avances, versiones, convocatorias y contribuciones de CoreApps.</description><language>es-MX</language><atom:link href="${SITE}/rss.xml" rel="self" type="application/rss+xml"/>
${items.join('\n')}
</channel></rss>
`, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
