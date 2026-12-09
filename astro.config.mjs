import { defineConfig } from 'astro/config';

// Adresse der Website. Ohne SITE_URL (lokal, GitHub Pages) gilt ostgrat.github.io;
// der Deploy auf Hetzner setzt SITE_URL aus der Repo-Variable HETZNER_URL (siehe .github/workflows/deploy.yml).
export default defineConfig({
  site: process.env.SITE_URL || 'https://ostgrat.github.io',
  trailingSlash: 'always',
});
