// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://napfgespraeche.de',
  integrations: [sitemap({ filter: (page) => !/\/(community|impressum|datenschutz)\/?$/.test(page) })],
  output: 'static',
});
