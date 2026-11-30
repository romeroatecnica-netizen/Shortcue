export const CANONICAL_ORIGIN = 'https://shortcue.bastelar.com';
export const ADSENSE_CLIENT_ID = 'ca-pub-4319665628083464';
export const AMAZON_AFFILIATE_TAG = 'bastelar-21';

export type SupportedLang =
  | 'en'
  | 'es'
  | 'fr'
  | 'de'
  | 'pt'
  | 'ar'
  | 'hi'
  | 'ru'
  | 'zh'
  | 'ja';

export const SUPPORTED_LANGS: readonly SupportedLang[] = [
  'en',
  'es',
  'fr',
  'de',
  'pt',
  'ar',
  'hi',
  'ru',
  'zh',
  'ja',
] as const;

export const LANG_LABELS: Record<SupportedLang, string> = {
  en: 'English',
  es: 'Español',
  fr: 'Français',
  de: 'Deutsch',
  pt: 'Português',
  ar: 'العربية',
  hi: 'हिन्दी',
  ru: 'Русский',
  zh: '中文',
  ja: '日本語',
};

export function getCanonicalUrlForLang(lang: SupportedLang): string {
  if (lang === 'en') {
    return `${CANONICAL_ORIGIN}/`;
  }
  return `${CANONICAL_ORIGIN}/?lang=${lang}`;
}

const AMAZON_LANG_MAP: Partial<Record<SupportedLang, string>> = {
  es: 'es_ES',
  en: 'en_GB',
  pt: 'pt_PT',
  fr: 'fr_FR',
  de: 'de_DE',
};

/**
 * Forces every Amazon recommendation link onto https://www.amazon.es
 * with the centralized Amazon Spain affiliate tag=bastelar-21.
 */
export function buildAmazonSpainUrl(searchQuery: string, lang?: SupportedLang): string {
  const url = new URL('https://www.amazon.es/s');
  url.searchParams.set('k', searchQuery.trim());
  url.searchParams.set('tag', AMAZON_AFFILIATE_TAG);
  if (lang && AMAZON_LANG_MAP[lang]) {
    url.searchParams.set('language', AMAZON_LANG_MAP[lang]!);
  }
  return url.toString();
}

export function enforceAmazonSpainUrl(rawUrl: string): string {
  try {
    const parsed = new URL(rawUrl);
    parsed.protocol = 'https:';
    parsed.hostname = 'www.amazon.es';
    parsed.searchParams.set('tag', AMAZON_AFFILIATE_TAG);
    return parsed.toString();
  } catch {
    return buildAmazonSpainUrl(rawUrl);
  }
}

export const AFFILIATE_LINK_ATTRS = {
  target: '_blank' as const,
  rel: 'sponsored nofollow noopener',
};
