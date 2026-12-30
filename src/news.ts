import { getCollection } from 'astro:content';
export const news = async () => (await getCollection('novedades')).sort((a, b) => +b.data.date - +a.data.date);
export const day = (d: Date) => d.toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const iso = (d: Date) => d.toISOString().slice(0, 10);
