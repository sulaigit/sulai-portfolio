// Builds work/<slug>.html for each case study from case-studies.data.mjs.
// Every section follows the matching slide template from the Figma case-study decks.
// Run from the portfolio folder: node tools/build-case-studies.mjs
import { writeFileSync, existsSync } from 'node:fs';
import { studies } from './case-studies.data.mjs';

const RESUME = 'https://drive.google.com/file/d/1IwrvoKUhDebpsXB_zd5gsQEDugfsu11B/view?usp=sharing';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// *word* -> red, **word** -> bold, newline -> <br>
const md = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<span class="red">$1</span>').replace(/\n/g, '<br>');
const plain = (s) => esc(s.replace(/\*/g, ''));
const pad = (n) => String(n).padStart(2, '0');
// Figures as on the slides: units set small ("84.4 %", "+3.6 PP").
const fig = (k) => esc(k).replace(/\s?%/g, '<small>%</small>').replace(/\s?pp\b/g, '<small>PP</small>');
const STAR = '<img class="star" src="../assets/star.svg" alt="" aria-hidden="true">';

// Splits a title into words, giving each word its own *accent* so the last word can be held with the star.
const words = (t) => t.replace(/\*([^*]+)\*/g, (m, g) => g.split(' ').map((w) => '*' + w + '*').join(' ')).split(' ');
function title(tag, t, cls) {
  const w = words(t); const last = w.pop();
  return `<${tag} class="${cls}">${w.map(md).join(' ')} <span class="nw">${md(last)}${STAR}</span></${tag}>`;
}
const label = (b) => (b.label ? `<p class="sl-label${b.red ? ' is-red' : ''}">${esc(b.label)}</p>` : '');
const arrow = '<span class="sl-arrow" aria-hidden="true"></span>';

function block(b) {
  if (b.p) return `<p class="sl-p" data-reveal>${md(b.p)}</p>`;
  if (b.bullets) {
    return `<div data-reveal>${label(b)}<ul class="sl-bullets" style="--cols:${b.cols || 3}">${b.bullets.map((t) => `<li>${md(t)}</li>`).join('')}</ul></div>`;
  }
  if (b.boxes) {
    return `<ol class="sl-boxes">${b.boxes.map((t, i) => `<li data-reveal style="--i:${i}"><span class="sl-num is-red">${pad(i + 1)}</span><p>${md(t)}</p></li>`).join('')}</ol>`;
  }
  if (b.cells) {
    return `<div data-reveal>${label(b)}<ol class="sl-cells${b.boxed ? ' is-boxed' : ''}" style="--cols:${b.cols || 3}">${b.cells
      .map((t, i) => `<li><span class="sl-num">${pad(i + 1)}</span><p>${md(t)}</p></li>`).join('')}</ol></div>`;
  }
  if (b.steps) {
    return `<div data-reveal>${label(b)}<ol class="sl-steps">${b.steps.map((t) => `<li>${md(t)}</li>`).join(`<li class="sl-steps__arrow">${arrow}</li>`)}</ol></div>`;
  }
  if (b.bar) {
    return `<div data-reveal>${label(b)}<ol class="sl-bar${b.outline ? ' is-outline' : ''}">${b.bar.map((t) => `<li>${md(t)}</li>`).join(`<li class="sl-bar__arrow">${arrow}</li>`)}</ol></div>`;
  }
  if (b.callout) {
    return `<div data-reveal>${label(b)}<figure class="sl-callout${b.plain ? ' is-plain' : ''}">${b.chip ? `<span class="sl-chip">${esc(b.chip)}</span>` : ''}<blockquote>${md(b.callout)}</blockquote>${b.sub ? `<p class="sl-callout__sub">${md(b.sub)}</p>` : ''}</figure></div>`;
  }
  if (b.results) {
    return `<div data-reveal>${label(b)}<div class="sl-results">${b.results.map(([k, t]) => `<div><p class="sl-fig">${fig(k)}</p><p>${md(t)}</p></div>`).join('')}</div></div>`;
  }
  if (b.tested) {
    return `<div class="sl-tested" data-reveal>${b.tested.map((c) => `<div><h3 class="sl-tested__h">${esc(c.h)}</h3><ul class="sl-dash">${c.items.map((t) => `<li>${md(t)}</li>`).join('')}</ul></div>`).join('')}</div>`;
  }
  if (b.compare) {
    const mid = b.word ? `<span class="sl-compare__word">${esc(b.word)}</span>` : arrow;
    return `<div data-reveal>${label(b)}<div class="sl-compare${b.word ? ' is-named' : ''}">${b.compare
      .map((c) => `<div class="sl-compare__box"><p class="sl-compare__h">${esc(c.h)}</p><p class="sl-compare__t">${md(c.t)}</p></div>`).join(`<div class="sl-compare__mid">${mid}</div>`)}</div></div>`;
  }
  if (b.cards) {
    return `<div class="sl-cards${b.stack ? ' is-stack' : ''}${b.red ? ' is-red' : ''}">${b.cards.map((c, i) => {
      const body = b.dash || (b.stack && !b.red) || c.b.length > 2
        ? `<ul class="sl-dash">${c.b.map((t) => `<li>${md(t)}</li>`).join('')}</ul>`
        : c.b.map((t) => `<p>${md(t)}</p>`).join('');
      return `<article class="sl-card" data-reveal style="--i:${i}">${b.tags ? `<p class="sl-card__tag">Decision ${i + 1}</p>` : ''}<span class="sl-card__n">${pad(i + 1)}</span><h3 class="sl-card__t">${md(c.t)}</h3>${body}${c.end ? `<p class="sl-card__end">${md(c.end)}</p>` : ''}</article>`;
    }).join('')}</div>`;
  }
  throw new Error('Unknown block ' + JSON.stringify(b));
}

function head(eyebrow, t, opts = {}) {
  return `<header class="sl-head" data-reveal>
      <p class="sl-eyebrow">${esc(eyebrow)}</p>
      ${title('h2', t, 'sl-title' + (opts.big ? ' is-big' : ''))}
    </header>`;
}

function section(s) {
  const cls = ['sl', s.layout ? 'sl--' + s.layout : '', s.narrow ? 'sl--narrow' : ''].filter(Boolean).join(' ');
  if (s.layout === 'split') {
    return `
  <section class="${cls}">
    <div class="sl-split__l">
      ${head(s.eyebrow, s.title)}
      ${s.left.map(block).join('\n      ')}
    </div>
    <div class="sl-split__r">
      ${s.right.map(block).join('\n      ')}
    </div>
  </section>`;
  }
  return `
  <section class="${cls}">
    ${head(s.eyebrow, s.title, s)}
    ${s.blocks.map(block).join('\n    ')}
  </section>`;
}

function flow(st, f) {
  const phones = f.caps.map((cap, j) => {
    const file = `${pad(f.slide)}-${j + 1}.jpg`;
    if (!existsSync(new URL(`../assets/work/${st.slug}/${file}`, import.meta.url))) throw new Error('Missing ' + st.slug + '/' + file);
    return `<figure class="sl-phone" data-reveal style="--i:${j}"><figcaption>${esc(cap)}</figcaption><img src="../assets/work/${st.slug}/${file}" alt="${esc(st.plain)}: ${esc(cap)} screen" width="520" height="1078" loading="lazy" decoding="async"></figure>`;
  }).join('\n      ');
  return `
  <section class="sl sl--flow">
    ${head('Final solutions - design flow', f.title)}
    <div class="sl-phones" data-count="${f.caps.length}" tabindex="0" aria-label="${esc(plain(f.title))} screens">
      ${phones}
    </div>
  </section>`;
}

function metrics(list, cls) {
  return `<div class="${cls}">${list.map(([k, t], i) => `<div data-reveal style="--i:${i}"><p class="sl-fig">${fig(k)}</p><p>${esc(t)}</p></div>`).join('')}</div>`;
}

function page(st, idx) {
  const next = studies[(idx + 1) % studies.length];
  const o = st.outcome; const tk = o.takeaway;
  const takeaway = tk ? `
  <section class="sl sl--takeaway">
    ${head(tk.eyebrow, tk.title, { big: true })}
    ${tk.p ? `<p class="sl-p" data-reveal>${md(tk.p)}</p>` : ''}
    ${tk.quotes.map(([l, q], i) => `<div data-reveal>${l ? `<p class="sl-label is-red">${esc(l)}</p>` : ''}<figure class="sl-callout is-plain${tk.quotes.length > 1 && i === 0 ? ' is-grey' : ''}"><blockquote>${md(q)}</blockquote></figure></div>`).join('\n    ')}
    ${tk.after ? `<p class="sl-p" data-reveal>${md(tk.after)}</p>` : ''}
  </section>` : '';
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

  <header class="sl sl--hero">
    <p class="sl-hero__ghost" aria-hidden="true">${plain(st.title)}</p>
    <div class="sl-hero__text">
      <p class="sl-hero__eyebrow"><span>${st.num}</span><i></i>CASE STUDY</p>
      <h1 class="sl-hero__title">${words(st.title).map((w, i, a) => `<span class="sl-hero__word" style="--i:${i}">${md(w)}${i === a.length - 1 ? STAR : ''}</span>`).join(' ')}</h1>
      <p class="sl-hero__sub">${esc(st.sub)}</p>
      ${metrics(st.metrics, 'sl-metrics is-hero')}
    </div>
    <div class="sl-hero__phone">
      <img src="../assets/work/${st.slug}/hero.jpg" alt="${esc(st.plain)} app screen" width="760" height="1583" fetchpriority="high" decoding="async">
    </div>
  </header>

  <main>
${st.sections.map(section).join('\n')}
${st.flows.map((f) => flow(st, f)).join('\n')}

  <section class="sl sl--outcome">
    ${head('Business outcomes', 'Key *impacts* & metrics', { big: true })}
    <p class="sl-p" data-reveal>${md(o.lead)}</p>
    ${metrics(o.metrics, 'sl-metrics')}
  </section>
${takeaway}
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
  let k = 1; // number the sections so each can be linked to (#s1, #s2, ...)
  writeFileSync(new URL(`../work/${st.slug}.html`, import.meta.url), page(st, i).replace(/<section class="sl/g, () => `<section id="s${k++}" class="sl`));
  console.log('built work/' + st.slug + '.html');
});
