'use strict';

const { esc, join } = require('./html');

function renderSponsor(data) {
  const { site, sponsors } = data;
  const { confirmed, needs, recognition } = sponsors;
  const kinds = { financial: 'Financial support', 'in-kind': 'In-kind support', mentorship: 'Technical mentorship' };

  return `<section class="hero hero-compact" aria-labelledby="sponsor-title">
  <div class="wrap">
    <p class="eyebrow">Metal2Humanoid · Sponsorship</p>
    <h1 id="sponsor-title" class="hero-title hero-title-long">${esc(sponsors.headline)}</h1>
    <p class="hero-lede">${esc(sponsors.lede)}</p>
    <p>${esc(sponsors.contactPrompt)}</p>
    <a class="button button-primary" href="#contact">Contact the course team</a>
  </div>
</section>

<section class="section" id="needs" aria-labelledby="needs-title">
  <div class="wrap">
    <h2 id="needs-title">${esc(needs.title)}</h2>
    <p>${esc(needs.intro)}</p>
    <ul class="needs">
      ${join(needs.items, (n) => `<li><h3>${esc(n.title)}</h3><p>${esc(n.text)}</p></li>`)}
    </ul>
    <p><a href="${esc(site.links.coursePlanPdf)}" download>Download the January course plan (PDF)</a></p>
  </div>
</section>

<section class="section" id="where" aria-labelledby="where-title">
  <div class="wrap">
    <h2 id="where-title">What the teams will do with your support</h2>
    <p>${esc(sponsors.januaryWork)}</p>
    <p>Explore the <a href="index.html#progress">builds and demos</a> or browse the <a href="index.html#materials">course notes and code</a>.</p>
  </div>
</section>

<section class="section" id="benefits" aria-labelledby="benefits-title">
  <div class="wrap">
    <h2 id="benefits-title">${esc(recognition.title)}</h2>
    <p>${esc(recognition.text)}</p>
  </div>
</section>

<section class="section" id="sponsors" aria-labelledby="sponsors-title">
  <div class="wrap">
    <h2 id="sponsors-title">Current sponsors</h2>
    ${confirmed.length
      ? `<ul class="sponsor-list">${join(confirmed, (s) => `<li class="sponsor">
        ${s.logo ? `<img src="${esc(s.logo)}" alt="" loading="lazy" width="200" height="80">` : ''}
        <p class="sponsor-name">${s.url ? `<a href="${esc(s.url)}" rel="sponsored noopener">${esc(s.name)}</a>` : esc(s.name)}</p>
        <p class="muted small">${esc(kinds[s.kind] || s.kind)}${s.note ? ` · ${esc(s.note)}` : ''}</p>
      </li>`)}</ul>`
      : `<p>${esc(sponsors.noSponsorsNote)}</p>`}
    <p>${esc(sponsors.facultyNote)} <a href="index.html#team">Meet the course team</a>.</p>
  </div>
</section>`;
}

function renderNotFound(data) {
  const home = (data.site.basePath || '').replace(/\/$/, '') + '/index.html';
  return `<section class="section" aria-labelledby="nf-title">
  <div class="wrap">
    <h1 id="nf-title">Page not found</h1>
    <p>The address may have changed. Visit the <a href="${esc(home)}#overview">project overview</a>, find the <a href="${esc(home)}#january">January offering</a>, or browse the <a href="${esc(home)}#materials">notes and code</a>.</p>
  </div>
</section>`;
}

module.exports = { renderSponsor, renderNotFound };
