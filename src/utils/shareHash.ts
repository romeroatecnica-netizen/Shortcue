import { getCanonicalUrlForLang, SupportedLang, SUPPORTED_LANGS } from '../config/site';
import { CATEGORIES_ORDER, SHORTS_CATALOG, ShortCategory } from '../data/shortsCatalog';

export interface ShareStatePayload {
  c: ShortCategory;
  v: string;
  a: 0 | 1;
  l: SupportedLang;
}

export function encodeShareHash(payload: ShareStatePayload): string {
  const params = new URLSearchParams();
  params.set('c', payload.c);
  params.set('v', payload.v);
  params.set('a', String(payload.a));
  params.set('l', payload.l);
  const encoded = btoa(params.toString())
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/g, '');
  return `#s=${encoded}`;
}

export function decodeShareHash(hashString: string): Partial<{
  category: ShortCategory;
  shortId: string;
  autoAdvance: boolean;
  lang: SupportedLang;
}> | null {
  if (!hashString || !hashString.startsWith('#s=')) return null;
  try {
    let base64 = hashString.slice(3).replace(/-/g, '+').replace(/_/g, '/');
    while (base64.length % 4 !== 0) {
      base64 += '=';
    }
    const decoded = atob(base64);
    const params = new URLSearchParams(decoded);
    const cat = params.get('c');
    const vid = params.get('v');
    const auto = params.get('a');
    const lang = params.get('l');

    const result: Partial<{
      category: ShortCategory;
      shortId: string;
      autoAdvance: boolean;
      lang: SupportedLang;
    }> = {};

    if (cat && (CATEGORIES_ORDER as readonly string[]).includes(cat)) {
      result.category = cat as ShortCategory;
    }
    if (vid && SHORTS_CATALOG.some((item) => item.id === vid)) {
      result.shortId = vid;
    }
    if (auto === '1' || auto === '0') {
      result.autoAdvance = auto === '1';
    }
    if (lang && (SUPPORTED_LANGS as readonly string[]).includes(lang)) {
      result.lang = lang as SupportedLang;
    }
    return result;
  } catch {
    return null;
  }
}

export function buildCanonicalShareUrl(payload: ShareStatePayload): string {
  const baseUrl = getCanonicalUrlForLang(payload.l);
  return `${baseUrl}${encodeShareHash(payload)}`;
}

export function buildWhatsAppShareUrl(messagePrefix: string, categoryLabel: string, shortTitle: string, shareUrl: string): string {
  const text = `${messagePrefix} ${categoryLabel}: "${shortTitle}" — ${shareUrl}`;
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}
