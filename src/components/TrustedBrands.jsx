import React from 'react';
import { Award, BadgeCheck, ArrowRight } from 'lucide-react';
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
    <section id="brands" className="py-16 md:py-24 bg-white border-t border-stone-200/70 relative">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-14">
          <div className="section-eyebrow bg-primary-50 text-primary-800 border-primary-200 mb-4">
            <Award size={14} className="text-harvest-500" />
            <span>Authorized Partnerships</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-primary-950 mb-4 leading-tight">
            Trusted Global &amp; Local Brands
          </h2>
          <p className="text-stone-600 text-sm sm:text-lg leading-relaxed">
            Every fertilizer, trace mineral, and nursery net on our shelves is sourced directly from authorized agricultural leaders.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto mb-14">
          {TRUSTED_PARTNERS.map((partner) => (
            <div
              key={partner.id}
              className="bg-cream rounded-3xl p-7 sm:p-9 border border-stone-200/90 shadow-card hover:shadow-elevated transition-all duration-300 flex flex-col h-full group"
            >
              <div className="h-20 bg-white rounded-2xl border border-stone-200/70 px-5 py-3 inline-flex items-center justify-start w-fit mb-6 shadow-sm">
                <img
                  src={partner.logo}
                  alt={partner.alt}
                  className="h-full w-auto max-w-[180px] object-contain group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>

              <h3 className="font-serif text-2xl font-bold text-primary-950 mb-3">
                {partner.name}
              </h3>
              <p className="text-stone-600 text-sm sm:text-base leading-relaxed mb-6 flex-1">
                {partner.summary}
              </p>

              <ul className="space-y-2.5 mb-7">
                {partner.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm text-primary-900 font-medium"
                  >
                    <BadgeCheck size={16} className="text-primary-600 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => handleFilterAndScroll(partner.filterCategory)}
                className="text-primary-800 hover:text-primary-950 font-semibold inline-flex items-center gap-2 text-sm mt-auto group/btn w-fit"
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

        {/* Partner Logos Strip */}
        <div className="max-w-5xl mx-auto pt-10 border-t border-stone-200/80">
          <p className="text-center text-xs font-bold text-stone-400 uppercase tracking-[0.2em] mb-7">
            Brands Available at Saruliyadda
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 items-center">
            {PARTNER_LOGOS.map((logo) => (
              <div
                key={logo.label}
                className="bg-white border border-stone-200/70 rounded-2xl h-20 p-3.5 flex items-center justify-center hover:border-primary-300 hover:shadow-sm transition-all"
                title={logo.label}
              >
                <img
                  src={logo.img}
                  alt={logo.label}
                  className="max-h-full max-w-full object-contain opacity-85 hover:opacity-100 transition-opacity"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
