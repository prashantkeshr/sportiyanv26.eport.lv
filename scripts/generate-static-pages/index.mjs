#!/usr/bin/env node
// Runs after `vite build`: one crawlable index.html per route, plus 404.html.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pages } from './routes.mjs';

const root = path.resolve(fileURLToPath(new URL('.', import.meta.url)), '../../');
const dist = path.join(root, 'dist');
const site = JSON.parse(fs.readFileSync(path.join(root, 'site.config.json'), 'utf8'));
const origin = site.siteUrl.replace(/\/$/, '');
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const clip = s => (s.length > 160 ? `${s.slice(0, 157).trimEnd()}...` : s);

function render(p) {
  const title = p.title ? `${p.title} — Sportiya` : 'Sportiya: scores, athletes and sports reference';
  const url = `${origin}${p.route === '/' ? '/' : `${p.route}/`}`;
  const description = clip(p.description);
  const head = [
    `<link rel="canonical" href="${esc(url)}" />`,
    p.noindex ? '<meta name="robots" content="noindex" />' : '',
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    `<meta property="og:site_name" content="Sportiya" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:image" content="${esc(p.image ?? `${origin}/brand/share.png`)}" />`,
    p.image ? '' : '<meta property="og:image:width" content="1200" />\n    <meta property="og:image:height" content="630" />',
    `<meta name="twitter:card" content="${p.image ? 'summary' : 'summary_large_image'}" />`,
    p.jsonLd ? `<script type="application/ld+json">${JSON.stringify(p.jsonLd).replace(/</g, '\\u003c')}</script>` : '',
  ].filter(Boolean).join('\n    ');
  const links = (p.links ?? []).map(([label, href]) => `<li><a href="${esc(href)}/">${esc(label)}</a></li>`).join('');
  const body = `<main class="container"><h1>${esc(p.title || 'Sportiya sports reference')}</h1><p>${esc(p.description)}</p>${links ? `<ul>${links}</ul>` : ''}</main>`;

  return template
    .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${esc(title)}</title>`)
    .replace(/<meta name="description"[^>]*>/, () => `<meta name="description" content="${esc(description)}" />`)
    .replace('</head>', () => `  ${head}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
}

const all = pages(root);
for (const p of all) {
  const dir = path.join(dist, p.route);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), render(p));
}
// GitHub Pages serves this for unknown paths; the app then shows its own not-found view.
fs.writeFileSync(path.join(dist, '404.html'), template.replace('</head>', '  <meta name="robots" content="noindex" />\n  </head>'));
console.log(`Prerendered ${all.length} pages and 404.html`);
