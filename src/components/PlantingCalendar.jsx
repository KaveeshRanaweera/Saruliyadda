import React from 'react';
import { Droplet, Sun, Sprout } from 'lucide-react';
import { PLANTING_SEASONS } from '../data/content';

export default function PlantingCalendar() {
  return (
    <section id="calendar" className="py-16 md:py-24 bg-cream relative">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="eyebrow-label justify-center mb-3">
              <span className="w-6 h-px bg-primary-600" aria-hidden="true" />
              <span>Seasonal Cultivation Guide</span>
              <span className="w-6 h-px bg-primary-600" aria-hidden="true" />
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-primary-950 mb-4 leading-tight">
              Sri Lanka Planting Calendar
            </h2>
            <p className="text-stone-600 text-sm sm:text-lg leading-relaxed">
              Plan soil preparation and crop selection around Sri Lanka’s Maha and Yala monsoon cultivation seasons.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {PLANTING_SEASONS.map((season) => {
              const isMaha = season.accent === 'emerald';
              const Icon = isMaha ? Droplet : Sun;

              return (
                <div
                  key={season.id}
                  className="bg-white rounded-xl border border-stone-200 p-7 sm:p-8 flex flex-col h-full shadow-soft"
                >
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div>
                      <span
                        className={`inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md mb-2.5 ${
                          isMaha
                            ? 'bg-primary-50 text-primary-800 border border-primary-200'
                            : 'bg-harvest-50 text-harvest-700 border border-harvest-200'
                        }`}
                      >
                        {season.monsoon}
                      </span>
                      <h3 className="font-serif text-2xl sm:text-3xl font-bold text-primary-950">
                        {season.name}
                      </h3>
                      <p className="text-sm font-semibold text-primary-700 mt-0.5">
                        {season.months}
                      </p>
                    </div>

                    <div
                      className={`w-11 h-11 rounded-lg flex items-center justify-center shrink-0 ${
                        isMaha
                          ? 'bg-primary-50 text-primary-700 border border-primary-200'
                          : 'bg-harvest-50 text-harvest-600 border border-harvest-200'
                      }`}
                    >
                      <Icon size={22} />
                    </div>
                  </div>

                  <p className="text-stone-600 text-sm sm:text-base leading-relaxed mb-5">
                    {season.desc}
                  </p>

                  <div className="bg-cream rounded-lg p-4 border border-stone-200 mb-6">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-primary-800 flex items-center gap-1.5 mb-1">
                      <Sprout size={13} className="text-primary-700" />
                      Soil Prep Note
                    </span>
                    <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                      {season.tip}
                    </p>
                  </div>

                  <div className="mt-auto">
                    <h4 className="text-[11px] font-bold text-stone-500 uppercase tracking-widest mb-2.5">
                      Recommended Crops
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {season.crops.map((crop) => (
                        <span
                          key={crop}
                          className="bg-primary-50 border border-primary-100 text-primary-900 px-3 py-1 rounded-md text-xs sm:text-sm font-medium"
                        >
                          {crop}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
