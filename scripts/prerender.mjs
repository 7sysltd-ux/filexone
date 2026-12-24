// Runs after `vite build`. For every indexable page and language it writes a static HTML
// file into dist/ with that page's own <head> (title, description, canonical, hreflang,
// Open Graph, JSON-LD) and readable content inside #root, so search engines get a real
// page before any JavaScript runs. React replaces the #root content when it mounts.
// Also writes dist/sitemap.xml and dist/app.html (the SPA shell used for other routes).
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  PAGES, SITE_NAME, OG_IMAGE, absUrl, alternates, localizePath,
} from '../src/lib/seoRoutes.js';
import { buildJsonLd } from '../src/lib/seoJsonLd.js';
import { TOOL_DATA, BENEFITS, UI_TEXT } from '../src/lib/seoContent.js';

const DIST = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const template = readFileSync(join(DIST, 'index.html'), 'utf8');

const esc = (s) => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const NAV_LABEL = { en: 'PDF tools', es: 'Herramientas PDF' };
const LEGAL_LABEL = { en: 'Legal', es: 'Legal' };

// Strip the template's own SEO tags; each page gets its own set.
function baseHead(html) {
  return html
    .replace(/<title>[\s\S]*?<\/title>\s*/i, '')
    .replace(/<meta\s+(name|property)="(description|robots|og:[^"]+|twitter:[^"]+)"[^>]*>\s*/gi, '')
    .replace(/<link\s+rel="(canonical|alternate)"[^>]*>\s*/gi, '');
}

function headTags(page, lang) {
  const c = page[lang];
  const url = absUrl(c.path);
  const tags = [
    `<title>${esc(c.title)}</title>`,
    `<meta name="description" content="${esc(c.description)}" />`,
    '<meta name="robots" content="index, follow" />',
    `<link rel="canonical" href="${url}" />`,
    ...alternates(page).map((a) => `<link rel="alternate" hreflang="${a.hreflang}" href="${a.href}" />`),
    `<meta property="og:title" content="${esc(c.title)}" />`,
    `<meta property="og:description" content="${esc(c.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    '<meta property="og:type" content="website" />',
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:locale" content="${lang === 'es' ? 'es_ES' : 'en_US'}" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${esc(c.title)}" />`,
    `<meta name="twitter:description" content="${esc(c.description)}" />`,
  ];
  const ld = buildJsonLd(page, lang);
  if (ld) tags.push(`<script type="application/ld+json" data-url="${url}">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`);
  return tags.map((t) => `    ${t}`).join('\n');
}

function toolSections(page, lang) {
  const data = TOOL_DATA[page.toolKey]?.[lang];
  if (!data) return '';
  const ui = UI_TEXT[lang];
  return `${data.intro ? `
      <p class="mt-4 text-sm">${esc(data.intro)}</p>` : ''}
      <section class="mt-8">
        <h2 class="text-base font-bold mb-3">${esc(data.howTitle)}</h2>
        <ol class="list-decimal pl-5 space-y-2 text-sm">
${data.steps.map((s) => `          <li><strong>${esc(s.title)}</strong> — ${esc(s.desc)}</li>`).join('\n')}
        </ol>
      </section>
      <section class="mt-8">
        <h2 class="text-base font-bold mb-3">${esc(ui.whyTitle)}</h2>
        <ul class="list-disc pl-5 space-y-1 text-sm">
${BENEFITS[lang].map((b) => `          <li>${esc(b)}</li>`).join('\n')}
        </ul>
      </section>
      <section class="mt-8">
        <h2 class="text-base font-bold mb-3">${esc(ui.faqTitle)}</h2>
${data.faqs.map((f) => `        <h3 class="text-sm font-semibold mt-3">${esc(f.q)}</h3>\n        <p class="text-sm text-muted-foreground">${esc(f.a)}</p>`).join('\n')}
      </section>`;
}

function body(page, lang) {
  const c = page[lang];
  // Tool links in this language (Spanish twins where they exist).
  const tools = PAGES.filter((p) => p.type === 'tool' && p[lang]);
  const legal = PAGES.filter((p) => p.type === 'legal');
  const link = (p) => `<a class="text-primary hover:underline" href="${p[lang].path}">${esc(p[lang].h1)}</a>`;
  return `
    <div class="max-w-4xl mx-auto px-4 py-10 text-foreground">
      <p><a class="font-bold" href="${localizePath('/', lang)}">${SITE_NAME}</a></p>
      <h1 class="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight text-center mt-8 mb-4">${esc(c.h1)}</h1>
      <p class="text-lg text-muted-foreground text-center">${esc(c.description)}</p>${page.type === 'tool' ? toolSections(page, lang) : ''}
      <nav class="mt-10" aria-label="${NAV_LABEL[lang]}">
        <h2 class="text-base font-bold mb-3">${NAV_LABEL[lang]}</h2>
        <ul class="grid grid-cols-2 gap-2 text-sm">
${tools.map((p) => `          <li>${link(p)}</li>`).join('\n')}
        </ul>
      </nav>
      <nav class="mt-6 text-xs" aria-label="${LEGAL_LABEL[lang]}">
        ${legal.map((p) => `<a class="mr-3 hover:underline" href="${p.en.path}">${esc(p.en.h1)}</a>`).join('')}
      </nav>
    </div>
  `;
}

function render(page, lang) {
  let html = baseHead(template)
    .replace(/<html lang="[^"]*"/i, `<html lang="${lang}"`)
    .replace('</head>', `${headTags(page, lang)}\n  </head>`);
  if (!html.includes('<div id="root"></div>')) throw new Error('#root not found in dist/index.html');
  html = html.replace('<div id="root"></div>', `<div id="root">${body(page, lang)}</div>`);
  return html;
}

// File for a URL path, served by Vercel with cleanUrls (/es/unir-pdf → es/unir-pdf.html).
const fileFor = (path) => (path === '/' ? 'index.html' : `${path.slice(1)}.html`);

// SPA shell for every other route (checkout, success, 404...): not to be indexed.
writeFileSync(
  join(DIST, 'app.html'),
  template.replace('</head>', '    <meta name="robots" content="noindex" />\n  </head>'),
);

let count = 0;
for (const page of PAGES) {
  for (const lang of ['en', 'es']) {
    if (!page[lang]) continue;
    const out = join(DIST, fileFor(page[lang].path));
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, render(page, lang));
    count++;
  }
}

const today = new Date().toISOString().slice(0, 10);
const urls = [];
for (const page of PAGES) {
  for (const lang of ['en', 'es']) {
    if (!page[lang]) continue;
    const alts = alternates(page)
      .map((a) => `\n    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${a.href}" />`).join('');
    const priority = page.type === 'home' ? '1.0' : page.priority ?? 0.8;
    urls.push(`  <url>\n    <loc>${absUrl(page[lang].path)}</loc>\n    <lastmod>${today}</lastmod>${alts}\n    <priority>${priority}</priority>\n  </url>`);
  }
}
writeFileSync(join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`);

console.log(`prerender: ${count} pages, ${urls.length} sitemap URLs`);
