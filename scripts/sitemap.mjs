// Läuft nach `astro build`: schreibt dist/sitemap.xml und dist/robots.txt.
// Jede Seite in dist/ mit index.html kommt hinein, außer Seiten mit <meta name="robots" content="noindex"> (CMS, Vorschau).
// Deutsche und englische Fassung stehen jeweils als eigene Adresse drin und sind über hreflang miteinander verknüpft –
// die Sprachpaare kommen aus den <link rel="alternate" hreflang> im Kopf jeder Seite (FramePage.astro).
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = 'dist';
// Gleiche Adresse wie astro.config.mjs: SITE_URL, sonst der Standardwert dort
const SITE = (process.env.SITE_URL || (readFileSync('astro.config.mjs', 'utf-8').match(/site:[^']*'([^']+)'/) || [])[1])?.replace(/\/$/, '');
if (!SITE) { console.error('sitemap: site in astro.config.mjs fehlt'); process.exit(1); }

const walk = (d) => readdirSync(d).flatMap((n) => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : [p]; });
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const pages = [];
for (const f of walk(ROOT).filter((f) => f.endsWith('index.html'))) {
  const html = readFileSync(f, 'utf-8');
  if (/<meta[^>]+name=["']?robots["']?[^>]+noindex/i.test(html)) continue;
  const path = '/' + relative(ROOT, f).split('\\').join('/').replace(/index\.html$/, '');
  const canon = (html.match(/<link[^>]+rel=["']?canonical["']?[^>]*href=["']?([^"'\s>]+)/i) || [])[1];
  const alt = {};
  for (const m of html.matchAll(/<link[^>]+rel=["']?alternate["']?[^>]*>/gi)) {
    const lang = (m[0].match(/hreflang=["']?([\w-]+)/i) || [])[1], href = (m[0].match(/href=["']?([^"'\s>]+)/i) || [])[1];
    if (lang && href) alt[lang] = href.startsWith('http') ? href : SITE + href;
  }
  pages.push({ loc: canon ? (canon.startsWith('http') ? canon : SITE + canon) : SITE + path, alt });
}
pages.sort((a, b) => a.loc.localeCompare(b.loc));

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pages.map((p) => `  <url>
    <loc>${esc(p.loc)}</loc>
${Object.entries(p.alt).map(([l, h]) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${esc(h)}"/>`).join('\n')}
  </url>`).join('\n')}
</urlset>
`;
writeFileSync(join(ROOT, 'sitemap.xml'), xml);
writeFileSync(join(ROOT, 'robots.txt'), `User-agent: *\nDisallow: /admin/\nDisallow: /vorschau/\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`Sitemap: ${pages.length} Seiten`);
