// Läuft nach `astro build`: passt dist/admin/config.yml an die Adresse an, auf der die Seite läuft.
// Ohne SITE_URL (GitHub Pages) passiert nichts: Login im CMS dann mit GitHub-Token.
// Mit SITE_URL (Hetzner): site_url und display_url zeigen auf die Domain, und der Login läuft über
// den eigenen Authenticator unter /auth/ (public/auth/, siehe dort). Die Quelle public/admin/config.yml bleibt unverändert.
import { readFileSync, writeFileSync } from 'node:fs';

const SITE = process.env.SITE_URL?.replace(/\/$/, '');
if (!SITE) process.exit(0);

const FILE = 'dist/admin/config.yml';
let yml = readFileSync(FILE, 'utf-8');
const set = (re, line, what) => {
  if (!re.test(yml)) { console.error(`cms-config: ${what} nicht gefunden in ${FILE}`); process.exit(1); }
  yml = yml.replace(re, line);
};
set(/^site_url:.*$/m, `site_url: ${SITE}`, 'site_url');
set(/^display_url:.*$/m, `display_url: ${SITE}`, 'display_url');
// base_url + auth_endpoint direkt unter „backend:“ einfügen → Login-Fenster öffnet SITE/auth/
set(/^backend:\n/m, `backend:\n  base_url: ${SITE}\n  auth_endpoint: auth/\n`, 'backend');
writeFileSync(FILE, yml);
console.log(`CMS: ${SITE}, Login über ${SITE}/auth/`);
