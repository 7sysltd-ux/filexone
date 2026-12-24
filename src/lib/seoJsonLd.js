// JSON-LD for each page. Used by scripts/prerender.mjs, which writes it into the static HTML.
import { TOOL_DATA } from './seoContent.js';
import { SITE_NAME, SITE_URL, OG_IMAGE, absUrl } from './seoRoutes.js';

/** Structured data for a page. No ratings: only mark up what is real and visible. */
export function buildJsonLd(page, lang) {
  const copy = page[lang];
  const url = absUrl(copy.path);
  const graph = [];
  if (page.type === 'home') {
    graph.push({
      '@type': 'WebSite', name: SITE_NAME, url: absUrl(copy.path), inLanguage: lang,
    });
    graph.push({
      '@type': 'Organization', name: SITE_NAME, url: SITE_URL, logo: OG_IMAGE,
    });
  }
  if (page.type === 'tool') {
    graph.push({
      '@type': 'WebApplication',
      name: `${SITE_NAME} — ${copy.h1}`,
      url,
      description: copy.description,
      inLanguage: lang,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Web',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    });
    const faqs = TOOL_DATA[page.toolKey]?.[lang]?.faqs;
    if (faqs?.length) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      });
    }
  }
  if (!graph.length) return null;
  return { '@context': 'https://schema.org', '@graph': graph };
}
