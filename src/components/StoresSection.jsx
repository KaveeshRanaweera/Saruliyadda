import React from 'react';
import { MapPin, Clock, Phone, Navigation } from 'lucide-react';
import { STORES } from '../data/content';

export default function StoresSection() {
  return (
    <section id="stores" className="py-16 md:py-24 bg-cream border-t border-stone-200 relative">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="eyebrow-label justify-center mb-3">
              <span className="w-6 h-px bg-primary-600" aria-hidden="true" />
              <span>Visit Us</span>
              <span className="w-6 h-px bg-primary-600" aria-hidden="true" />
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-primary-950 mb-4 leading-tight">
              Our Store Locations
            </h2>
            <p className="text-stone-600 text-sm sm:text-lg leading-relaxed">
              Visit either of our garden centers for compost bags, fertilizers, and in-person gardening guidance.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {STORES.map((store) => (
              <div
                key={store.name}
                className="bg-white p-7 sm:p-8 rounded-xl border border-stone-200 shadow-soft flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="w-11 h-11 rounded-lg bg-primary-50 border border-primary-200 text-primary-700 flex items-center justify-center shrink-0">
                      <MapPin size={20} />
                    </div>
                    <span className="inline-flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 text-emerald-800 px-2.5 py-1 rounded-md text-xs font-semibold">
                      <span className="w-2 h-2 rounded-full bg-emerald-600" />
                      {store.town}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl font-bold text-primary-950 mb-2">
                    {store.name}
                  </h3>
                  <p className="text-stone-700 font-medium text-sm sm:text-base mb-1.5">
                    {store.address}
                  </p>
                  <p className="text-xs text-stone-500 mb-5">{store.note}</p>

                  <div className="space-y-2 py-4 border-y border-stone-100 mb-6 text-xs sm:text-sm text-stone-600">
                    <div className="flex items-center gap-2.5">
                      <Clock size={15} className="text-primary-700 shrink-0" />
                      <span className="font-medium text-primary-950">{store.hours}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Phone size={15} className="text-primary-700 shrink-0" />
                      <div className="flex flex-wrap gap-x-2 gap-y-1">
                        {store.phones.map((num, idx) => (
                          <React.Fragment key={num}>
                            <a
                              href={`tel:${num.replace(/\s+/g, '')}`}
                              className="font-semibold text-primary-900 hover:underline"
                            >
                              {num}
                            </a>
                            {idx < store.phones.length - 1 && (
                              <span className="text-stone-300">/</span>
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <a
                  href={store.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary w-full justify-center py-2.5 text-sm font-semibold hover:bg-primary-900 hover:text-white hover:border-primary-900"
                >
                  <Navigation size={15} />
                  <span>Open in Google Maps</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
