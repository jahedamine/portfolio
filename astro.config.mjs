import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { site } from './site.config.mjs';

export default defineConfig({
  site: site.url,
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      // la racine "/" n'est qu'une redirection vers /fr/ ou /en/ : on ne l'indexe pas
      filter: (page) => page.replace(/\/$/, '') !== site.url.replace(/\/$/, ''),
      i18n: {
        defaultLocale: 'fr',
        locales: { fr: 'fr-FR', en: 'en-US' },
      },
    }),
  ],
});
