// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Drives canonical URLs, hreflang and the sitemap. Do not change without
  // the owner's approval (AGENTS.md section 4).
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
      // The privacy stub is noindex, so listing it here would send Google
      // two contradictory signals about the same URL.
      filter: (page) => !/\/(en|zh)\/privacy\/?$/.test(page),
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en-US', zh: 'zh-Hans' },
      },
    }),
  ],
});
