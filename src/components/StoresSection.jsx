import React from 'react';
import { MapPin, Clock, Phone, Navigation } from 'lucide-react';
import { STORES } from '../data/content';

export default function StoresSection() {
  return (
    <section id="stores" className="py-16 md:py-24 bg-cream border-t border-stone-200/70 relative">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-14">
          <div className="section-eyebrow bg-white text-primary-800 border-stone-200 mb-4 shadow-sm">
            <MapPin size={14} className="text-primary-600" />
            <span>Visit Our Garden Centers</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-primary-950 mb-4 leading-tight">
            Our Store Locations
          </h2>
          <p className="text-stone-600 text-sm sm:text-lg leading-relaxed">
            Drop by either branch for fresh compost bags, tailored fertilizer advice, and immediate pickup.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto">
          {STORES.map((store) => (
            <div
              key={store.name}
              className="bg-white p-7 sm:p-9 rounded-3xl border border-stone-200/90 shadow-card hover:shadow-elevated transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-primary-50 border border-primary-100 text-primary-700 flex items-center justify-center shrink-0">
                    <MapPin size={22} />
                  </div>
                  <span className="inline-flex items-center gap-1.5 bg-emerald-50 border border-emerald-200/80 text-emerald-800 px-3 py-1 rounded-full text-xs font-semibold">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    {store.town}
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-bold text-primary-950 mb-2">
                  {store.name}
                </h3>
                <p className="text-stone-700 font-medium text-sm sm:text-base mb-2">
                  {store.address}
                </p>
                <p className="text-xs text-stone-500 mb-5">{store.note}</p>

                <div className="space-y-2 py-4 border-y border-stone-100 mb-6 text-xs sm:text-sm text-stone-600">
                  <div className="flex items-center gap-2.5">
                    <Clock size={15} className="text-primary-600 shrink-0" />
                    <span className="font-medium text-primary-900">{store.hours}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone size={15} className="text-primary-600 shrink-0" />
                    <a
                      href={`tel:${store.phone.replace(/\s+/g, '')}`}
                      className="font-semibold text-primary-800 hover:underline"
                    >
                      {store.phone}
                    </a>
                  </div>
                </div>
              </div>

              <a
                href={store.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary w-full justify-center py-3 text-sm font-semibold hover:bg-primary-900 hover:text-white hover:border-primary-900"
              >
                <Navigation size={15} />
                <span>Open in Google Maps</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
