// Läuft nach `astro build`: verkleinert Bilder in dist/ an Ort und Stelle (gleicher Name, gleiches Format).
// So bleiben alle Pfade im CMS gültig, und auch später hochgeladene Bilder werden automatisch komprimiert.
// Fotos bekommen zusätzlich eine WebP-Fassung daneben; die Seiten in dist/ verweisen dann darauf
// (außer in <meta>-Tags: Vorschaubilder fürs Teilen bleiben JPG/PNG). Die Originale in public/ bleiben unverändert.
import { readdirSync, statSync, readFileSync, writeFileSync } from 'node:fs';
import { join, extname, basename, relative } from 'node:path';
import sharp from 'sharp';

const ROOT = 'dist';
const MAX_W = 2000;          // breiter wird kein Bild angezeigt (auch nicht auf Retina)
const LOGO_H = 200;          // Logos/Zertifikate erscheinen höchstens ~80 px hoch → 2,5× für scharfe Darstellung
const isLogo = (f) => /(^|[-_])(cert|logo|badge)[-_.]/i.test(basename(f));

const walk = (d) => readdirSync(d).flatMap((n) => {
  const p = join(d, n);
  return statSync(p).isDirectory() ? (n === 'admin' ? [] : walk(p)) : [p];
});

let before = 0, after = 0, n = 0;
const webp = [];   /* [alter Pfad, neuer Pfad] für die Seiten */
for (const f of walk(ROOT)) {
  const ext = extname(f).toLowerCase();
  if (!['.jpg', '.jpeg', '.png'].includes(ext)) continue;
  const src = readFileSync(f);
  let img = sharp(src, { failOn: 'none' });
  const meta = await img.metadata();
  if (isLogo(f) && meta.height > LOGO_H) img = img.resize({ height: LOGO_H, withoutEnlargement: true });
  else if (meta.width > MAX_W) img = img.resize({ width: MAX_W, withoutEnlargement: true });
  const out = ext === '.png'
    ? await img.png({ palette: true, quality: 90, effort: 10, compressionLevel: 9 }).toBuffer()
    : await img.jpeg({ quality: 80, mozjpeg: true, progressive: true }).toBuffer();
  before += src.length;
  if (out.length < src.length * 0.95) { writeFileSync(f, out); after += out.length; n++; } else after += src.length;
  if (isLogo(f)) continue;
  const wf = f.slice(0, -ext.length) + '.webp', wb = await sharp(readFileSync(f), { failOn: 'none' }).webp({ quality: 78, effort: 5 }).toBuffer();
  if (wb.length < Math.min(src.length, out.length) * 0.9) {
    writeFileSync(wf, wb);
    const web = '/' + relative(ROOT, f).split('\\').join('/');
    webp.push([web, web.slice(0, -ext.length) + '.webp']);
  }
}
/* Verweise in den Seiten umstellen */
let pages = 0;
for (const f of walk(ROOT).filter((f) => f.endsWith('.html'))) {
  const html = readFileSync(f, 'utf-8');
  const outHtml = html.replace(/<meta\b[^>]*>|[^<]+|</g, (part) => part.startsWith('<meta') ? part : webp.reduce((t, [a, b]) => t.split(a).join(b), part));
  if (outHtml !== html) { writeFileSync(f, outHtml); pages++; }
}
console.log(`WebP: ${webp.length} Bilder, in ${pages} Seiten verwendet`);
console.log(`Bilder optimiert: ${n} Dateien, ${(before / 1024).toFixed(0)} KB → ${(after / 1024).toFixed(0)} KB`);
