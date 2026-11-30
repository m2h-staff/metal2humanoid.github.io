'use strict';

const { esc, isExternal, linkAttrs } = require('./html');
const { renderContact } = require('./team');

function appearancePicker() {
  return `<details class="appearance-picker" id="appearance-picker">
    <summary aria-label="Appearance settings" aria-controls="appearance-options">
      <span class="appearance-glyph" aria-hidden="true"></span>
    </summary>
    <fieldset id="appearance-options">
      <legend>Appearance</legend>
      <label><input type="radio" name="appearance" value="system" id="appearance-system" checked>System</label>
      <label><input type="radio" name="appearance" value="light" id="appearance-light">Light</label>
      <label><input type="radio" name="appearance" value="dark" id="appearance-dark">Dark</label>
    </fieldset>
  </details>`;
}

function secondaryNav(site, root, current) {
  const items = site.nav.filter(item => !item.cta).map(item => {
    const href = isExternal(item.href) ? item.href : root + item.href;
    return `<li><a ${linkAttrs(href, item.href === current ? 'aria-current="page"' : '')}>${esc(item.label)}</a></li>`;
  }).join('');
  return `<nav class="wrap secondary-nav" aria-label="Course navigation"><ul>${items}</ul></nav>`;
}

/** Shared static shell. The root prefix also serves assets on nested 404 URLs. */
function page({ site, title, description, path, current, body, root = '' }) {
  const onIndex = path === 'index.html';
  const base = (site.basePath || '').replace(/\/$/, '');
  const absolute = relative => `${site.siteUrl.replace(/\/$/, '')}${base}/${relative.replace(/^\//, '')}`;
  const canonical = absolute(onIndex ? '' : path);
  const version = site.version ? ` <span class="brand-version">v${esc(site.version)}</span>` : '';

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="dark light">
<meta name="theme-color" media="(prefers-color-scheme: light)" content="#FBFAF7">
<meta name="theme-color" content="#191619">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${esc(canonical)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(canonical)}">
<meta property="og:image" content="${esc(absolute(site.social.image))}">
<meta property="og:image:alt" content="${esc(site.social.imageAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${esc(absolute(site.social.image))}">
${site.allowIndexing === false || path === '404.html' ? '<meta name="robots" content="noindex, follow">\n' : ''}<link rel="icon" href="${esc(root)}assets/img/favicon.svg" type="image/svg+xml">
<link rel="icon" href="${esc(root)}assets/img/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="${esc(root)}assets/img/apple-touch-icon.png">
<script src="${esc(root)}assets/js/appearance.js"></script>
<link rel="stylesheet" href="${esc(root)}assets/css/site.css">
${onIndex ? `<link rel="stylesheet" href="${esc(root)}assets/css/course.css">\n<script defer src="${esc(root)}assets/js/course.js"></script>\n` : ''}<link rel="stylesheet" href="${esc(root)}assets/css/team.css">
<script defer src="${esc(root)}assets/js/contact.js"></script>
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
<header class="site-header">
  <div class="wrap">
    <div class="masthead">
      <a class="brand" href="${esc(root + 'index.html')}">${esc(site.name)}${version}</a>
      <span class="site-byline">${esc(site.hbrn.relationship)}</span>
      ${appearancePicker()}
    </div>
  </div>${onIndex ? '' : '\n  ' + secondaryNav(site, root, current)}
</header>
<main id="main" tabindex="-1">
${body}
</main>
<footer class="site-footer">
  <div class="wrap">
    ${renderContact(site, root)}
    <div class="footer-meta">
      <p>${esc(site.footer.disclaimer)}</p>
      <p>${esc(site.footer.copyright)} <a ${linkAttrs(site.links.hbrnSite)}>Homebrew Robotics Network</a> · <a ${linkAttrs(site.links.siteSource)}>Site source</a></p>
    </div>
  </div>
</footer>
</body>
</html>
`;
}

module.exports = { page };
