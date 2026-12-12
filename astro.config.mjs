import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static site for cPanel. No "base" because the site lives at the root of the subdomain.
export default defineConfig({
  site: 'https://staging.arasha-bd.com',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap()],
});
