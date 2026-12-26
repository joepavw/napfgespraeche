// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import preact from '@astrojs/preact';

export default defineConfig({
  site: 'https://napfgespraeche.de',
  integrations: [preact(), sitemap({ filter: (page) => !/\/(community|impressum|datenschutz|app)\/?$/.test(page) })],
  output: 'static',
  build: { inlineStylesheets: 'always' },
  redirects: { '/blog': '/folgen/' },
});
