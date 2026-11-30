import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { TranslationPack } from '../i18n/translations';

interface EditorialAndFaqProps {
  editorial: TranslationPack['editorial'];
}

export const EditorialAndFaq: React.FC<EditorialAndFaqProps> = ({ editorial }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="how-it-works"
      aria-labelledby="editorial-heading"
      className="no-print bg-white border border-slate-200 rounded-2xl p-6 md:p-8 space-y-8"
    >
      <div className="max-w-3xl">
        <h2
          id="editorial-heading"
          className="text-xl md:text-2xl font-extrabold tracking-tight text-slate-900"
        >
          {editorial.heading}
        </h2>
        <p className="text-sm md:text-base text-slate-600 mt-2 leading-relaxed">
          {editorial.lead}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <article className="bg-[#F8FAFC] border border-slate-200/80 rounded-xl p-5 space-y-2">
          <h3 className="text-base font-bold text-slate-900">{editorial.sec1Title}</h3>
          <p className="text-sm text-slate-600 leading-relaxed">{editorial.sec1Body}</p>
        </article>
        <article className="bg-[#F8FAFC] border border-slate-200/80 rounded-xl p-5 space-y-2">
          <h3 className="text-base font-bold text-slate-900">{editorial.sec2Title}</h3>
          <p className="text-sm text-slate-600 leading-relaxed">{editorial.sec2Body}</p>
        </article>
        <article className="bg-[#F8FAFC] border border-slate-200/80 rounded-xl p-5 space-y-2">
          <h3 className="text-base font-bold text-slate-900">{editorial.sec3Title}</h3>
          <p className="text-sm text-slate-600 leading-relaxed">{editorial.sec3Body}</p>
        </article>
        <article className="bg-[#F8FAFC] border border-slate-200/80 rounded-xl p-5 space-y-2">
          <h3 className="text-base font-bold text-slate-900">{editorial.sec4Title}</h3>
          <p className="text-sm text-slate-600 leading-relaxed">{editorial.sec4Body}</p>
        </article>
      </div>

      <div id="faq" className="pt-6 border-t border-slate-200">
        <h3 className="text-lg font-extrabold tracking-tight text-slate-900 mb-4">
          {editorial.faqHeading}
        </h3>
        <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
          {editorial.faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.q} className="bg-white">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-start text-sm font-bold text-slate-900 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="pt-4 border-t border-slate-200">
        <p className="text-xs text-slate-500 leading-relaxed">
          {editorial.transparencyNotice}
        </p>
      </div>
    </section>
  );
};
