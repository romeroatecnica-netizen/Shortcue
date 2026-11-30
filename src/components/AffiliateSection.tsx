import React from 'react';
import { ExternalLink, ShoppingBag } from 'lucide-react';
import { AFFILIATE_LINK_ATTRS, SupportedLang } from '../config/site';
import { AFFILIATE_PRODUCTS, getAffiliateProductUrl } from '../data/affiliateProducts';
import { TranslationPack } from '../i18n/translations';

interface AffiliateSectionProps {
  labels: TranslationPack['affiliate'];
  lang: SupportedLang;
}

export const AffiliateSection: React.FC<AffiliateSectionProps> = ({ labels, lang }) => {
  return (
    <section
      aria-labelledby="affiliate-heading"
      className="no-print bg-white border border-slate-200 rounded-2xl p-6 md:p-8"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-6">
        <div>
          <h2
            id="affiliate-heading"
            className="text-xl font-extrabold tracking-tight text-slate-900"
          >
            {labels.heading}
          </h2>
          <p className="text-sm text-slate-600 mt-1">{labels.subheading}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {AFFILIATE_PRODUCTS.map((product) => {
          const itemCopy = labels.items[product.badgeKey];
          const href = getAffiliateProductUrl(product, lang);

          return (
            <article
              key={product.id}
              className="group flex flex-col justify-between bg-[#F8FAFC] border border-slate-200 rounded-xl p-4 transition-transform duration-150 hover:-translate-y-0.5 hover:border-blue-300"
            >
              <div>
                <div className="w-full aspect-square rounded-lg overflow-hidden bg-white border border-slate-200 mb-3.5">
                  <img
                    src={product.imageSrc}
                    alt={itemCopy.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-baseline justify-between gap-2 mb-1.5">
                  <span className="text-xs font-medium text-slate-500">
                    {labels.approxPrice}
                  </span>
                  <span className="text-base font-extrabold text-slate-900 tabular-nums">
                    {product.priceDisplay}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-slate-900 leading-snug mb-1.5">
                  {itemCopy.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  {itemCopy.reason}
                </p>
              </div>

              <a
                href={href}
                target={AFFILIATE_LINK_ATTRS.target}
                rel={AFFILIATE_LINK_ATTRS.rel}
                className="inline-flex items-center justify-center gap-1.5 w-full px-3.5 py-2.5 rounded-xl bg-[#1E40AF] text-white text-xs font-semibold hover:bg-blue-700 active:scale-[0.98] transition-all duration-150 whitespace-nowrap"
              >
                <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
                <span>{labels.viewOnAmazon}</span>
                <ExternalLink className="w-3 h-3 shrink-0 opacity-85" />
              </a>
            </article>
          );
        })}
      </div>

      <p className="mt-5 pt-4 border-t border-slate-200 text-xs text-slate-500 leading-relaxed">
        {labels.disclosure}
      </p>
    </section>
  );
};
