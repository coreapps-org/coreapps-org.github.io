// Dominio propio: define la dirección canónica, el sitemap, robots.txt y si el sitio se indexa.
const DOMAIN_READY = false;
export const SITE = DOMAIN_READY ? 'https://coreapps.org' : 'https://coreapps-org.github.io';
export const indexable = DOMAIN_READY;

export const SLOGAN = 'Software libre para los negocios mexicanos';

// Script que da Plausible al agregar el sitio (…/js/pa-XXXX.js). Vacío: no se mide nada.
export const PLAUSIBLE_SRC = '';

export const GITHUB = 'https://github.com/coreapps-org';
/** Repositorio de este sitio: es público y ya recibe reportes. */
export const SITE_REPO = `${GITHUB}/coreapps-org.github.io`;

/** Canales de la comunidad que ya están abiertos. */
export const channels: { name: string; use: string; url: string }[] = [];

/** Correos de contacto. Vacío, se usa el formulario. */
const MAIL = { hola: '', comunidad: '', seguridad: '' };

const utm = (content: string) => `utm_source=coreapps.org&utm_medium=referral&utm_campaign=coreapps&utm_content=${content}`;
export const contact = (from: string, box: keyof typeof MAIL = 'hola') =>
  MAIL[box] ? `mailto:${MAIL[box]}` : `https://nxscore.mx/contactus?${utm(from)}`;
/** El contacto pasa por el formulario del patrocinador: hay que decirlo donde se use. */
export const contactByForm = !MAIL.hola;
export const nexus = (from: string) => `https://nxscore.mx/?${utm(from)}`;
