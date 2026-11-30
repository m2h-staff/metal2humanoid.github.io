#!/usr/bin/env node
'use strict';

// From the repository root: node tools/make-og.js /tmp/metal2humanoid-card.html
// Render the standalone HTML at 1200 × 630 CSS pixels and device scale 1:
// chromium --headless --hide-scrollbars --force-device-scale-factor=1 --window-size=1200,630 \
//   --screenshot="$PWD/assets/img/og-image.png" file:///tmp/metal2humanoid-card.html
const fs = require('fs');
const path = require('path');
const { esc } = require('../src/html');
const site = require('../data/site.json');
const { walkingVideo } = require('../data/course.json');

const out = process.argv[2];
if (!out) {
  console.error('usage: node tools/make-og.js <output.html>');
  process.exit(1);
}

function dataUrl(asset, type) {
  const file = fs.readFileSync(path.join(__dirname, '..', asset));
  return `data:${type};base64,${file.toString('base64')}`;
}

const font = dataUrl('assets/fonts/inter-latin-variable.woff2', 'font/woff2');
const poster = dataUrl(walkingVideo.poster, 'image/jpeg');

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${esc(site.name)} share card</title>
<style>
@font-face {
  font-family: CourseInter;
  src: url("${font}") format("woff2");
  font-weight: 100 900;
}
* { box-sizing: border-box; }
body {
  width: 1200px;
  height: 630px;
  margin: 0;
  padding: 50px 58px;
  background: #191619;
  color: #f2eeef;
  font-family: CourseInter, system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
}
header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  padding-bottom: 25px;
  border-bottom: 2px solid #514950;
}
.brand { font-size: 40px; font-weight: 650; letter-spacing: -.055em; }
.session { font-size: 22px; font-weight: 550; color: #cdc4c7; }
main {
  display: grid;
  grid-template-columns: 1.13fr 1fr;
  gap: 35px;
  align-items: center;
  margin-top: 28px;
}
h1 {
  margin: 0;
  font-size: 62px;
  line-height: 1.04;
  letter-spacing: -.055em;
  font-weight: 650;
  text-wrap: balance;
}
.intro {
  margin: 27px 0 0;
  max-width: 490px;
  font-size: 25px;
  line-height: 1.4;
  color: #cdc4c7;
}
figure { margin: 0; text-align: center; }
img { display: block; width: auto; height: 350px; margin-inline: auto; border-radius: 12px; }
figcaption { margin-top: 12px; font-size: 18px; line-height: 1.35; color: #cdc4c7; }
figcaption strong { font-weight: 600; color: #5ec962; }
.credit { display: block; margin-top: 5px; font-size: 16px; color: #cdc4c7; }
</style>
</head>
<body>
  <header><span class="brand">${esc(site.name)}</span><span class="session">January offering · MIT IAP 2027</span></header>
  <main>
    <div>
      <h1>${esc(site.tagline)}</h1>
      <p class="intro">An independent robotics course developed by its instructors and members of the Homebrew Robotics Network.</p>
    </div>
    <figure>
      <img src="${poster}" width="${walkingVideo.width}" height="${walkingVideo.height}" alt="${esc(walkingVideo.alt)}">
      <figcaption><strong>${esc(walkingVideo.title)}</strong><br>${esc(walkingVideo.courseNote)}
        <span class="credit">Simulation by ${esc(walkingVideo.creator)}. Model by ${esc(walkingVideo.modelCreator)} (${esc(walkingVideo.modelLicense)}).</span>
      </figcaption>
    </figure>
  </main>
</body>
</html>\n`;

fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, html);
console.log(`wrote ${out}`);
