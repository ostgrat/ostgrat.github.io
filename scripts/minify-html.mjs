// Läuft nach `astro build`: entfernt Kommentare und Leerraum aus HTML, eingebettetem CSS und JS in dist/.
// Die Quelldateien (head.html, bottom.html …) bleiben lesbar und kommentiert.
import { readdirSync, statSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { minify } from 'html-minifier-terser';

const walk = (d) => readdirSync(d).flatMap((n) => {
  const p = join(d, n);
  return statSync(p).isDirectory() ? (n === 'admin' ? [] : walk(p)) : [p];
});
let before = 0, after = 0;
for (const f of walk('dist').filter((f) => f.endsWith('.html'))) {
  const src = readFileSync(f, 'utf-8');
  const out = await minify(src, {
    collapseWhitespace: true, conservativeCollapse: true,   // ein Leerzeichen bleibt, damit Inline-Text nicht zusammenklebt
    removeComments: true, minifyCSS: true,
    minifyJS: { compress: { passes: 1 }, mangle: false },   // Namen bleiben – Seitenskripte greifen über window.* aufeinander zu
  });
  before += src.length; after += out.length; writeFileSync(f, out);
}
console.log(`HTML verkleinert: ${(before / 1024).toFixed(0)} KB → ${(after / 1024).toFixed(0)} KB`);
