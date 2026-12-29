// Dirección pública. Al conectar el dominio: cambiarla aquí, poner `indexable` en true
// y agregar public/CNAME con «coreapps.org».
export const SITE = 'https://coreapps-org.github.io';
export const indexable = false;

// Script que da Plausible al agregar el sitio (…/js/pa-XXXX.js). Vacío: no se mide nada.
export const PLAUSIBLE_SRC = '';

export const GITHUB = 'https://github.com/coreapps-org';
const utm = (content: string) => `utm_source=coreapps.org&utm_medium=referral&utm_campaign=coreapps&utm_content=${content}`;
export const contact = (from: string) => `https://nxscore.mx/contactus?${utm(from)}`;
export const nexus = (from: string) => `https://nxscore.mx/?${utm(from)}`;
