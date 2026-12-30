import { SITE, indexable } from '../config';
// Con noindex se permite el rastreo a propósito: si se bloquea, los buscadores no alcanzan a leer la etiqueta.
export const GET = () => new Response(`User-agent: *\nAllow: /\n${indexable ? `\nSitemap: ${SITE}/sitemap-index.xml\n` : ''}`);
