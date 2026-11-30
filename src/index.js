'use strict';

const { esc, fmtDate, join, linkAttrs } = require('./html');
const { renderTeam } = require('./team');

function link(url, text, attributes) {
  return `<a ${linkAttrs(url, attributes)}>${esc(text)}</a>`;
}

function renderNavigation() {
  return `<nav class="offering-nav" aria-label="Course views">
    <div class="offering-switch"><a href="#overview">Overview</a><a href="#january">Jan ’27 MIT</a></div>
    <span class="offering-note">More locations planned</span>
  </nav>`;
}

function renderOverview(site) {
  const { courseRepo, discord } = site.links;
  return `<section class="course-panel course-overview" id="overview" aria-labelledby="overview-title">
    <p class="course-eyebrow">Independent community course</p>
    <h1 id="overview-title" tabindex="-1">From actuators to humanoids</h1>
    <p>Teams build on individual actuator designs to assemble a shared humanoid. They develop robot skills in simulation and test how joints move together on hardware.</p>
    <ul class="community-paths" aria-label="Ways to participate">
      <li><h2>Join a course</h2>${link('#january', 'View Jan ’27 MIT')}<p>Other locations planned</p></li>
      <li><h2>Adapt or run a course</h2>
        <p>Use the teaching notes with a university, hobby group, online community, or company hackathon.</p>
        <div class="course-links">${link(courseRepo + '/tree/main/material/notes', 'Read the teaching notes')} ${link(discord, 'Coordinate with the organizers')}</div></li>
      <li id="hbrn"><h2 id="hbrn-title">Find people to build with</h2>
        <p>Meet independent builders, share a project, or find a collaborator outside a course.</p>
        ${link(discord, 'Meet builders on HBRN Discord')}</li>
      <li><h2>Build or modify the hardware</h2><p>Parts kit not yet available.</p>
        ${link(courseRepo + '/tree/main/embodiments', 'Robot models for simulation')}</li>
    </ul>
  </section>`;
}

function renderOpenSignup(course, apply, timezone) {
  const cutoff = new Date(Date.parse(apply.closesAt) - 60000);
  const format = (options) => new Intl.DateTimeFormat('en-US', { timeZone: timezone, ...options }).format(cutoff);
  const date = format({ weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' });
  const time = format({ hour: 'numeric', minute: '2-digit', hour12: true }).toLowerCase();
  return `<p class="course-eligible" data-signup-open hidden>${esc(course.eligibility)}</p>
    <div class="signup-actions" data-signup-open hidden>
      ${link(apply.url, apply.buttonLabel, 'class="course-apply"')}
      <p class="course-deadline">Apply by <time datetime="${esc(cutoff.toISOString())}">${esc(date)}, at ${esc(time)}</time>.</p>
    </div>
    <noscript><p class="signup-fallback">${link(apply.url, 'Check application status')} · ${link('#iap-2027-weekly-hours', 'View the January schedule')}</p></noscript>`;
}

function renderSignup(course, apply, timezone) {
  const closed = `<div class="signup-closed" data-signup-closed${apply.enabled ? ' hidden' : ''}>
      <p>Applications for IAP 2027 are closed.</p>${link('#iap-2027-weekly-hours', 'View the January schedule')}</div>`;
  return `<div class="course-signup" data-closes-at="${esc(apply.closesAt)}" data-enabled="${apply.enabled === true}">
    <p class="course-eligible" data-signup-closed>This offering is for current MIT students with basic programming experience. No prior hardware experience required.</p>
    ${apply.enabled ? renderOpenSignup(course, apply, timezone) : ''}
    ${closed}
    ${link('#overview', 'Other ways to take part', 'class="participate-link"')}
  </div>`;
}

function renderFacts(course, schedule) {
  return `<section id="schedule" class="course-facts" aria-labelledby="facts-title">
    <h2 id="facts-title">At a glance</h2>
    <dl class="offering-facts">${join(course.facts, (fact) =>
      `<div><dt>${esc(fact.label)}</dt><dd>${esc(fact.value)}</dd></div>`)}</dl>
    <section class="weekly-hours" id="schedule-title" aria-labelledby="iap-2027-weekly-hours">
      <h3 id="iap-2027-weekly-hours" tabindex="-1">Weekly hours</h3>
      <dl>${join(schedule.meetings, (meeting) => `<div><dt>${esc(meeting.kind)}</dt><dd>${[meeting.when, meeting.range, meeting.optional].filter(Boolean).map(line => `<span>${esc(line)}</span>`).join('')}</dd></div>`)}</dl>
      <p>${esc(schedule.commitment)}</p>
    </section>
  </section>`;
}

function mediaTag(media, className, description) {
  if (!media) return '';
  const dimensions = `width="${esc(media.width)}" height="${esc(media.height)}"`;
  if (media.type === 'video') {
    return `<video class="${className}" ${dimensions} controls playsinline preload="none" poster="${esc(media.poster)}" aria-label="${esc(media.alt)}"${description ? ` aria-describedby="${description}"` : ''}>
      <source src="${esc(media.src)}" type="video/mp4">${link(media.src, 'Download the video')}</video>`;
  }
  return `<img class="${className}" src="${esc(media.src)}" alt="${esc(media.alt)}" ${dimensions} loading="lazy" decoding="async">`;
}

function exerciseLink(assignment) {
  const notebook = assignment?.materials?.notebook;
  if (!notebook) return '';
  return link(notebook, assignment.notebookLabel || assignment.title, 'class="week-exercise"');
}

function renderWeekGuide(schedule, planPdf) {
  const weeks = join(schedule.weeks, (week) => `<details id="week-${week.number}"${week.number === 1 ? ' open' : ''}>
      <summary id="week-${week.number}-title">Week ${week.number} · ${esc(week.title)}</summary>
      <ul role="list" class="guide-days">${join(week.sessions, (day) =>
        `<li><time datetime="${esc(day.date)}">${esc(fmtDate(day.date))}</time><span class="guide-dash" aria-hidden="true">—</span><span>${esc(day.title)}</span></li>`)}</ul>
      ${exerciseLink(week.assignment)}
    </details>`);
  return `<section id="learn" class="course-guide" aria-labelledby="learn-title">
    <header>
      <h2 id="learn-title">What you’ll build</h2>
      <nav class="course-links guide-links" aria-label="Course resources">
        ${link(planPdf, 'Course plan (PDF)')} ${link('#materials', 'Notes & code')} ${link('#progress', 'Builds & demos')}
      </nav>
    </header>
    <div class="guide-weeks">${weeks}</div>
  </section>`;
}

function renderJanuary(data) {
  const { course, schedule, site } = data;
  const walking = course.walkingVideo;
  return `<section class="course-panel" id="january" aria-labelledby="hero-title">
    <div class="course-hero">
      <div class="course-hero-copy">
        <p class="course-eyebrow">${esc(course.term)}</p>
        <h1 id="hero-title" tabindex="-1">${esc(course.headline)}</h1>
        <p class="course-intro">${esc(course.intro)}</p>
        ${renderSignup(course, site.apply || { enabled: false }, schedule.timezone)}
        ${renderFacts(course, schedule)}
      </div>
      ${walking ? `<figure class="walking-figure">
        ${mediaTag(walking, 'walking-video', 'walking-credit')}
        <figcaption id="walking-credit"><strong>${esc(walking.title)}</strong>
          <span>${esc(walking.courseNote)}</span>
          <span>${link(walking.src, 'Simulation video')} by ${esc(walking.creator)}. Model by ${esc(walking.modelCreator)} (${link(walking.modelLicenseUrl, walking.modelLicense)}).</span>
        </figcaption>
      </figure>` : ''}
    </div>
    ${renderWeekGuide(schedule, site.links.coursePlanPdf)}
  </section>`;
}

function renderMaterials({ materials }) {
  const groups = materials.groups.map(group => {
    const items = group.items.filter(item => item.url);
    if (!items.length) return '';
    return `<section class="resource-group"><h2>${esc(group.title)}</h2><ul>${join(items, item =>
      `<li>${link(item.url, item.title, item.download ? 'download' : '')}${item.note ? `<p>${esc(item.note)}</p>` : ''}${item.attribution ? `<p class="credit">${esc(item.attribution)}</p>` : ''}</li>`)}</ul></section>`;
  }).join('');
  const platform = materials.platform;
  return `<section class="course-panel resource-view" id="materials" aria-labelledby="materials-title">
    <header class="resource-heading"><h1 id="materials-title" tabindex="-1">Notes &amp; code</h1>
      <nav class="course-links guide-links" aria-label="Related course resources">${link('#progress', 'Builds & demos')}</nav>
    </header>
    <p class="resource-intro">${esc(materials.intro)}</p>
    <div class="resource-groups">${groups}</div>
    ${platform ? `<aside class="course-platform" aria-labelledby="platform-title">
      <div><h2 id="platform-title">${esc(platform.title)}</h2><p>${esc(platform.text)}</p><div class="course-links">${join(platform.links, item => link(item.url, item.label))}</div></div>
      ${platform.media ? `<figure>${mediaTag(platform.media, 'resource-media')}<figcaption>${esc(platform.media.caption)}</figcaption></figure>` : ''}
    </aside>` : ''}
  </section>`;
}

function renderProgress({ progress }) {
  const entries = progress.entries.filter(entry => entry.published !== false);
  const gallery = progress.gallery;
  const statuses = new Map(progress.legend.map(item => [item.status, item.label]));
  return `<section class="course-panel resource-view" id="progress" aria-labelledby="progress-title">
    <header class="resource-heading"><h1 id="progress-title" tabindex="-1">Builds &amp; demos</h1>
      <nav class="course-links guide-links" aria-label="Related course resources">${link('#materials', 'Notes & code')}</nav>
    </header>
    <p class="resource-intro">${esc(progress.intro)}</p>
    <div class="progress-posts">${join(entries, entry => `<article id="${esc(entry.id)}">
      <div><p class="course-eyebrow">${[statuses.get(entry.status), entry.tag, entry.dateDisplay].filter(Boolean).map(esc).join(' · ')}</p>
      <h2>${esc(entry.title)}</h2><p>${esc(entry.text)}</p>
      ${entry.framing ? `<p>${esc(entry.framing)}</p>` : ''}${entry.attribution ? `<p class="credit">${esc(entry.attribution)}</p>` : ''}</div>
      ${mediaTag(entry.media, 'resource-media')}</article>`)}</div>
    ${gallery?.items.length ? `<section id="gallery"><h2>${esc(gallery.title)}</h2><p>${esc(gallery.intro)}</p>
      <div class="evidence-gallery">${join(gallery.items, item => `<figure>${mediaTag(item.media, 'resource-media')}
        <figcaption>${item.tag ? `<span class="evidence-type">${esc(item.tag)}</span>` : ''}<strong>${esc(item.title)}</strong> ${esc(item.caption)}${item.attribution ? `<span class="credit">${esc(item.attribution)}</span>` : ''}</figcaption></figure>`)}</div></section>` : ''}
  </section>`;
}

function renderIndex(data) {
  return `<div class="course-page wrap">${renderNavigation()}
    ${renderJanuary(data)}
    ${renderOverview(data.site)}
    ${renderMaterials(data)}
    ${renderProgress(data)}
    ${renderTeam(data)}
  </div>`;
}

module.exports = { renderIndex };
