// Builds work/<slug>.html for each case study from case-studies.data.mjs.
// Run from the portfolio folder: node tools/build-case-studies.mjs
import { writeFileSync, existsSync } from 'node:fs';
import { studies } from './case-studies.data.mjs';

const RESUME = 'https://drive.google.com/file/d/1IwrvoKUhDebpsXB_zd5gsQEDugfsu11B/view?usp=sharing';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// *word* -> red accent, **word** -> bold
const md = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<span class="red">$1</span>');
const plain = (s) => esc(s.replace(/\*/g, ''));
const pad = (n) => String(n).padStart(2, '0');
const STAR = '<img class="star" src="../assets/star.svg" alt="" aria-hidden="true">';

// Splits a title into words, giving each word its own *accent* so groups can be split safely.
const words = (title) => title.replace(/\*([^*]+)\*/g, (m, g) => g.split(" ").map((w) => "*" + w + "*").join(" ")).split(" ");
// The star sits glued to the last word so it never wraps onto a line of its own.
function heading(tag, title, cls) {
  const w = words(title); const last = w.pop();
  return `<${tag} class="${cls}">${w.map(md).join(" ")} <span class="nw">${md(last)}${STAR}</span></${tag}>`;
}

function block(b) {
  if (b.p) return `<p class="cs-p" data-reveal>${md(b.p)}</p>`;
  const label = b.label ? `<p class="cs-label">${esc(b.label)}</p>` : '';
  if (b.list) {
    return `<div class="cs-block" data-reveal>${label}<ol class="cs-list${b.compact ? ' cs-list--compact' : ''}">${b.list
      .map((t, i) => `<li><span class="cs-list__n">${pad(i + 1)}</span><span>${md(t)}</span></li>`).join('')}</ol></div>`;
  }
  if (b.tags) {
    return `<div class="cs-block" data-reveal>${label}<ul class="cs-tags">${b.tags.map((t) => `<li>${md(t)}</li>`).join('')}</ul></div>`;
  }
  if (b.chain) {
    return `<div class="cs-block" data-reveal>${label}<ol class="cs-chain">${b.chain
      .map((t) => `<li>${md(t)}</li>`).join('<li class="cs-chain__arrow" aria-hidden="true"></li>')}</ol></div>`;
  }
  if (b.quote) {
    return `<figure class="cs-block cs-quote" data-reveal>${label}<blockquote>${md(b.quote)}</blockquote></figure>`;
  }
  if (b.stats) {
    return `<div class="cs-stats" data-reveal>${b.stats
      .map(([k, t]) => `<div class="cs-stat"><p class="cs-stat__k">${esc(k)}</p><p class="cs-stat__t">${md(t)}</p></div>`).join('')}</div>`;
  }
  if (b.cols) {
    return `<div class="cs-cols" data-reveal>${b.cols
      .map((c) => `<div><p class="cs-label">${esc(c.h)}</p><ul class="cs-bullets">${c.items.map((t) => `<li>${md(t)}</li>`).join('')}</ul></div>`).join('')}</div>`;
  }
  if (b.compare) {
    return `<div class="cs-compare" data-reveal>${b.compare
      .map((c, i) => `<div class="cs-compare__side${i ? ' is-to' : ''}"><p class="cs-label">${esc(c.h)}</p><p class="cs-compare__body">${c.steps.map(md).join(' <span class="cs-compare__arrow">\u2192</span> ')}</p></div>`)
      .join('<div class="cs-compare__mid" aria-hidden="true"></div>')}</div>`;
  }
  if (b.cards) {
    return `<div class="cs-cards${b.tight ? ' cs-cards--tight' : ''}">${b.cards
      .map((c, i) => `<article class="cs-card" data-reveal style="--i:${i}"><span class="cs-card__n">${pad(i + 1)}</span><h3 class="cs-card__t">${md(c.t)}</h3>${c.b.map((t) => `<p>${md(t)}</p>`).join('')}</article>`).join('')}</div>`;
  }
  throw new Error('Unknown block ' + JSON.stringify(b));
}

function section(s, i) {
  return `
  <section class="cs-sec${s.wide ? ' cs-sec--wide' : ''}${i % 2 ? ' cs-sec--alt' : ''}">
    <header class="cs-sec__head" data-reveal>
      <p class="cs-eyebrow"><span>${pad(i + 1)}</span>${esc(s.eyebrow)}</p>
      ${heading('h2', s.title, 'cs-h2')}
    </header>
    <div class="cs-sec__body">
      ${s.blocks.map(block).join('\n      ')}
    </div>
  </section>`;
}

function flow(st, f, i) {
  const phones = f.caps.map((cap, j) => {
    const src = `../assets/work/${st.slug}/${pad(f.slide)}-${j + 1}.jpg`;
    if (!existsSync(new URL(`../assets/work/${st.slug}/${pad(f.slide)}-${j + 1}.jpg`, import.meta.url))) throw new Error('Missing ' + src);
    return `<figure class="cs-phone" data-reveal style="--i:${j}"><img src="${src}" alt="${esc(st.plain)}: ${esc(cap)} screen" width="520" height="1078" loading="lazy" decoding="async"><figcaption><span>${pad(j + 1)}</span>${esc(cap)}</figcaption></figure>`;
  }).join('\n        ');
  return `
    <article class="cs-flow">
      <header class="cs-flow__head" data-reveal>
        <span class="cs-flow__n">${pad(i + 1)}</span>
        <h3 class="cs-flow__t">${md(f.title)}</h3>
        ${f.note ? `<p class="cs-flow__note">${md(f.note)}</p>` : ''}
      </header>
      <div class="cs-phones" tabindex="0" aria-label="${esc(plain(f.title))} screens">
        ${phones}
      </div>
    </article>`;
}

function page(st, idx) {
  const next = studies[(idx + 1) % studies.length];
  const o = st.outcome;
  const nSec = st.sections.length;
  const takeaway = o.takeaway ? `
    <div class="cs-takeaway" data-reveal>
      ${heading('h3', o.takeaway.title, 'cs-h2 cs-h2--sm')}
      ${o.takeaway.p ? `<p class="cs-p">${md(o.takeaway.p)}</p>` : ''}
      ${o.takeaway.quotes.map((q, i) => `<figure class="cs-quote${i ? '' : ' cs-quote--mute'}"><blockquote>${md(q)}</blockquote></figure>`).join('\n      ')}
    </div>` : '';
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(st.plain)} \u2014 Case study \u00b7 Sulai</title>
<meta name="description" content="${esc(st.plain)}: ${esc(st.sub)}">
<meta name="theme-color" content="#0b0b0b">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Anton&family=Manrope:wght@400;500;600;800&display=swap" rel="stylesheet">
<link rel="preload" as="image" href="../assets/work/${st.slug}/hero.jpg">
<link rel="stylesheet" href="case.css">
<script>if (!matchMedia('(prefers-reduced-motion: reduce)').matches) document.documentElement.classList.add('motion');</script>
</head>
<body>
  <nav class="cs-nav">
    <a class="cs-nav__logo" href="../index.html" aria-label="Home"><img src="../assets/logo.svg" alt="Sulai logo"></a>
    <a class="cs-nav__back" href="../index.html#work"><span aria-hidden="true">\u2190</span> ALL WORK</a>
    <a class="cs-nav__cta" href="mailto:sulaimansulai01@gmail.com">LET\u2019S TALK <span aria-hidden="true">\u2197</span></a>
  </nav>

  <header class="cs-hero">
    <p class="cs-hero__ghost" aria-hidden="true">${plain(st.title)}</p>
    <div class="cs-hero__text">
      <p class="cs-hero__eyebrow"><span>${st.num}</span><i></i>CASE STUDY \u00b7 AIRLEARN</p>
      <h1 class="cs-hero__title">${words(st.title).map((w, i, a) => `<span class="cs-hero__word" style="--i:${i}">${md(w)}${i === a.length - 1 ? STAR : ''}</span>`).join(' ')}</h1>
      <p class="cs-hero__sub">${esc(st.sub)}</p>
    </div>
    <div class="cs-hero__phone">
      <img src="../assets/work/${st.slug}/hero.jpg" alt="${esc(st.plain)} app screen" width="760" height="1583" fetchpriority="high" decoding="async">
    </div>
    <dl class="cs-hero__metrics">
      ${st.metrics.map(([k, t], i) => `<div style="--i:${i}"><dt>${esc(k)}</dt><dd>${esc(t)}</dd></div>`).join('\n      ')}
    </dl>
  </header>

  <main>
${st.sections.map(section).join('\n')}

  <section class="cs-sec cs-sec--wide cs-sec--flows${nSec % 2 ? ' cs-sec--alt' : ''}" id="flows">
    <header class="cs-sec__head" data-reveal>
      <p class="cs-eyebrow"><span>${pad(nSec + 1)}</span>Final solution</p>
      ${heading('h2', 'Design *flows*', 'cs-h2')}
    </header>
    ${st.flows.map((f, i) => flow(st, f, i)).join('\n')}
  </section>

  <section class="cs-sec cs-sec--wide cs-sec--outcome${(nSec + 1) % 2 ? ' cs-sec--alt' : ''}">
    <header class="cs-sec__head" data-reveal>
      <p class="cs-eyebrow"><span>${pad(nSec + 2)}</span>Business outcomes</p>
      ${heading('h2', 'Key *impacts* & metrics', 'cs-h2')}
      <p class="cs-p">${md(o.lead)}</p>
    </header>
    <div class="cs-metrics">
      ${o.metrics.map(([k, t], i) => `<div class="cs-metric" data-reveal style="--i:${i}"><p class="cs-metric__k">${esc(k)}</p><p class="cs-metric__t">${esc(t)}</p></div>`).join('\n      ')}
    </div>${takeaway}
  </section>
  </main>

  <a class="cs-next" href="${next.slug}.html">
    <p class="cs-next__label">NEXT CASE STUDY \u00b7 ${next.num}</p>
    <p class="cs-next__title"><span>${md(next.title)}</span><span class="cs-next__arrow" aria-hidden="true">\u2197</span></p>
  </a>

  <footer class="cs-foot">
    <a href="https://www.linkedin.com/in/mdsulai/" target="_blank" rel="noopener">LINKEDIN \u2197</a>
    <a href="https://dribbble.com/mdsulai" target="_blank" rel="noopener">DRIBBBLE \u2197</a>
    <a href="https://www.behance.net/sulaimansu5f9d" target="_blank" rel="noopener">BEHANCE \u2197</a>
    <a href="${RESUME}" target="_blank" rel="noopener">RESUME \u2197</a>
  </footer>

<script src="case.js" defer></script>
</body>
</html>
`;
}

studies.forEach((st, i) => {
  writeFileSync(new URL(`../work/${st.slug}.html`, import.meta.url), page(st, i));
  console.log('built work/' + st.slug + '.html');
});
