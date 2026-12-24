import { useEffect } from 'react';
import { useI18n } from '@/lib/i18n';
import {
  getPage, absUrl, alternates, buildJsonLd, OG_IMAGE, SITE_NAME,
} from '@/lib/seoRoutes';

/** Copy (title, description, h1, path) of a page in the current language. */
export function usePageCopy(id) {
  const { lang } = useI18n();
  const page = getPage(id);
  return page?.[lang] || page?.en || {};
}

function setMeta(name, content, prop = false) {
  const attr = prop ? 'property' : 'name';
  let el = document.querySelector(`meta[${attr}="${name}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

/**
 * Sets title, meta tags, canonical, hreflang and JSON-LD for a page from src/lib/seoRoutes.js.
 * The same tags are written into the static HTML at build time by scripts/prerender.mjs.
 */
export default function SEOHead({ id }) {
  const { lang } = useI18n();

  useEffect(() => {
    const page = getPage(id);
    if (!page) return;
    const l = page[lang] ? lang : 'en';
    const copy = page[l];
    const canonical = absUrl(copy.path);

    document.title = copy.title;
    document.documentElement.lang = l;
    setMeta('description', copy.description);
    setMeta('robots', 'index, follow');
    setMeta('og:title', copy.title, true);
    setMeta('og:description', copy.description, true);
    setMeta('og:url', canonical, true);
    setMeta('og:type', 'website', true);
    setMeta('og:site_name', SITE_NAME, true);
    setMeta('og:locale', l === 'es' ? 'es_ES' : 'en_US', true);
    setMeta('og:image', OG_IMAGE, true);
    setMeta('twitter:card', 'summary_large_image');
    setMeta('twitter:title', copy.title);
    setMeta('twitter:description', copy.description);

    document.querySelectorAll('link[rel="canonical"], link[rel="alternate"][hreflang]').forEach((el) => el.remove());
    const canonicalEl = document.createElement('link');
    canonicalEl.rel = 'canonical';
    canonicalEl.href = canonical;
    document.head.appendChild(canonicalEl);
    for (const alt of alternates(page)) {
      const el = document.createElement('link');
      el.rel = 'alternate';
      el.hreflang = alt.hreflang;
      el.href = alt.href;
      document.head.appendChild(el);
    }

    document.querySelectorAll('script[type="application/ld+json"]').forEach((el) => el.remove());
    const jsonLd = buildJsonLd(page, l);
    if (jsonLd) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }
  }, [id, lang]);

  return null;
}
