import React from 'react';
import { CheckCircle2, Phone, Calculator, Eye } from 'lucide-react';
import {
  SIGNATURE_COMPOST_PACKS,
  COMPOST_INGREDIENTS,
  ALL_PRODUCTS,
} from '../data/products';
import { img, whatsappUrl } from '../utils/assets';

export default function SignatureCompost({ onSelectProduct }) {
  const handleQuickView = (packId) => {
    const match = ALL_PRODUCTS.find((p) => p.id === packId);
    if (match && onSelectProduct) {
      onSelectProduct(match);
    }
  };

  return (
    <section className="py-16 md:py-24 bg-sand/70 border-b border-stone-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Editorial Header */}
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-end mb-10 sm:mb-12">
          <div className="lg:col-span-7">
            <div className="eyebrow-label mb-3">
              <span className="w-6 h-px bg-primary-600" aria-hidden="true" />
              <span>Signature Formulation</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-[2.75rem] font-bold text-primary-950 leading-tight">
              Saruliyadda Organic Compost &amp; Soil Conditioner
            </h2>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <p className="text-stone-700 text-sm sm:text-base leading-relaxed">
              Crafted from natural agricultural inputs to enrich soil biology, improve moisture retention, and support healthy root growth across vegetables, flowers, and fruit trees.
            </p>
            <div className="flex flex-wrap gap-1.5">
              {COMPOST_INGREDIENTS.map((ingredient) => (
                <span
                  key={ingredient}
                  className="inline-flex items-center gap-1 bg-white border border-stone-200 text-primary-900 px-2.5 py-1 rounded-md text-xs font-medium"
                >
                  <CheckCircle2 size={12} className="text-primary-600" />
                  {ingredient}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 3 Pack Sizes */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {SIGNATURE_COMPOST_PACKS.map((pack) => (
            <div
              key={pack.id}
              className={`bg-white rounded-xl p-6 flex flex-col h-full transition-all duration-200 relative ${
                pack.popular
                  ? 'border-2 border-primary-700 shadow-elevated'
                  : 'border border-stone-200 shadow-soft hover:shadow-elevated'
              }`}
            >
              {pack.popular && (
                <div className="absolute -top-3 left-6 bg-harvest-500 text-white px-3 py-0.5 rounded-md text-[11px] font-bold uppercase tracking-wider shadow-sm">
                  Most Popular
                </div>
              )}

              <div className="bg-cream rounded-lg p-4 h-48 flex items-center justify-center mb-5 border border-stone-200/70 relative overflow-hidden group">
                <span className="absolute top-2.5 left-2.5 bg-white px-2.5 py-0.5 rounded-md text-[11px] font-bold text-primary-900 border border-stone-200 z-10">
                  {pack.weight}
                </span>
                <img
                  src={pack.img}
                  alt={pack.name}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = img('HomePageImages/Logo.png');
                  }}
                  className={`max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105 ${
                    pack.imageClass || ''
                  }`}
                />
              </div>

              <div className="flex-1 flex flex-col">
                <span className="text-xs font-semibold uppercase tracking-wider text-primary-700 mb-1">
                  {pack.subtitle}
                </span>
                <h3 className="font-serif text-2xl font-bold text-primary-950 mb-2">
                  {pack.name}
                </h3>
                <p className="text-stone-600 text-sm leading-relaxed mb-6 flex-1">
                  {pack.desc}
                </p>

                <div className="space-y-2 mt-auto pt-4 border-t border-stone-100">
                  <a
                    href={whatsappUrl(
                      `Ayubowan! I would like to inquire about Saruliyadda ${pack.name} compost.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full justify-center py-2.5 text-sm font-semibold rounded-lg inline-flex items-center gap-2 transition-colors ${
                      pack.popular
                        ? 'btn-primary'
                        : 'bg-primary-900 hover:bg-primary-800 text-white'
                    }`}
                  >
                    <Phone size={15} />
                    <span>Inquire on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleQuickView(pack.id)}
                    className="w-full py-2 rounded-lg text-xs font-semibold text-primary-800 hover:bg-stone-100 transition-colors inline-flex items-center justify-center gap-1.5"
                  >
                    <Eye size={14} />
                    <span>View Bag Specifications</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-start sm:justify-end">
          <a
            href="#calculator"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary-900 hover:text-primary-700 transition-colors"
          >
            <Calculator size={16} className="text-primary-700" />
            <span>Calculate required quantity by garden area &rarr;</span>
          </a>
        </div>
      </div>
    </section>
  );
}
