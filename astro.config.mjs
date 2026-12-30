// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // [TODO: confirm production domain before launch — used for canonical URLs + sitemap]
  site: 'https://alicezhangtherapy.com',

  i18n: {
    locales: ['en', 'zh'],
    defaultLocale: 'en',
    routing: {
      // Both languages get an explicit prefix (/en/, /zh/) so each is
      // separately indexable. "/" redirects to "/en/" below.
      prefixDefaultLocale: true,
    },
  },

  redirects: {
    '/': '/en/',
  },

  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en-US', zh: 'zh-Hans' },
      },
    }),
  ],
});
