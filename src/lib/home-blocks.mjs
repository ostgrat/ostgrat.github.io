// Startseiten-Blöcke: erzeugt das HTML jeder Section der Ostgrat-Startseite aus den CMS-Daten.
// Wird von der Website (src/pages/index.astro) UND von der CMS-Vorschau (/vorschau/) benutzt.
// Markup 1:1 aus dem Design-Entwurf; Styles und Effekte liegen in src/legacy/head.html und bottom.html.
// Jeder Block bekommt data-theme (hell/dunkel, steuert den Farbwechsel beim Scrollen) und data-bi (Position, für die Vorschau).

import S from './home-svgs.mjs';

const ALERT = "<span class=\"bl-alert\"><i></i>Sicherheitswarnung</span>";

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

/** Kurztext mit Mini-Formatierung: [Text](#ziel) wird zum Link, **fett** wird fett. */
const inl = (s, { inLink = false } = {}) =>
  esc(s)
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, href) =>
      inLink
        ? `<span class="tlink" role="link" tabindex="0" data-href="${href}">${t}</span>`   // in Karten, die selbst Links sind
        : `<a class="tlink" href="${href}">${t}</a>`);

const lines = (s) => esc(s).replace(/\r?\n/g, '<br>');
const list = (a) => (Array.isArray(a) ? a.filter(Boolean) : []);
const pick = (arr, i) => arr[i % arr.length];
const n2 = (i) => String(i + 1).padStart(2, '0');
const arrow = S.hero[0];
const cta = (cls, href, label) =>
  label ? `<a class="cta${cls ? ' ' + cls : ''}" href="${esc(href || '#kontakt')}"><b><span>${esc(label)}</span></b><i>${arrow}</i></a>` : '';
const img = (src, asset) => esc(asset(src || ''));

const CERT_COLORS = [
  'var(--p-acc,#f0704f)', 'var(--p-army2,#a4b26c)', 'color-mix(in srgb,var(--p-acc,#f0704f) 55%,var(--p-lt,#ebe9e4))',
  'var(--p-army,#4b5320)', 'color-mix(in srgb,var(--p-acc,#f0704f) 70%,var(--p-dk,#0f0e12))',
];

/** Standard-Farbe je Block, wenn im CMS nichts gewählt ist (entspricht dem Entwurf). */
export const defaultTheme = {
  hero: 'dunkel', intro: 'dunkel', kacheln: 'hell', fakten: 'hell', team: 'hell', nis2: 'hell', redteam: 'hell', ablauf: 'hell', tester: 'dunkel', vergleich: 'hell', story: 'hell', liste: 'hell', text: 'dunkel', warum: 'dunkel',
  services: 'dunkel', globus: 'dunkel', insights: 'dunkel', faq: 'dunkel', kontakt: 'dunkel',
};

const R = {
  hero: (b, c) => `<section class="hero">
    <div class="copy">
      <h1><span class="ln">${esc(b.line1)}</span> <span class="ln">${esc(b.line2)}</span> <span class="ln hl typing">${esc(b.highlight)}</span></h1>
      <p class="hero-k sub">${esc(b.kicker)}</p>
      <p class="lead">${esc(b.lead)}</p>
      ${cta('', b.ctaLink, b.ctaLabel)}
    </div>
    <div class="mon" id="mon" aria-hidden="true">
      <canvas></canvas>
      <div class="inc"><i></i><span>Incident recorded</span></div>
    </div>
    <div class="tick" id="tick" aria-label="Leistungen"><div class="tick-r"><div class="tick-g">${list(b.ticker).map((t) => `<span>${inl(t)}</span>`).join('')}</div></div></div>
  </section>`,

  /* Leistungs-Hero: Titel in zwei Tönen, Button, darunter Video im Raster mit Text und Liste daneben */
  intro: (b, c) => `<section class="lh" aria-labelledby="h-lh">
    <div class="lh-top">
      <h1 id="h-lh" class="lh-h"><span>${esc(b.heading)}</span>${b.subheading ? ` <span class="lh-sub">${esc(b.subheading)}</span>` : ''}</h1>
      ${cta('lh-cta', b.ctaLink, b.ctaLabel)}
    </div>
    ${b.video || b.poster || b.sideHeading || list(b.points).length ? `<div class="lh-grid">
      ${b.teamEffekt && b.poster && !b.video ? `<figure class="lh-media lh-team"><div class="team-fig"><div class="team-img"><div class="team-move"><img src="${img(b.poster, c.asset)}" alt="${esc(b.posterAlt || '')}" width="2000" height="1170" decoding="async"></div></div>${S.team[1]}<div class="team-tag" aria-live="polite"></div><div class="team-about" aria-hidden="true"><span class="ab-h"><span class="lab">About</span>${S.team[2]}</span></div></div></figure>` : `<figure class="lh-media">${b.video ? `<video src="${img(b.video, c.asset)}"${b.poster ? ` poster="${img(b.poster, c.asset)}"` : ''} autoplay muted loop playsinline preload="metadata" aria-hidden="true"></video>` : b.poster ? `<img src="${img(b.poster, c.asset)}" alt="" loading="lazy">` : ''}</figure>`}
      <div class="lh-side">
        <p class="lh-lead"><span>${esc(b.sideHeading)}</span>${b.sideText ? ` <span class="lh-sub">${esc(b.sideText)}</span>` : ''}</p>
        ${list(b.points).length ? `<div class="lh-list"><p class="lh-k lab">${esc(b.pointsLabel || 'Im Paket')}</p><ul>${list(b.points).map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}
      </div>
    </div>` : ''}
  </section>`,

  /* Kacheln: Überschrift wie bei den Leistungen, darunter zwei Spalten – Bild oben, Text darunter, Linien als Raster */
  kacheln: (b, c) => `<section class="kc"${b.anchor ? ` id="${esc(b.anchor)}"` : ''} aria-label="${esc([b.line1, b.line2].filter(Boolean).join(' '))}">
    <div class="sv-top"><div class="sv-hd"><h2><span>${esc(b.line1)}</span>${b.line2 ? ` <span>${esc(b.line2)}</span>` : ''}</h2></div>${b.intro ? `<p>${inl(b.intro)}</p>` : ''}</div>
    <ul class="kc-grid">
      ${list(b.items).map((it, i) => `<li class="kc-i"${it.anchor ? ` id="${esc(it.anchor)}"` : ''}>
        <figure class="kc-img">${it.image ? `<img src="${img(it.image, c.asset)}" alt="${esc(it.imageAlt || '')}" loading="lazy">` : ''}</figure>
        <div class="kc-c"><p class="sv-n">${n2(i)}${it.subtitle ? ` · ${esc(it.subtitle)}` : ''}</p><h3>${esc(it.title)}</h3><p class="kc-t">${inl(it.text)}</p>
        ${it.link && it.linkLabel ? `<a class="kc-go" href="${esc(it.link)}"><span>${esc(it.linkLabel)}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>` : ''}</div>
      </li>`).join('\n      ')}
    </ul>
  </section>`,

  fakten: (b, c) => `<section class="why" id="fakten" aria-labelledby="h-fakten">
    <div class="why-top">
      <div class="why-c"><h2 id="h-fakten" class="why-h">${lines(b.heading)}</h2>
        <p class="why-sub">${esc(b.sub)}</p>
        <p class="why-p">${inl(b.text)}</p>
        ${list(b.services).length ? `<ol class="ti-steps why-svc">${list(b.services).map((s, i) => (s.link ? `<li class="lk"><a href="${esc(s.link)}"><span class="n">${n2(i)}</span><span><b>${esc(s.title)}<i class="ar">${arrow}</i></b> ${esc(s.text)}</span></a></li>` : `<li><span class="n">${n2(i)}</span><span><b>${esc(s.title)}</b> ${esc(s.text)}</span></li>`)).join('')}</ol>` : ''}
        ${b.ctaLabel || b.linkLabel ? `<div class="why-acts">${cta('why-cta', b.ctaLink, b.ctaLabel)}${b.linkLabel ? `<a class="tlink why-tl" href="${esc(b.linkHref || '#')}">${esc(b.linkLabel)}</a>` : ''}</div>` : ''}<ul class="why-logos" aria-label="Zertifizierungen" data-v="A">${list(b.logos).map((l) => `<li><img src="${img(l.image, c.asset)}" alt="${esc(l.alt)}" style="height:${Number(l.height) || 32}px" loading="lazy"></li>`).join('')}</ul>
        </div>
      <div class="why-side"><dl class="why-stats">${list(b.stats).map((s) => `<div><dt>${esc(s.value)}</dt><dd>${esc(s.label)}</dd></div>`).join('')}</dl></div></div>
    <ul class="why-certs" aria-label="Zertifizierungen">${list(b.certs).map((x, i) => `<li style="--sc:${pick(CERT_COLORS, i)}" tabindex="0">${pick(S.fakten.slice(1), i)}<span class="wc-t"><span><b>${esc(x.title)}</b><small>${esc(x.subtitle)}</small></span></span></li>`).join('')}</ul>
    <div class="why-fig"><canvas class="why-chart" aria-hidden="true"></canvas></div>
  </section>`,

  team: (b, c) => { const head = `<div class="team-head">
      <div><h2 id="h-team">${esc(b.heading)}</h2></div>
      <div class="team-side"><p class="team-lead">${esc(b.lead)} <span class="team-hint">${esc(b.hint)}</span></p>
        ${cta('team-cta', b.ctaLink, b.ctaLabel)}</div>
    </div>`;
    return `<section class="team${b.bildOben ? ' team-top' : ''}" id="team" aria-labelledby="h-team" data-v="A">
    ${b.bildOben ? '' : head}
    <div class="team-fig">
      <div class="team-img"><div class="team-move"><img src="${img(b.image, c.asset)}" alt="${esc(b.imageAlt)}" width="2000" height="1170" loading="lazy" decoding="async"></div></div>
      <div class="team-grad" aria-hidden="true"></div>
      ${S.team[1]}
      <div class="team-tag" aria-live="polite"></div>
      <div class="team-about" aria-hidden="true"><span class="ab-h"><span class="lab">About</span>${S.team[2]}</span></div>
    </div>
      <div class="team-wall" aria-label="Porträts aus dem Team">
      <div class="tw-strip"></div>
      <figure class="tw-feat"><div class="tw-ph"></div></figure>
      <div class="tw-info"><p class="tw-name"><b></b> <span></span></p><p class="tw-lead">${esc(b.lead)}</p></div>
    </div>
    ${b.bildOben ? head : ''}
  </section>`; },


  /* Text & Bild (Typ heißt aus historischen Gründen nis2): Bild links oder rechts, mehrfach pro Seite, Sprungmarke aus „anchor“ */
  nis2: (b, c, bi = 0) => `<section class="ti${b.bildSeite === 'rechts' ? ' ti-r' : ''}" id="${esc(b.anchor || 'nis2-umsetzen')}" aria-labelledby="h-ti-${bi}">
    <div class="ti-grid">
      <figure class="ti-img"><div class="ti-card"><img src="${img(b.image, c.asset)}" alt="${esc(b.imageAlt)}" loading="lazy"></div></figure>
      <div class="ti-c">
        <h2 id="h-ti-${bi}">${esc(b.heading)}${b.headingAccent ? ` <em class="red">${esc(b.headingAccent)}</em>` : ''}</h2>
        ${b.text ? `<p class="ti-p">${inl(b.text)}</p>` : ''}
        ${list(b.steps).length ? `<ol class="ti-steps">
          ${list(b.steps).map((s, i) => (s.link ? `<li class="lk"><a href="${esc(s.link)}"><span class="n">${n2(i)}</span><span><b>${esc(s.title)}<i class="ar">${arrow}</i></b> ${esc(s.text)}</span></a></li>` : `<li><span class="n">${n2(i)}</span><span><b>${esc(s.title)}</b> ${esc(s.text)}</span></li>`)).join('\n          ')}
        </ol>` : ''}
        ${cta('ti-cta', b.ctaLink, b.ctaLabel)}
      </div>
    </div>
  </section>`,

  redteam: (b, c) => `<section class="s2" id="redteam" aria-labelledby="h-redteam">
    <div class="s2-pin">
      <div class="s2-text">
        <h2 id="h-redteam">${esc(b.heading)}${b.headingAccent ? ` <em class="red">${esc(b.headingAccent)}</em>` : ''}</h2>
        <p>${inl(b.text)}</p>
        ${cta('s2-cta', b.ctaLink, b.ctaLabel)}
        <ol class="s2-list">
          <i class="s2-bar" aria-hidden="true"></i><i class="s2-tip" aria-hidden="true"></i>
          ${list(b.steps).map((s, i) => `<li class="${i === 0 ? 'on' : 'next'}"><figure class="li-pic"><img src="${img(s.image, c.asset)}" alt="${esc(s.imageAlt)}" loading="lazy"></figure><h3>${pick(S.redteam.slice(1), i)}<span class="hl">${esc(s.title)}</span></h3><p>${inl(s.text)}</p></li>`).join('\n          ')}
        </ol>
      </div>
      <div class="s2-media">
        <div class="ring">
          <figure class="rcard" style="margin:0;opacity:1"><div class="rimg"><canvas class="pxs" role="img" aria-label="Bild zum aktiven Punkt"></canvas></div><div class="rglass"><span>Keep scrolling</span></div></figure>
        </div>
      </div>
    </div>
  </section>`,

  /* Ablauf ruhig: links fester Text, rechts Verlaufsvideo mit Glas-Karten, die beim Reinscrollen gestaffelt einblenden */
  ablauf: (b, c) => `<section class="ab" id="ablauf" aria-labelledby="h-ablauf">
    <div class="ab-text">
      <h2 id="h-ablauf" class="ab-h">${esc(b.heading)}${b.headingAccent ? ` <em class="red">${esc(b.headingAccent)}</em>` : ''}</h2>
      ${b.text ? `<p>${inl(b.text)}</p>` : ''}
      ${cta('ab-cta', b.ctaLink, b.ctaLabel)}
      ${list(b.logos).length ? `<ul class="why-logos ab-logos" aria-label="Zertifizierungen">${list(b.logos).map((l) => `<li><img src="${img(l.image, c.asset)}" alt="${esc(l.alt)}" style="height:${Number(l.height) || 32}px" loading="lazy"></li>`).join('')}</ul>` : ''}
    </div>
    <div class="ab-media">
      <div class="ab-bg" aria-hidden="true"><video disablepictureinpicture disableremoteplayback src="/img/verlauf-farbe.mp4" data-poster="/img/verlauf-farbe.jpg" muted loop playsinline preload="none"></video></div>
      <ol class="ab-list" style="--n:${list(b.steps).length || 3}">
        ${list(b.steps).map((s, i) => `<li class="ab-card" style="--i:${i}"><div class="ab-ci">${b.zaehlung === 'nummern' ? `<span class="ab-no">${i + 1}</span>` : `<span class="ab-ic">${S.ablauf[s.icon] || S.ablauf[['suche', 'liste', 'schutz', 'ueberwachen'][i % 4]]}</span>`}<h3>${esc(s.title)}</h3><p>${inl(s.text)}</p></div></li>`).join('\n        ')}
      </ol>
    </div>
  </section>`,

  warum: (b, c) => `<section class="rev${b.variante === 'einfarbig' ? ' rev-flat' : ''}${list(b.cards).length > 3 ? ' rev-many' : ''}" id="${esc(b.anchor || 'warum')}" aria-labelledby="h-warum">
    <div class="rev-in">
      ${b.variante === 'einfarbig' ? '' : `<div class="rev-bg" aria-hidden="true"><video disablepictureinpicture disableremoteplayback src="/img/verlauf-farbe.mp4" data-poster="/img/verlauf-farbe.jpg" muted loop playsinline preload="none"></video></div>`}
      <i class="rev-ln h t" aria-hidden="true"></i><i class="rev-ln h b" aria-hidden="true"></i><i class="rev-ln v l" aria-hidden="true"></i><i class="rev-ln v r" aria-hidden="true"></i>
      <div class="rev-c">
        <h2 id="h-warum" class="rev-h">${esc(b.heading)}</h2>
        <div class="why-grid">
      ${list(b.cards).map((k, i) => `${b.ohneLinks ? '<div class="why-card why-nl">' : `<a class="why-card" href="${esc(k.link || '#kontakt')}">`}${(k.icon && S.ablauf[k.icon] ? S.ablauf[k.icon].replace('<svg ', '<svg class="why-ic" ') : '') || pick(S.warum, i)}<p class="lab">${esc(k.label)}</p><p>${inl(k.text, { inLink: !b.ohneLinks })}</p>${b.ohneLinks ? '</div>' : '</a>'}`).join('\n      ')}
      <b hidden class="v" style="left:0"></b><b hidden class="v" style="left:33.333%"></b><b hidden class="v" style="left:66.666%"></b><b class="v" style="right:0"></b>
    </div>
        ${b.note ? `<p class="rev-note">${inl(b.note)}</p>` : ''}
      </div>
    </div>
  </section>`,

  services: (b, c) => `<section class="sv" id="services" aria-labelledby="h-sv">
    <div class="sv-top"><div class="sv-hd"><h2 id="h-sv"><span>${esc(b.line1)}</span> <span>${esc(b.line2)}</span></h2></div><p>${inl(b.intro)}</p></div>
    <ol class="sv-list" data-v="4">
      ${list(b.items).map((it, i) => {
        const vid = c.asset(it.video || '');
        const clip = vid.split('/').pop();
        return `<li class="sv-row"${it.anchor ? ` id="${esc(it.anchor)}"` : ''}><figure class="sv-ill" aria-hidden="true">${S.services[0]}</figure><div class="sv-vid" aria-hidden="true" data-clip="${esc(clip)}"><video muted loop playsinline disablepictureinpicture disableremoteplayback preload="none" data-poster="${img(it.poster, c.asset)}" src="${esc(vid)}"></video></div>
        <div class="sv-c"><p class="sv-n">${n2(i)}</p><h3>${esc(it.title)}</h3><p class="sv-txt">${inl(it.text)}</p></div>
        <div class="sv-side"><dl class="sv-m"><div><dt class="lab">${esc(it.label1)}</dt><dd>${esc(it.value1)}</dd></div><div><dt class="lab">${esc(it.label2)}</dt><dd>${esc(it.value2)}</dd></div></dl><a class="sv-go" href="${esc(it.link || '#kontakt')}" aria-label="${esc(it.title)} anfragen">${S.services[1]}</a></div></li>`;
      }).join('\n      ')}
    </ol>
  </section>`,

  // Globus: einmal pro Seite. Die äußere Hülle #gscroll ist die Scrollstrecke für die Drehung.
  globus: (b, c) => `<div id="gscroll"><section id="globe-section" aria-label="Unsere Kunden – rotierender Pixel-Globus">
  <h2 class="sr">${esc(b.srHeading)}</h2>
  <canvas id="globe" aria-hidden="true"></canvas>
  <div class="gbox" id="gbox" aria-hidden="true"></div>
  <div class="gcopy" id="gcopy">
    <h2><span>${esc(b.line1)}</span> <span>${esc(b.line2)}</span></h2>
    <p class="gx-sub">${esc(b.sub)}</p>
    <p>${inl(b.text)}</p>
    <div class="gx" id="branchen">${list(b.branches).map((x, i) => `<details name="branche" style="--i:${i + 1}"><summary><b>${esc(x.title)}</b><span>${esc(x.subtitle)}</span><i>${S.globus[0]}</i></summary><p>${inl(x.text)}</p></details>`).join('')}</div>
  </div>
  <canvas id="gfx" aria-hidden="true"></canvas>
  <div class="labels" id="glabels" aria-hidden="true"></div>
  <div class="gdrag" id="gdrag" aria-hidden="true" hidden></div>
  <div class="panel hidden" id="gpanel">
    <h2><span>Globus-Parameter</span><span>H</span></h2>
    <div class="row"><label for="gdensity">Dichte <b id="gv-density"></b></label><input id="gdensity" type="range" min="50" max="200" step="2" value="96"></div>
    <div class="row"><label for="gspeed">Rotation <b id="gv-speed"></b></label><input id="gspeed" type="range" min="0" max="20" step="0.5" value="4"></div>
    <div class="row"><label for="gmouse">Maus-Einfluss <b id="gv-mouse"></b></label><input id="gmouse" type="range" min="0" max="3" step="0.1" value="1"></div>
    <p class="hint">Taste H blendet das Panel aus.</p>
  </div>
</section></div>`,

  insights: (b, c) => {
    const n = b.all ? 999 : Math.max(1, Math.min(12, Number(b.count) || 6));   /* all: Blog-Übersicht zeigt alle */
    const posts = (c.posts || []).slice(0, n);
    const cards = posts.map((p) => `<article class="bl-card${p.alert ? ' is-alert' : ''}" data-cat="${esc(p.cat)}" data-date="${esc(p.iso)}"><a class="bl-hit" href="${esc(p.url)}" aria-label="${esc(p.title)}"></a><figure class="bl-img">${p.coverSvg || (p.cover ? `<img src="${esc(p.cover)}" alt="" loading="lazy" style="width:100%;height:100%;object-fit:cover">` : '')}${p.alert ? ALERT : ''}</figure><h3>${esc(p.title)}</h3><p class="bl-ex">${esc(p.excerpt)}</p><div class="bl-meta"><span>${esc(p.author)}</span><span>${esc(p.dateText)}</span></div></article>`).join('');
    return `<section class="bl" id="insights" aria-labelledby="h-bl">
    <div class="bl-hd"><div><h2 id="h-bl">${esc(b.heading)}</h2><p class="bl-k sub">${esc(b.kicker)}</p></div>${b.all ? '' : cta('bl-cta', '/blog/', b.ctaLabel)}</div>
    <div class="bl-bar">
      <div class="bl-tabs" role="tablist" aria-label="Kategorien"><button type="button" role="tab" data-f="alle" aria-selected="true"><span>Alle</span></button><button type="button" role="tab" data-f="warnung" aria-selected="false"><span>Warnungen</span></button><button type="button" role="tab" data-f="soc" aria-selected="false"><span>SOC</span></button><button type="button" role="tab" data-f="redteam" aria-selected="false"><span>Red Team</span></button><button type="button" role="tab" data-f="ot" aria-selected="false"><span>OT</span></button><button type="button" role="tab" data-f="compliance" aria-selected="false"><span>Compliance</span></button></div>
      <div class="bl-tools"><label class="bl-search"><span class="sr">Artikel durchsuchen</span><input type="search" placeholder="Suchen …" tabindex="-1"></label><button type="button" class="bl-ic" data-act="search" aria-label="Suche öffnen" aria-expanded="false">${S.insights[1]}</button></div>
    </div>
    <div class="bl-grid">${cards}</div>
    <p class="bl-empty" hidden>Keine Artikel gefunden.</p>
    ${b.all ? '' : `<p class="bl-more"><a class="tlink" href="/blog/">${esc(b.ctaLabel || 'Alle Beiträge ansehen')}</a></p>`}
  </section>`;
  },

  /* Wer testet: Personen mit eigenen Zertifikaten, darunter eine Leiste mit Zertifikaten und Kennzahlen */
  tester: (b, c, bi = 0) => `<section class="ts" id="${esc(b.anchor || 'team-tester')}" aria-labelledby="h-ts-${bi}">
    <div class="ts-hd"><h2 id="h-ts-${bi}">${esc(b.heading)}${b.headingAccent ? ` <em class="red">${esc(b.headingAccent)}</em>` : ''}</h2>${b.text ? `<p class="ts-lead">${inl(b.text)}</p>` : ''}</div>
    <ul class="ts-grid">${list(b.people).map((m) => `<li class="ts-p"><figure class="ts-img"><img src="${img(m.image, c.asset)}" alt="${esc(m.name)}" loading="lazy" width="320" height="320"></figure><h3>${esc(m.name)}</h3><p class="ts-role">${esc(m.role)}</p>${list(m.certs).length ? `<p class="ts-certs">${list(m.certs).map((z) => `<span class="lab">${esc(z)}</span>`).join('')}</p>` : ''}</li>`).join('')}</ul>
    ${list(b.bar).length ? `<ul class="ts-bar">${list(b.bar).map((z) => `<li>${esc(z)}</li>`).join('')}</ul>` : ''}
  </section>`,

  /* Vergleichstabelle: zwei Spalten, gleiche Zeilen, letzte Zeile hervorgehoben (z. B. Preis), Empfehlung darunter */
  vergleich: (b, c, bi = 0) => `<section class="vg" id="${esc(b.anchor || 'vergleich')}" aria-labelledby="h-vg-${bi}">
    <div class="vg-hd"><h2 id="h-vg-${bi}">${esc(b.heading)}${b.headingAccent ? ` <em class="red">${esc(b.headingAccent)}</em>` : ''}</h2>
      <div class="vg-side">${b.note ? `<p class="vg-note">${inl(b.note)}</p>` : ''}${cta('vg-cta', b.ctaLink, b.ctaLabel)}${b.small ? `<p class="vg-small">${inl(b.small)}</p>` : ''}</div></div>
    <table class="vg-t">
      <colgroup><col class="vg-cs"><col class="vg-cl"><col><col><col class="vg-cs"></colgroup>
      <thead><tr><td class="vg-sp" aria-hidden="true"></td><th scope="col"><span class="sr">${esc(b.labelHead || 'Merkmal')}</span></th><th scope="col">${esc(b.colA)}</th><th scope="col">${esc(b.colB)}</th><td class="vg-sp" aria-hidden="true"></td></tr></thead>
      <tbody>${list(b.rows).map((r, i, a) => `<tr${b.lastStrong !== false && i === a.length - 1 ? ' class="vg-hi"' : ''}><td class="vg-sp" aria-hidden="true"></td><th scope="row"><span class="lab">${esc(r.label)}</span></th><td>${inl(r.a)}</td><td>${inl(r.b)}</td><td class="vg-sp" aria-hidden="true"></td></tr>`).join('')}</tbody>
    </table>
  </section>`,

  /* Story: links Karten zum Durchscrollen, rechts kleben die Bilder und wechseln mit der aktiven Karte */
  /* Story: Karten scrollen normal durch; die Karte auf mittlerer Höhe wächst etwas, rechts klebt das Bild und wechselt per Pixel-Welle */
  story: (b, c, bi = 0) => { const st = list(b.steps); return `<section class="st" id="${esc(b.anchor || 'geschichte')}" aria-labelledby="h-st-${bi}">
    <div class="st-hd"><h2 id="h-st-${bi}">${esc(b.heading)}${b.headingAccent ? ` <em class="red">${esc(b.headingAccent)}</em>` : ''}</h2>${b.text ? `<p class="st-lead">${inl(b.text)}</p>` : ''}</div>
    <div class="st-grid">
      <ol class="st-list">${st.map((m, i) => `<li class="st-card${i ? '' : ' on'}" data-n="${i}"><figure class="st-mimg"><img src="${img(m.image, c.asset)}" alt="${esc(m.imageAlt)}" loading="lazy"></figure><p class="st-y"><span class="st-yb">${esc(m.label)}</span></p><div class="st-x"><div><h3>${esc(m.title)}</h3><p class="st-p">${inl(m.text)}</p></div></div></li>`).join('')}</ol>
      <div class="st-media" aria-hidden="true"><div class="st-frame">
        <i class="st-ln h t"></i><i class="st-ln h b"></i><i class="st-ln v l"></i><i class="st-ln v r"></i>
        <canvas class="st-cv" data-srcs="${esc(JSON.stringify(st.map((m) => img(m.image, c.asset))))}"></canvas>
      </div></div>
    </div>
  </section>`; },

  /* Textseite (Impressum, Datenschutz …): Raster wie ein Blogbeitrag, Hinweis als umrandete Box, Abschnitte mit Zwischentitel.
     Text: **fett**, [Link](url), Zeilenumbruch = neue Zeile, Leerzeile = neuer Absatz */
  text: (b, c, bi = 0) => { const para = (t) => String(t || '').trim().split(/\n\s*\n/).map((p) => `<p>${p.split('\n').map((l) => inl(l)).join('<br>')}</p>`).join('');
    const H = bi === 0 ? 'h1' : 'h2';
    return `<section class="tx" id="${esc(b.anchor || 'text')}" aria-labelledby="h-tx-${bi}"><div class="tx-in">
    <div class="tx-r tx-top"><${H} id="h-tx-${bi}">${esc(b.heading)}</${H}>${b.hinweis ? `<aside class="tx-note">${para(b.hinweis)}</aside>` : ''}</div>
    ${list(b.sections).map((x) => `<div class="tx-r">${x.title ? `<h2 class="tx-h">${esc(x.title)}</h2>` : ''}<div class="tx-b">${para(x.text)}</div></div>`).join('')}
  </div></section>`; },

  /* Liste mit Filter (z. B. offene Stellen): zwei Spalten, Zeilenlinien bis zum Rahmen, Filter nach Kategorie */
  liste: (b, c, bi = 0) => { const it = list(b.items), cats = [...new Set(it.map((x) => x.kategorie).filter(Boolean))];
    return `<section class="jb" id="${esc(b.anchor || 'liste')}" aria-labelledby="h-jb-${bi}">
    <div class="jb-hd"><h2 id="h-jb-${bi}">${esc(b.heading)}${b.headingAccent ? ` <em class="red">${esc(b.headingAccent)}</em>` : ''}</h2>${b.text ? `<p class="jb-lead">${inl(b.text)}</p>` : ''}</div>
    ${cats.length > 1 ? `<div class="jb-bar"><div class="bl-tabs jb-tabs" role="toolbar" aria-label="Filter">${[['alle', b.alleLabel || 'Alle', it.length], ...cats.map((k) => [k, k, it.filter((x) => x.kategorie === k).length])].map(([f, l, n], i) => `<button type="button" data-f="${esc(f)}" aria-pressed="${i ? 'false' : 'true'}"><span>${esc(l)}</span><sup>${n}</sup></button>`).join('')}</div></div>` : ''}
    <div class="jb-grid">${it.map((x, i) => `<article class="jb-card${i % 2 ? '' : ' l'}" data-cat="${esc(x.kategorie || '')}"><a class="jb-hit" href="${esc(x.link || '#')}" aria-label="${esc(x.title)}"></a><div class="jb-meta"><span class="jb-k">${x.icon && S.ablauf[x.icon] ? S.ablauf[x.icon].replace('<svg ', '<svg class="jb-ic" ') : ''}${esc(x.kategorie || '')}</span><span class="jb-m">${[x.ort, x.art].filter(Boolean).map((v, k) => `<span${k ? ' class="on"' : ''}>${esc(v)}</span>`).join('<i>/</i>')}</span></div><div class="jb-b"><h3>${esc(x.title)}</h3>${x.text ? `<p>${inl(x.text)}</p>` : ''}</div></article>`).join('')}</div>
    ${b.note ? `<p class="jb-note">${inl(b.note)}</p>` : ''}
  </section>`; },

  faq: (b, c) => `<section class="fq" id="faq" aria-labelledby="h-fq">
    <div class="fq-l"><h2 id="h-fq">${esc(b.heading)}</h2><div class="fq-box"><p class="fq-bs">${inl(b.boxText)}</p>${b.email ? `<a class="cta fq-cta" href="mailto:${esc(b.email)}"><b><span>${esc(b.email)}</span></b><i>${arrow}</i></a>` : ''}</div></div>
    <div class="fq-list">${list(b.items).map((it, i) => `<details name="faq"${i === 0 ? ' open' : ''}><summary><h3>${esc(it.question)}</h3><i>${S.faq[1]}</i></summary><p>${inl(it.answer)}</p></details>`).join('')}</div>
  </section>`,

  kontakt: (b, c) => `<section class="ct" id="kontakt" aria-labelledby="h-kontakt">
    <div class="ct-grid">
      <div class="ct-l">
        <div class="ct-hd"><h2 id="h-kontakt">${esc(b.heading)}</h2><p class="ct-sub">${esc(b.sub)}</p></div>
        <ul class="ct-opts">
          ${list(b.options).map((o) => `<li${o.hot ? ' class="hot"' : ''}><span class="lab">${esc(o.label)}</span>${o.link ? `<a href="${esc(o.link)}">${esc(o.value)}</a>` : `<span>${esc(o.value)}</span>`}</li>`).join('\n          ')}
        </ul>
      </div>
      <div class="ct-r">
        <div class="ct-bgv" aria-hidden="true"><video disablepictureinpicture disableremoteplayback src="/img/verlauf-farbe.mp4" data-poster="/img/verlauf-farbe.jpg" muted loop playsinline preload="none"></video>
          ${S.kontakt[0]}</div>
        <form class="ct-form" method="dialog" aria-live="polite" data-v="A"><span class="ct-box" aria-hidden="true"></span>
          <div class="ct-row">
            <label class="ct-f"><span class="lab">Name</span><input name="name" autocomplete="name" placeholder="Maria Huber" required></label>
            <label class="ct-f"><span class="lab">Geschäftliche E-Mail</span><input type="email" name="email" autocomplete="email" placeholder="m.huber@firma.at" required></label>
          </div>
          <div class="ct-row">
            <label class="ct-f"><span class="lab">Unternehmen</span><input name="company" autocomplete="organization" placeholder="Muster GmbH" required></label>
            <label class="ct-f"><span class="lab">Ihre Rolle</span><input name="role" autocomplete="organization-title" placeholder="z. B. IT-Leitung, CISO"></label>
          </div>
          <label class="ct-f"><span class="lab">Worum geht es?</span><span class="ct-sel"><select name="topic" required><option value="" disabled selected>Thema wählen</option>${list(b.topics).map((t) => `<option>${esc(t)}</option>`).join('')}</select>${S.kontakt[1]}</span></label>
          <label class="ct-f"><span class="lab">Nachricht <em>optional</em></span><textarea name="message" rows="3" placeholder="Systeme, Zeitrahmen, offene Fragen …"></textarea></label>
          <button class="cta ct-send" type="submit"><b><span>${esc(b.sendLabel || 'Anfrage absenden')}</span></b><i>${arrow}</i></button>
          <p class="ct-legal">${inl(b.legal).replace(/<a class="tlink" /g, '<a ')}</p>
        </form>
      </div>
    </div>
  </section>`,
};

export const homeBlockTypes = Object.keys(R);

/**
 * Rendert die Startseiten-Blöcke zu HTML.
 * ctx.posts → Beiträge für „Insights“, ctx.asset(path) → Bild-/Video-URL (Vorschau: frisch hochgeladene Dateien).
 */
export function renderHome(blocks = [], ctx = {}) {
  const c = { asset: (s) => s, posts: [], ...ctx };
  let globe = false;
  return list(blocks).map((b, i) => {
    const r = R[b?.type];
    if (!r) return '';
    if (b.type === 'globus') { if (globe) return ''; globe = true; }   // Globus nur einmal pro Seite
    const theme = b.theme === 'hell' || b.theme === 'dunkel' ? b.theme : defaultTheme[b.type];
    // erstes Tag des Blocks mit Position, Typ und Farbe markieren
    return r(b, c, i).replace(/^<(section|div)\b/, `<$1 data-bi="${i}" data-block="${b.type}" data-theme="${theme}"`);
  }).join('\n');
}
