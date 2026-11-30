import { buildAmazonSpainUrl, SupportedLang } from '../config/site';

export interface AffiliateProduct {
  id: string;
  imageSrc: string;
  priceDisplay: string;
  amazonQuery: string;
  badgeKey: 'stand' | 'earbuds' | 'charger' | 'cards';
}

export const AFFILIATE_PRODUCTS: readonly AffiliateProduct[] = [
  {
    id: 'prod-stand',
    imageSrc: '/src/assets/images/aff_phone_stand_1796022594609.jpg',
    priceDisplay: '12,99 €',
    amazonQuery: 'soporte movil aluminio escritorio plegable',
    badgeKey: 'stand',
  },
  {
    id: 'prod-earbuds',
    imageSrc: '/src/assets/images/aff_wireless_earbuds_1796022593699.jpg',
    priceDisplay: '24,99 €',
    amazonQuery: 'auriculares inalambricos bluetooth ligeros',
    badgeKey: 'earbuds',
  },
  {
    id: 'prod-charger',
    imageSrc: '/src/assets/images/aff_gan_charger_1796022594230.jpg',
    priceDisplay: '29,99 €',
    amazonQuery: 'cargador rapido usb c gan 65w bateria externa',
    badgeKey: 'charger',
  },
  {
    id: 'prod-cards',
    imageSrc: '/src/assets/images/aff_card_game_1796022594317.jpg',
    priceDisplay: '14,95 €',
    amazonQuery: 'juego de cartas rapido mesa amigos',
    badgeKey: 'cards',
  },
];

export function getAffiliateProductUrl(product: AffiliateProduct, lang?: SupportedLang): string {
  return buildAmazonSpainUrl(product.amazonQuery, lang);
}
