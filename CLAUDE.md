# CLAUDE.md – Ostgrat Website

Astro-Seite mit Sveltia CMS, Deploy über GitHub Actions auf GitHub Pages. Mehrere Claude-Sitzungen arbeiten parallel auf `main`: vor jeder Arbeit `git pull`, vor jedem Push nochmal.

## Startseite: wo was liegt

Die Startseite besteht aus Blöcken, die im CMS sortiert, entfernt und hinzugefügt werden können. Es gibt **keine** `src/legacy/body-*.html` mehr.

| Was | Datei |
| --- | --- |
| HTML der Sections (19 Blöcke, inkl. Leistungs-Hero `intro`, `kacheln`, `ablauf`, `story`, `tester`, `vergleich`, `liste` und `text`) | `src/lib/home-blocks.mjs` |
| SVGs der Sections | `src/lib/home-svgs.mjs` |
| Navbar, Seitenrahmen vor den Blöcken | `src/legacy/top.html` |
| Footer, Popups, alle Seitenskripte | `src/legacy/bottom.html` |
| `<head>` | `src/legacy/head.html` |
| Styles | `<style>` in `src/legacy/head.html` |
| Inhalte, Reihenfolge, Hell/Dunkel | `src/data/home.json` (wird vom CMS überschrieben) |
| Felder im CMS | `public/admin/config.yml`, Collection „Startseite“ |
| Bilder und Videos der Startseite | `public/uploads/start/` |

`home-blocks.mjs` rendert die Startseite, alle Seiten aus dem CMS und die CMS-Vorschau (`src/pages/vorschau.astro`). Eine Änderung dort gilt überall.

Alle Seiten (Startseite, CMS-Seiten, Blog) laufen durch denselben Rahmen `src/components/FramePage.astro`: Head, Navbar, ASCII-Raster, Footer und Seitenskripte wie auf der Startseite. Sprungmarken wie `#team` zeigen auf Unterseiten automatisch auf die Startseite, wenn es das Ziel dort nicht gibt.

## Regeln für Änderungen an der Startseite

- **Texte nicht ins HTML schreiben.** Jeder Text, den der Kunde ändern soll, kommt aus `home.json` und braucht ein Feld in `config.yml`. Neues Feld = beide Dateien anpassen.
- **Jeder Block muss entfernbar sein.** Skripte in `bottom.html` dürfen nicht davon ausgehen, dass ein bestimmtes Element existiert. Vor dem Zugriff prüfen (`if (!el) return;`, `el && …`).
- **Hell/Dunkel** kommt aus dem Feld `theme` jedes Blocks (`data-theme="hell|dunkel"` am Block-Element). Die Scroll-Logik in `bottom.html` (`frame()`) liest nur dieses Attribut. Keine festen Section-IDs für den Farbwechsel einbauen.
- **Block-Attribute:** jeder Block trägt `data-bi` (Position), `data-block` (Typ), `data-theme`. `data-i` ist von den Seitenskripten belegt, nicht für Blöcke verwenden.
- **Globus** darf nur einmal pro Seite vorkommen, die Progress Section (`.s2`) mehrfach.
- **Würfel:** Aufbau läuft, während „Aufbauen“ aktiv ist, und ist früh fertig (`seg(RAW, -.28, .12)`), Treffer starten kurz vor „Angreifen“ (p > .29), Übergang zu Überwachen langsam (Raten 0,85 / 0,8), Scanlinien 1,9–3,1 s.
- **Progress Section:** jeder Punkt bekommt gleich viel Scrollstrecke (`LEN` in `bottom.html`, p in Dritteln); die Fortschrittslinie läuft abschnittsweise und erreicht die Überschrift eines Punkts genau, wenn er aktiv wird. Der Text zieht bis zum zweiten Punkt 110 px zusätzlich nach oben (`lift`), damit der aktive Punkt näher an der Bildschirmmitte steht (Überschrift bei ~640 px von 900).
- **Hero-Parallax** (`PAR.hero` in `bottom.html`) greift nur auf Elemente im Block `hero`. Nie seitenweit nach `.cta` o. Ä. suchen.
- **Neuer Block:** Renderer in `home-blocks.mjs`, Typ in `config.yml` (mit `theme`-Feld und Screenshot-Feld `ansicht`), Eintrag in `home.json`, Screenshot unter `public/uploads/bloecke/start-<typ>.jpg`.
- **Design geändert?** Dann sind die Block-Screenshots in `public/uploads/bloecke/` veraltet. Neu aufnehmen oder im Commit erwähnen.

## Sprachen (Deutsch / Englisch)

Deutsch ist Standard (ohne Präfix), Englisch liegt unter `/en/`.

| Was | Wo |
| --- | --- |
| Startseite EN | `src/data/home.en.json` (gleicher Aufbau wie `home.json`; fehlt sie, gilt Deutsch) |
| Seiten und Blog EN | gleiche Datei mit `.en.md`, z. B. `nis2-check.en.md`, `artikel/name.en.md` |
| Englische Adressen | Feld `urlSlug` in der `.en.md`; Blog-Ordner auf Englisch: articles, alerts, case-studies (`typePathEn` in `src/lib/blog.ts`) |
| Feste Oberflächentexte (Navbar, Footer, Popups, Vorlagen, Skripte) | `src/i18n/en.json`: deutscher Text genau wie im Code → Englisch |
| Übersetzung beim Rendern, Links auf `/en/` umschreiben | `src/middleware.ts` + `src/i18n/index.mjs` |
| CMS | `i18n` in `config.yml` (multiple_files, Standard ohne Sprachendung); Textfelder `i18n: true`, Block-Listen `i18n: duplicate` |

- **Neuer fester Text im HTML oder Skript?** Deutschen Text 1:1 als Schlüssel in `src/i18n/en.json` eintragen. Englische Übersetzungen dürfen in Skript-Strings mit einfachen Anführungszeichen keinen Apostroph enthalten.
- **Neues Textfeld im CMS?** `i18n: true` dazuschreiben, sonst ist es auf Englisch nicht bearbeitbar.
- Asset-Pfade immer absolut (`/img/…`), relative Pfade brechen unter `/en/`.

## Unterseiten

- **Seiten aus dem CMS** (`src/content/pages/*.md`, Sammlung „Seiten“) nutzen genau dieselben Blöcke wie die Startseite (`types: *homeblocks` in `config.yml`). Es gibt keinen eigenen Seitenbaukasten mehr; keine neuen Blocktypen nur für Unterseiten anlegen.
- **Navigation führt auf Seiten, nicht auf Sprungmarken.** Navbar, Mega-Menü und Footer verlinken `/ueber-uns/`, `/leistungen/`, `/branchen/`, `/blog/`, `/karriere/` und die vier Leistungsseiten (`/managed-soc/`, `/incident-response/`, `/pentest-red-teaming/`, `/ot-security/`) plus `/nis2-check/` (NIS2 & ISO 27001). Alle NIS2-Links zeigen auf `/nis2-check/`. Nur `#kontakt` und `#faq` bleiben Sprungmarken.
- **Mega-Menü:** fünf Spalten: je Leistungsseite eine Spalte mit verlinkter Überschrift und höchstens drei kurzen Punkten, Spalten mit Rasterlinien von der Seitenlinie an, eingezogene Linie zwischen Navigation und Überschrift (`.mm-c::before`) und Trennlinie zwischen Überschrift und Punkten von Spaltenlinie zu Spaltenlinie (`.mm-c::after`, Überschrift und Punkte mit fester `grid-row`, in der orangen Kachel in Schriftfarbe), keine eingezogene Linie unten, Raster-Grundebene wie die Navbar (`barfx`); Überschriften in PP Model Sans Super, eine gemeinsame Zeile per Subgrid, damit die ersten Punkte immer auf gleicher Höhe stehen; rechts die orange Kachel `.mm-glass` für NIS2 & ISO 27001 (bis an den Rand, Links mit Pfeil, Button zum NIS2-Check). Kein Newsletter im Menü (steht im Footer). Die Punkte springen auf die Text-&-Bild-Blöcke oder Kacheln der Seite (`/ot-security/#ot-check`). Die Sprungmarke steht im Feld `anchor` des Blocks – Menüpunkt und Block immer gemeinsam ändern. Ausnahme: „Red Teaming“ führt auf die eigene Seite `/red-teaming/`. Das Mobil-Menü wird aus denselben Spalten gebaut. Der Mauszeiger folgt im Menü dem Seitenthema (das Menü steht nicht in der `DARK`-Liste des Cursors in `bottom.html`).
- **Block `ablauf`** („Ablauf mit Glas-Karten“): ruhige Alternative zur Progress Section `redteam`, gleiche Felder plus Gütesiegel. Desktop: links klebt der Text (leichtes Mitscrollen über `--abd`), rechts klebt das Verlaufsvideo (`/img/verlauf-farbe.mp4`) und die Glas-Karten scrollen darüber; Karten kleben mittig und blenden nach Scrollfortschritt eine nach der anderen stark geblurrt ein; noch nicht sichtbare Karten nehmen keinen Platz ein (`grid-template-rows: 0fr`), die Gruppe bleibt mittig und neue Karten schieben die anderen nach oben; darin Icon, Titel, Text gestaffelt (`.ab-card.in`, Scrollstrecke über `--n` = Anzahl Schritte); am Ende stehen alle. Icon je Schritt im Feld `icon` (Phosphor, Regular, in `home-svgs.mjs` unter `ablauf`), keine Nummern. Scrollstrecke 70svh pro Karte. Mobil/Tablet: Karten randabfallend zwischen den Seitenlinien, gleich hoch, 12 px Abstand, blenden beim Reinscrollen ein. Feld `zaehlung`: Icons oder Nummern (1, 2, 3 … in PP Model Sans). Am Desktop stehen höchstens drei Karten gleichzeitig: kommt die vierte, geht die oberste nach oben weg (`.ab-card.out`). Auf allen Leistungsseiten, auf Pentest mit fünf nummerierten Schritten.
- **Leistungsseiten** haben diesen Aufbau: `intro` (Titel zweitonig, Video aus `public/uploads/start/sv-*.mp4`) → Text & Bild mit Bild rechts → Text & Bild mit Bild links (die zwei wichtigsten Punkte) → `ablauf` → `kacheln` nur wenn sinnvoll → `faq` → `insights` → `kontakt`.
- **Ausnahme Pentest & Red Teaming** (`/pentest-red-teaming/`, nach Briefing): `intro` → `warum` hell/einfarbig mit sechs Karten „Testrahmen“ (`#testrahmen`) → `tester` „Wer testet“ → `ablauf` mit fünf nummerierten Karten → Text & Bild „Bericht“ (geschwärzte Berichtsseite `/uploads/pentest-bericht.jpg`, Button blind) → `vergleich` Pentest vs. Red Teaming (`#vergleich`, Preise geschätzt) → `faq` → `kontakt`. Ab „Bericht“ alles dunkel. Kein Würfel, keine Insights.
- **OT-Security** (`/ot-security/`): `intro` → `warum` hell/einfarbig mit sechs Karten „Was wir in fast jeder Halle finden“ (`#befunde`, Karten ohne Link) → Text & Bild „Wo Anlagen angreifbar sind“ (`#ot-check`) → Text & Bild Produktionssicherheit (`#produktionssicherheit`) → `ablauf` mit vier Schritten (Bestandsaufnahme, Umsetzungsplan, Entscheidung, Umsetzung) → `kacheln` → `faq` → `insights` → `kontakt`.
- **Block `tester`:** Personen mit Foto, Rolle und Zertifikaten (Liste `certs`), darunter Leiste `bar` (letzter Eintrag farbig). **Block `vergleich`:** Headline links, Empfehlung, Button und Kleingedrucktes rechts daneben; echte `<table>` mit leeren Randspalten (`.vg-sp`, Breite `--col`), damit die Zeilenlinien bis zum Rahmen laufen und links/rechts eingezogene Rasterlinien entstehen; letzte Zeile hervorgehoben (`lastStrong`). Mobil zwei Spalten, Spaltennamen einmal oben und klebend (`thead` sticky), Linien bis zu den Seitenlinien.
- **Zwei H2-Größen:** `--h2` (Standard) und `--h2s` (H2 klein, für Text & Bild) in `:root`; mobil gleich groß, unter 360 px beide 28 px (lange Wörter wie „Produktionssicherheit“). Keine weiteren Headline-Größen erfinden. Bis 600 px trennen Überschriften lange Wörter (`hyphens:auto`), bis 400 px dürfen sie notfalls im Wort umbrechen; Kontakt-Optionen stehen dort untereinander.
- **Hinweis „Beispielprojekt“** (`#demo` in `bottom.html`, `window.ostDemo(true|false)`): Box über dem Notfall-Button, gleicher Randabstand, Abstand zum Button = Abstand des Buttons zum unteren Rand (mobil über dem Notfall-Button rechts). Öffnet per Klick auf den Notfall-Button (zeigt 0650 21 58 620) und nach jedem erfolgreichen Absenden (Kontakt, Popup, Newsletter). Text: „Ostgrat ist ein fiktives Projekt, bei dem ich mich mit Logo & Webdesign ausgetobt habe. Danke fürs Ansehen! :)“ und Hinweis auf saschaulreich.at (Du-Form). Formulare prüfen nur Pflichtfelder; die Bestätigung sagt immer, dass nichts verschickt wurde, mit demselben Inhalt und Link.
- **Kontakt-Section und Footer füllen den Bildschirm** unter der Navigation (`calc(100svh - 56px)`, Kontakt inkl. Abstand oben); längerer Inhalt (Handy) wächst darüber hinaus. Im Footer keine Links auf FAQ und PGP-Schlüssel.
- **FAQ:** linker Block steht still (kein Sticky). Nach Kacheln oder Progress Section kleinerer Abstand oben (`.kc + .fq`, `.s2 + .fq`), etwa wie FAQ → Insights.
- **Kontakt-Formular erscheint:** Die Box (`.ct-box`, eigener Hintergrund statt `background` am Formular) geht beim Reinscrollen als Strich aus der Mitte auf, erst in die Breite, dann in die Höhe (`@keyframes ctBox`, 0,7 s), dann kommen die Felder gestaffelt (ab 0,42 s, je 0,06 s), danach laufen die Rahmenlinien (0,7 s / 0,85 s Verzögerung). Alles hängt an der Klasse `lines` am Formular (gesetzt bei 85 % Bildschirmhöhe).
- **Impressum und Datenschutz** (`/impressum/`, `/datenschutz/`; EN `/en/legal-notice/`, `/en/privacy/`): Block `text` („Textseite“: Überschrift, Hinweis als umrandete Box, Abschnitte mit Zwischentitel; `**fett**`, `[Link](url)`, Zeilenumbruch = neue Zeile), Raster wie der Blogbeitrag. Texte nach Briefing 1:1, Medieninhaber Sascha Ulreich, UID ATU78565517, Log-Speicherdauer 7 Tage. Footer und Formular-Hinweis verlinken beide Seiten, keine AGB.
- **Echte Links (Ausnahme von „blind“):** `design@saschaulreich.at` und alles auf saschaulreich.at, dazu RIS und Datenschutzbehörde im Impressum/Datenschutz. Ostgrat-Kontakte sind erkennbar fiktiv: Telefon +43 732 000 000, Notfall-Hotline im Kontakt-Block +43 732 000 001, FN 000000 x, UID ATU00000000.
- **Formulare senden nie:** alle Formulare mit `method="dialog"` (ohne Skript passiert beim Absenden nichts, keine Daten in der Adresse oder in Server-Logs), Absenden zusätzlich per Skript mit `preventDefault` abgefangen. Kein `action`, kein `fetch`.
- **Keine Speicherung im Browser:** kein `localStorage`, `sessionStorage` oder Cookie (Datenschutzerklärung). Der Sprachwechsel springt deshalb nach oben.
- **Keine Drittanbieter:** Öffentliche Seiten laden nichts von fremden Servern (Datenschutzerklärung sagt das zu). Nur das CMS unter `/admin/` spricht mit GitHub. Neue Schriften, Skripte, Embeds nur selbst gehostet.
- **Kontakt-Section ist überall gleich** wie auf der Startseite: keine Varianten, keine seitenweisen Änderungen.
- **Warum:** Feld `anchor`, Icon je Karte (`icon`, gleiche Phosphor-Auswahl wie Ablauf), Zeile `note` unter den Karten, Schalter `ohneLinks` (Karten als `div.why-nl`, ohne Klick); mehr als drei Karten laufen in Reihen à drei. Alle Karten: Rahmen immer sichtbar, schweben gestaffelt ein, Inhalt hebt sich beim Hover. Nur Karten mit Link bekommen beim Hover einen dickeren Rahmen (2 × `--sw`; Video-Variante weiß, einfarbig `--ln`).
- **Leistungs-Hero (`intro`) rechts:** Text oben bündig mit dem Seitenabstand (PP Model Sans groß, erster Teil hell, Rest grau), darunter die Liste als Labels in einer umbrechenden Flexbox.
- **Teamfotos:** `team-gruppe.jpg` (quer, 2000 × 1170) nur für Team-Block und Hero mit Team-Effekt – die Gesichter-Koordinaten (`TEAM` in `bottom.html`) hängen an genau diesem Ausschnitt. Überall sonst (Story, Progress-Bilder, quadratische oder hohe Rahmen) `team-quadrat.jpg` (1600 × 1600, Canva-Schriftzug entfernt), damit nichts abgeschnitten wird.
- **Team-Effekt im Hero** (`intro`, Feld `teamEffekt`, nur mit `team-gruppe.jpg` und ohne Video): rendert das Bild als `.team-fig` im `lh-media`; das Team-Skript läuft dort ohne Pixel-Aufbau (`fig.closest('.team')` fehlt).
- **Team-Block, Feld `bildOben`:** Foto direkt unter der Navigation, Headline und Text darunter, Bild sitzt höher.
- **Über uns** (`/ueber-uns/`): `intro` wie auf den Leistungsseiten (Teamfoto als Poster, `teamEffekt`: Gesichter zeigen beim Hovern Name und Rolle wie im Team-Block) → `warum` hell/einfarbig, drei Karten ohne Link „Direkt, Offen, Verlässlich“ (`#kultur`) → `redteam` → `story` → Text & Bild „Bei uns arbeiten“ als Teaser auf `/karriere/` (`#karriere`) → `kontakt`. Kein Facts-&-Figures-Block, kein Team-Raster.
- **Karriere** (`/karriere/`, EN `/en/careers/`): `intro` mit Video `sv-pentest.mp4` → `warum` hell/einfarbig mit sechs Benefits ohne Link (`#vorteile`) → `liste` offene Stellen (`#stellen`, Gehalt im Text, Links noch leer – eigene Stellenseiten kommen später) → `ablauf` mit vier nummerierten Schritten (Bewerbungsablauf) → `faq` → `kontakt`. Navbar und Footer verlinken die Seite.
- **Block `liste`** („Liste mit Filter“): Einträge in zwei Spalten (Kategorie mit Icon und Ort / Art oben, Titel und Text unten), Filter-Leiste aus den Kategorien mit Anzahl (Stil der Blog-Tabs, mobil wischbar). Rasterlinien links/rechts eingezogen, Zeilenlinien bis zum Rahmen (linke Karte `.l` trägt Mittel- und Zeilenlinie, wird beim Filtern neu gesetzt; die Mittellinie bleibt auch, wenn eine Karte allein in der Zeile steht). Mobil eine Spalte zwischen den Seitenlinien.
- **Block `story`** („Story mit wechselnden Bildern“): links Karten (`steps`: Label, Titel, Text, Bild), die normal durchscrollen, Trennlinien vom Rahmen bis zur Spaltenlinie. Geschlossen (22svh) steht nur das Label (Jahr) groß in Erode, grau, nicht hinterlegt. Zwei gleich breite Spalten. Aktiv wird eine Karte kurz bevor ihre Mitte die Bildschirmmitte erreicht (Mitte der nächsten Karte bei 62 % bzw. der vorigen bei 38 % der Höhe, beim Scrollen gemessen, `data-n`): sie wächst auf 52svh, das Jahr wird klein und dunkel hinterlegt (`.st-yb`, kein Selektor auf `span`, weil Text in Buchstaben-Spans zerlegt wird), Titel und Text klappen auf (`.st-x`, `0fr` → `1fr`) und kommen geblurrt und gestaffelt von unten. Rechts klebt der Rahmen ohne Video, das Bild ist quadratisch und mittig (Container-Einheiten `--s`, `--sx`, `--sy`), Schnittlinien an den Bildkanten bis zum Rand (`.st-ln`), das Bild wechselt 300 ms nach dem Text (Timer, nur die zuletzt aktive Karte zählt) per Pixel-Welle (`pixSwap` mit `{skip: true}`: ändert sich das Ziel während einer Welle, zeigt die laufende Welle sofort das neue Bild – kein zweiter Durchlauf, keine Zwischenbilder), kein Zoom. Unten Luft, damit die letzte Karte die Mitte erreicht. Mobil steht das Bild über jeder Karte, alles offen.
- **Linien über Verläufen** (`--vl`) haben immer die Hintergrundfarbe der Section: hell → hell, dunkel → dunkel (`.rev-ln`, mobile Warum-Trenner). Neue Linien über Videos genauso setzen.
- **Bilder in Text & Bild pixeln ein** (`window.ostPixIn` in `bottom.html`): unscharf, dann Pixel-Welle von oben nach unten bis zum echten Foto; läuft beim Reinscrollen, setzt sich beim Zurückscrollen unter den Bildschirm zurück. Kein Blur-/Zoom-Einblenden mehr.
- **Block Text & Bild** (Typ heißt aus historischen Gründen `nis2`): Feld `bildSeite` (links/rechts), `anchor` (Sprungmarke), `headingAccent` (zweiter Teil in Rot), Liste optional. Mehrfach pro Seite möglich. Mobil/Tablet steht das Bild über der Headline, direkt an der Rasterlinie darüber.
- **Englische Links**: Die Middleware ersetzt deutsche Seitenadressen durch die englische Adresse aus `urlSlug` (z. B. `/leistungen/` → `/en/services/`). Links immer auf die deutsche Adresse setzen.
- **Blog-Übersicht** (`src/pages/blog/index.astro`) ist der Insights-Block mit `all: true`.
- **Blogbeitrag** (`src/components/PostPage.astro`): eigenes Markup im Rahmen, Styles unter `.pst` in `head.html`. Kein `<header>`-Element verwenden, das ist die Navbar. Aufbau als Raster: Spalte (max. 920 px) ab `--col` mit Linien links und rechts von oben bis zur letzten Zeilenlinie, jede Zeile (`.pst-r`) mit Linie bis zum Rahmen; Reihenfolge Kopf (Brotkrumen `.pst-bc` als `div role=navigation`, kein `<nav>`; umrandete Hinweisbox „Beispielartikel“ `.pst-demo` mit Link `DEMO_URL`; Label, Titel, Autor:in mit Rolle) → Bild (über die ganze Spaltenbreite) → Tabelle (Warnung: Kennung | Schweregrad, darunter „Betroffen“ als ein Feld über die ganze Breite) → Ergebnisse/Schritte (Fallstudie) → Text mit Infobox „Was Sie jetzt tun sollten“ bündig zum Text (64ch) → Button „Alle Beiträge“ (`.cta` in einem `div`). Inhalt beginnt kurz unter der Navigation. Über `.pst-in` ist das Licht im Raster gedimmt wie über Text. Selektoren nie auf `i` oder `span` im Text: Absätze werden in Buchstaben-`<i>` zerlegt (darum `.pst-flag > i`). Beiträge haben Zwischenüberschriften (`##`).
- **Blog-Autor:innen:** höchstens drei – Martin Steiner (Gründer & CEO), Stefan Mayrhofer (Gründer & CTO), Lena Hofbauer (Head of Red Team). Rollen in `authors` (`src/lib/blog.ts`), Auswahl im CMS als Select.
- Die Klasse `.sub` ist die Subline-Schrift, nicht für Seitenzustände verwenden (Unterseiten tragen `body.pg-sub`).

## CMS-Erweiterungen und Sveltia-Updates

`src/pages/admin/index.astro` erweitert Sveltia: Vorschau aus `/vorschau/`, Klick in der Vorschau öffnet das Feld, Sprachwechsel behält die Scrollposition, Reiter „Inhalt | SEO | Schema.org“ neben Deutsch/Englisch (blendet die Felder `seo` und `schema` ein und aus; ohne Reiter bleiben sie als aufklappbare Bereiche sichtbar). Vorschau-Vorlage und -Styles nutzen die offizielle API (`registerPreviewTemplate`, `registerPreviewStyle`). Feld öffnen, Aufklappen und Sprachwechsel greifen dagegen auf Sveltias internes HTML zu (`data-key-path`, `.item-list > .item-wrapper > .item`, `button[aria-controls]`, `button[role=radio][data-mode=edit]`); `public/admin/admin.css` ebenso. Fehlt etwas davon, tun die Erweiterungen nichts, Bearbeiten und Speichern laufen weiter.

- Sveltia ist über `package-lock.json` fest auf eine Version gesetzt. Nur bewusst aktualisieren.
- Nach einem Update im Demo-Modus (`backend: name: test-repo`) prüfen: Klick in der Vorschau öffnet das Feld, Sprachwechsel bleibt an der Stelle, Block-Screenshots im Add-Block-Menü.

## Build, Schriften, SEO

- **Build** (`npm run build`): Schriften vorbereiten → `astro build` → `scripts/sitemap.mjs` (`dist/sitemap.xml` mit DE/EN-Paaren über hreflang aus dem Seitenkopf, ohne noindex-Seiten; `dist/robots.txt`) → `scripts/optimize-images.mjs` (verkleinert Bilder in `dist/` an Ort und Stelle, Logos `cert-*`/`logo-*` auf 200 px Höhe, sonst max. 2000 px breit; legt für Fotos eine `.webp` daneben und stellt die Verweise in den Seiten darauf um, außer in `<meta>`) → `scripts/minify-html.mjs` (HTML, CSS und JS in `dist/`; bricht ab, wenn clean-css das CSS in `head.html` nicht lesen kann). Quellen in `src/` und `public/` bleiben unverändert.
- **Minify:** clean-css zerlegt CSS, wenn eine Regel mit einer CSS-Variable ohne Semikolon endet und danach ein Kommentar folgt: Variablen immer mit `;` abschließen (`{--x:1;}`). Namen werden nicht gekürzt, aber Terser entfernt scheinbar ungenutzte Variablen. Keine globale Variable gleich heißen lassen wie eine lokale, die sie als Standardwert nutzt (Beispiel: `HCTX` vs. `hctx` in `drawHeader`).
- **Schriften nur selbst gehostet:** PP-Schriften und Erode unter `public/schriften/`, JetBrains Mono über `@fontsource` (`scripts/prepare.mjs`). **Text ist immer Erode (Headlines) oder PP Model Sans (alles andere, auch Nummern, Labels und Text in SVG-Illustrationen).** JetBrains Mono nur für die Zeichen im ASCII-Raster (Canvas), nie für Text. Keine Google Fonts. Das Footer-Logo „OSTGRAT“ ist ein Vektorpfad, keine Schrift.
- **Kein Studio mehr** (Design-Werkzeug, Pins, Schrift-/Farb-/Pixel-Editor, Hero 2 entfernt). Feste Werte stattdessen: Farben als `--p-*` in `:root` (`head.html`), Schriftfaktoren direkt im CSS von `head.html` (Headline Erode: Größe ×1,08, Zeile ×0,8; Text PP Model Sans: ×0,88, ×1,17, +0,01 em), Layout-Varianten als festes `data-v` im Markup (Team A, Leistungen 4, Kontakt A).
- **SEO:** Startseite im CMS unter „SEO (Google und Teilen)“ (`seo.title`, `seo.description` in `home.json`/`home.en.json`); Seiten über `title` und `description`, Blogbeiträge über `excerpt`. `FramePage.astro` gibt Beschreibung, Canonical und Open-Graph-Tags aus.
- **Schriftwerte im CSS:** Jede Regel, die eine Schriftfamilie setzt (`font:` oder `font-family:`), setzt auch `--fk` (Größe), `--fl` (Zeile), `--ft` (Laufweite): Erode `1.08/.8/0em`, PP Model Sans `.88/1.17/.01em`, sonst `1/1/0em`. Größen schreiben `calc(Wert * var(--fk))` (nicht bei em/%), Zeilenabstände `calc(Wert * var(--fl))` plus `--lhb:Wert`, Laufweiten `calc(Wert + var(--ft))` plus `--lsb:Wert`. Eine allgemeine Regel ganz oben rechnet geerbte Werte um. Neue Schriftregeln genauso schreiben.
- **Animationen starten spät:** ASCII-Raster nach dem ersten Bild, Globus erst 1,5 Bildschirmhöhen vor seinem Block, Buchstaben-Positionen für den Maus-Effekt erst bei Mausbewegung.
- **Ohne Grafikkarte** (`window.ostSoftGL`: SwiftShader, llvmpipe – gesperrte Treiber, PageSpeed Insights) zeichnet das Raster nur bei Änderungen (max. 8×/s, einfache Auflösung, ohne Intro-Welle), der Globus mit 20 Bildern/s. PageSpeed misst so; lokales Lighthouse mit Grafikkarte nicht. Nachstellen: Lighthouse mit `--use-gl=swiftshader`.
- **Fließtext nur mit Maus in Buchstaben zerlegt** (`FINE` in `bottom.html`); ohne Maus trägt der Absatz `.lq.ns`. Headlines (`.sp`) werden immer zerlegt (Schreib- und Einblend-Animationen).
- **Verlaufsvideo** (`/img/verlauf-farbe.mp4` + Poster `.jpg`, 1920 × 1080) in Kontakt, Warum und Ablauf: Farben sind fest ins Video eingebacken. Kein SVG-Farbfilter auf Videos – Safari auf iPhone/iPad wendet `filter:url(#…)` auf Video nicht an. Neu einfärben aus dem Graustufen-Original (Git: `bcc6035^:public/img/verlauf.mp4`): weichzeichnen (Gauß σ 3,2 bei 720p, entfernt Kompressionsblöcke), auf 1080p hochrechnen, Kontrast ×2,08 −0,56, Verlauf Dunkel → Army → Akzent → aufgehellter Akzent (gleichmäßig, sRGB), feiner Dither, x264 CRF 18.
- **Bilder unten laden spät:** Teamfoto `loading="lazy"`, Video-Vorschaubilder als `data-poster` (gesetzt eine Bildschirmhöhe vorher). JetBrains-Mono-CSS steht direkt in der Seite (`FramePage.astro`).
- **Tablet (601–900 px)** verhält sich wie Mobil: kein eingezogener Rahmen, nur die Seitenlinien (`.side-grid`, 16 px vom Rand). Seitenabstand über Variablen: `--px` (Text zum Bildschirmrand: Handy 28 px, Tablet 44 px) und `--pi` (= `--px` − 16, Abstand von der Seitenlinie). Neue Abstände in Handy-/Tablet-Regeln immer mit diesen Variablen schreiben, nie fest 28 px. Kästen, Rahmen und Karten gehen genau von Seitenlinie zu Seitenlinie (randabfallend), Trennlinien bis zum Bildschirmrand. Gilt auch für Handys im Querformat. Das Beratungs-Popup ist dort bildschirmfüllend und scrollbar.
- **Tablet-Headlines:** alle Section-H2 in `--h2` = 38 px (H2 und H2 klein gleich), H1 50 px.
- **Globus auf Handy/Tablet:** kein Einrasten (`snap` in `ostGlobeKF` nur Desktop); Tablet: Text 104 px unter der Navigation, Section kürzer (BUILD 1,1).
- **Schwebende Buttons** (Notfall, Beratung) stehen auf Handy/Tablet 16 px vom Rand (innerhalb der Seitenlinien). Bis 900 px: erster Tipp klappt auf, erst der zweite löst aus.
- **Insights/Blog-Karten:** ohne Abstand im Raster, Linien zwischen den Karten (Klassen `g-l`, `g-r`, `g-t` per Skript, beim Filtern neu gesetzt); Desktop Rahmen eingezogen, Handy/Tablet randabfallend mit Zeilenlinien bis zum Bildschirmrand.
- **FAQ** ab Tablet abwärts randabfallend, Antworttext mit Maximalbreite (64ch).

## SEO und Schema.org

- Startseite und jede Seite haben `seo` (Titel, Beschreibung, `image` = Bild beim Teilen) und `schema.jsonld` (JSON-LD als Text). Ausgabe in `src/components/FramePage.astro`.
- Ohne eigenes Bild gilt `seo.image` der Startseite. Ungültiges JSON-LD wird beim Build mit Warnung übersprungen, nie ausgegeben.
- Seiten lesen noch ein altes `description` oben im Frontmatter, neue Daten gehören unter `seo.description`.

## Prüfen vor dem Push

- `npm run build` muss durchlaufen.
- Startseite auf 1440 und 390 px ohne Fehler in der Konsole.
- Bei Änderungen an `bottom.html`: Seite mit `/vorschau/?ohne=globus,hero` o. ä. testen (entfernt Blöcke), es darf keinen Fehler geben.

## Commit-Messages

Erste Zeile: plakative Zusammenfassung aller Änderungen. Dann Leerzeile, dann die Änderungen, nach jedem Semikolon ein Zeilenumbruch. Sachlich und präzise.
