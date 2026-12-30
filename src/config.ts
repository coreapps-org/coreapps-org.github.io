// Interruptor del dominio. Pasarlo a true sólo cuando coreapps.org ya responda en GitHub Pages:
// cambia la dirección canónica, el sitemap, robots.txt y quita el noindex. Pasos en el README.
const DOMAIN_READY = false;
export const SITE = DOMAIN_READY ? 'https://coreapps.org' : 'https://coreapps-org.github.io';
export const indexable = DOMAIN_READY;

// Script que da Plausible al agregar el sitio (…/js/pa-XXXX.js). Vacío: no se mide nada.
export const PLAUSIBLE_SRC = '';

export const GITHUB = 'https://github.com/coreapps-org';
/** Repositorio de este sitio: es público y ya recibe reportes. */
export const SITE_REPO = `${GITHUB}/coreapps-org.github.io`;
/** Conversaciones de la organización. Vacío mientras GitHub Discussions no esté activado: el sitio lo dice y no enlaza. */
export const DISCUSSIONS = '';

const utm = (content: string) => `utm_source=coreapps.org&utm_medium=referral&utm_campaign=coreapps&utm_content=${content}`;
export const contact = (from: string) => `https://nxscore.mx/contactus?${utm(from)}`;
export const nexus = (from: string) => `https://nxscore.mx/?${utm(from)}`;
