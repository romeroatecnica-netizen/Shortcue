import {
  CANONICAL_ORIGIN,
  getCanonicalUrlForLang,
  SUPPORTED_LANGS,
  SupportedLang,
} from '../config/site';
import { TranslationPack } from '../i18n/translations';

export function detectInitialLanguage(
  hashLang?: SupportedLang,
  storedLang?: SupportedLang | null
): SupportedLang {
  if (hashLang && SUPPORTED_LANGS.includes(hashLang)) {
    return hashLang;
  }

  try {
    const queryLang = new URLSearchParams(window.location.search).get('lang');
    if (queryLang && (SUPPORTED_LANGS as readonly string[]).includes(queryLang)) {
      return queryLang as SupportedLang;
    }
  } catch {
    // ignore URL parsing error
  }

  if (storedLang && SUPPORTED_LANGS.includes(storedLang)) {
    return storedLang;
  }

  try {
    const navLangs = navigator.languages?.length ? navigator.languages : [navigator.language];
    for (const candidate of navLangs) {
      if (!candidate) continue;
      const prefix = candidate.toLowerCase().split('-')[0];
      if ((SUPPORTED_LANGS as readonly string[]).includes(prefix)) {
        return prefix as SupportedLang;
      }
    }
  } catch {
    // ignore navigator access error
  }

  return 'en';
}

export function syncHeadSeoAndDirection(lang: SupportedLang, t: TranslationPack): void {
  const htmlEl = document.documentElement;
  htmlEl.lang = lang;
  htmlEl.dir = lang === 'ar' ? 'rtl' : 'ltr';

  document.title = t.seo.title;

  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.setAttribute('content', content);
    }
  };

  const canonicalUrl = getCanonicalUrlForLang(lang);

  setMeta('meta[name="description"]', t.seo.description);
  setMeta('meta[property="og:title"]', t.seo.title);
  setMeta('meta[property="og:description"]', t.seo.description);
  setMeta('meta[property="og:url"]', canonicalUrl);
  setMeta('meta[name="twitter:title"]', t.seo.title);
  setMeta('meta[name="twitter:description"]', t.seo.description);

  const canonicalLink = document.querySelector('link[rel="canonical"]');
  if (canonicalLink) {
    canonicalLink.setAttribute('href', canonicalUrl);
  }

  // Ensure hreflang alternates strictly reference CANONICAL_ORIGIN
  const xDefault = document.querySelector('link[rel="alternate"][hreflang="x-default"]');
  if (xDefault) {
    xDefault.setAttribute('href', `${CANONICAL_ORIGIN}/`);
  }
  for (const code of SUPPORTED_LANGS) {
    const altLink = document.querySelector(`link[rel="alternate"][hreflang="${code}"]`);
    if (altLink) {
      altLink.setAttribute('href', getCanonicalUrlForLang(code));
    }
  }

  const jsonLdScript = document.getElementById('shortcue-jsonld');
  if (jsonLdScript) {
    const structuredData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebApplication',
          name: t.seo.title,
          url: canonicalUrl,
          applicationCategory: 'MultimediaApplication',
          operatingSystem: 'All',
          inLanguage: lang,
          description: t.seo.description,
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'EUR',
          },
        },
        {
          '@type': 'HowTo',
          name: t.editorial.heading,
          description: t.editorial.lead,
          inLanguage: lang,
          step: [
            {
              '@type': 'HowToStep',
              name: t.diagram.step1Title,
              text: t.diagram.step1Sub,
            },
            {
              '@type': 'HowToStep',
              name: t.diagram.step2Title,
              text: t.diagram.step2Sub,
            },
            {
              '@type': 'HowToStep',
              name: t.diagram.step3Title,
              text: t.diagram.step3Sub,
            },
          ],
        },
        {
          '@type': 'FAQPage',
          inLanguage: lang,
          mainEntity: t.editorial.faqs.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.a,
            },
          })),
        },
      ],
    };
    jsonLdScript.textContent = JSON.stringify(structuredData);
  }
}
