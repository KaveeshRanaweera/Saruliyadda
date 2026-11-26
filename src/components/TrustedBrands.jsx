import React from 'react';
import { BadgeCheck, ArrowRight } from 'lucide-react';
import { TRUSTED_PARTNERS, PARTNER_LOGOS } from '../data/content';

export default function TrustedBrands({ onNavigateCategory }) {
  const handleFilterAndScroll = (categoryId) => {
    if (onNavigateCategory) {
      onNavigateCategory(categoryId);
    }
    const el = document.getElementById('products');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="brands" className="py-16 md:py-24 bg-white border-t border-stone-200 relative">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="eyebrow-label justify-center mb-3">
              <span className="w-6 h-px bg-primary-600" aria-hidden="true" />
              <span>Authorized Partnerships</span>
              <span className="w-6 h-px bg-primary-600" aria-hidden="true" />
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-primary-950 mb-4 leading-tight">
              Trusted Agricultural Brands
            </h2>
            <p className="text-stone-600 text-sm sm:text-lg leading-relaxed">
              Authorized stock from established local and international agricultural suppliers.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8 mb-14">
            {TRUSTED_PARTNERS.map((partner) => (
              <div
                key={partner.id}
                className="bg-cream rounded-xl p-7 sm:p-8 border border-stone-200 shadow-soft flex flex-col h-full group"
              >
                <div className="h-16 bg-white rounded-lg border border-stone-200 px-5 py-2.5 inline-flex items-center justify-start w-fit mb-6">
                  <img
                    src={partner.logo}
                    alt={partner.alt}
                    className="h-12 w-auto max-w-[180px] object-contain"
                  />
                </div>

                <h3 className="font-serif text-2xl font-bold text-primary-950 mb-3">
                  {partner.name}
                </h3>
                <p className="text-stone-600 text-sm sm:text-base leading-relaxed mb-6 flex-1">
                  {partner.summary}
                </p>

                <ul className="space-y-2 mb-7">
                  {partner.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-primary-900 font-medium"
                    >
                      <BadgeCheck size={16} className="text-primary-700 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => handleFilterAndScroll(partner.filterCategory)}
                  className="text-primary-900 hover:text-primary-700 font-semibold inline-flex items-center gap-2 text-sm mt-auto group/btn w-fit"
                >
                  <span>{partner.ctaLabel}</span>
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover/btn:translate-x-1"
                  />
                </button>
              </div>
            ))}
          </div>

          <div className="pt-10 border-t border-stone-200">
            <p className="text-center text-xs font-bold text-stone-500 uppercase tracking-[0.2em] mb-6">
              Authorized Distributor Of
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 items-center">
              {PARTNER_LOGOS.map((logo) => (
                <div
                  key={logo.label}
                  className="bg-white border border-stone-200 rounded-lg h-20 p-3.5 flex items-center justify-center"
                  title={logo.label}
                >
                  <img
                    src={logo.img}
                    alt={logo.label}
                    className="max-h-full max-w-full object-contain opacity-90 hover:opacity-100 transition-opacity"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
