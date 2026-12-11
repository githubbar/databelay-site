// @ts-check
import { defineConfig } from 'astro/config';

// SITE_URL and BASE_PATH are set by the deploy workflow from the GitHub Pages
// settings: the github.io preview needs base "/databelay-site"; once the
// custom domain is set in the repo settings, base becomes "/" automatically.
export default defineConfig({
  site: process.env.SITE_URL || 'https://www.databelay.com',
  base: process.env.BASE_PATH || '/',
});
