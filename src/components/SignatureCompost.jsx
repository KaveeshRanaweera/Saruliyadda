import React from 'react';
import { Award, CheckCircle2, Phone, Calculator, Eye } from 'lucide-react';
import {
  SIGNATURE_COMPOST_PACKS,
  COMPOST_INGREDIENTS,
  ALL_PRODUCTS,
} from '../data/products';
import { whatsappUrl } from '../utils/assets';

export default function SignatureCompost({ onSelectProduct }) {
  const handleQuickView = (packId) => {
    const match = ALL_PRODUCTS.find((p) => p.id === packId);
    if (match && onSelectProduct) {
      onSelectProduct(match);
    }
  };

  return (
    <section className="py-16 md:py-24 bg-primary-50/70 border-b border-stone-200/60 relative">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Header & Natural Ingredient Profile */}
        <div className="max-w-3xl mx-auto text-center mb-10 md:mb-14">
          <div className="section-eyebrow bg-white text-primary-800 border-primary-200 mb-4 shadow-sm">
            <Award size={14} className="text-harvest-500" />
            <span>Our Signature Formulation</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-primary-950 mb-4 leading-tight">
            Saruliyadda Organic Compost &amp; Soil Conditioner
          </h2>
          <p className="text-stone-600 text-sm sm:text-lg leading-relaxed max-w-2xl mx-auto">
            Formulated from six natural Sri Lankan organic inputs to build living, moisture-retentive soil for vegetables, ornamentals, and fruit trees.
          </p>

          {/* Authentic Ingredients Strip */}
          <div className="flex flex-wrap justify-center gap-2 mt-6">
            {COMPOST_INGREDIENTS.map((ingredient) => (
              <span
                key={ingredient}
                className="inline-flex items-center gap-1.5 bg-white border border-primary-100 text-primary-900 px-3 py-1 rounded-full text-xs font-medium shadow-sm"
              >
                <CheckCircle2 size={13} className="text-primary-600" />
                {ingredient}
              </span>
            ))}
          </div>
        </div>

        {/* 3 Pack Sizes */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto items-stretch">
          {SIGNATURE_COMPOST_PACKS.map((pack) => (
            <div
              key={pack.id}
              className={`bg-white rounded-3xl p-6 sm:p-7 flex flex-col h-full transition-all duration-300 relative ${
                pack.popular
                  ? 'border-2 border-primary-600 shadow-elevated md:-translate-y-2'
                  : 'border border-stone-200/90 shadow-card hover:shadow-elevated hover:-translate-y-1'
              }`}
            >
              {pack.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-harvest-500 text-white px-4 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider shadow-md whitespace-nowrap">
                  Most Popular Choice
                </div>
              )}

              {/* Image Frame */}
              <div className="bg-cream rounded-2xl p-4 h-48 sm:h-52 flex items-center justify-center mb-5 border border-stone-100 relative overflow-hidden group">
                <span className="absolute top-3 left-3 bg-white/95 backdrop-blur px-2.5 py-1 rounded-full text-[11px] font-bold text-primary-900 border border-stone-200/80 shadow-sm z-10">
                  {pack.weight}
                </span>
                <img
                  src={pack.img}
                  alt={pack.name}
                  className={`max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105 rounded-lg ${
                    pack.imageClass || ''
                  }`}
                />
              </div>

              <div className="text-center flex-1 flex flex-col">
                <span className="text-xs font-semibold uppercase tracking-wider text-primary-600 mb-1">
                  {pack.subtitle}
                </span>
                <h3 className="font-serif text-2xl font-bold text-primary-950 mb-2.5">
                  {pack.name}
                </h3>
                <p className="text-stone-600 text-sm leading-relaxed mb-6 flex-1">
                  {pack.desc}
                </p>

                <div className="space-y-2.5 mt-auto">
                  <a
                    href={whatsappUrl(
                      `Ayubowan! I would like to order or check availability for Saruliyadda ${pack.name} compost.`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className={`w-full justify-center py-3 text-sm font-semibold rounded-full inline-flex items-center gap-2 transition-all ${
                      pack.popular
                        ? 'btn-primary'
                        : 'bg-primary-900/95 hover:bg-primary-900 text-white shadow-soft'
                    }`}
                  >
                    <Phone size={15} />
                    <span>Inquire on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleQuickView(pack.id)}
                    className="w-full py-2.5 rounded-full text-xs font-semibold text-primary-800 hover:text-primary-950 hover:bg-primary-50 transition-colors inline-flex items-center justify-center gap-1.5"
                  >
                    <Eye size={14} />
                    <span>View Bag Details &amp; Specs</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Helpful Link to Calculator */}
        <div className="text-center mt-10">
          <a
            href="#calculator"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary-800 hover:text-primary-950 bg-white px-5 py-2.5 rounded-full border border-primary-200 shadow-sm hover:shadow transition-all"
          >
            <Calculator size={16} className="text-primary-600" />
            <span>Not sure how many bags you need? Use our Soil Calculator</span>
          </a>
        </div>
      </div>
    </section>
  );
}
