import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE } from './src/config.ts';

export default defineConfig({ site: SITE, trailingSlash: 'always', redirects: { '/hoja-de-ruta/': '/roadmap/' }, integrations: [sitemap()] });
