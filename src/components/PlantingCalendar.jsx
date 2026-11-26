import React from 'react';
import { Calendar, Droplet, Sun, Sprout } from 'lucide-react';
import { PLANTING_SEASONS } from '../data/content';

export default function PlantingCalendar() {
  return (
    <section id="calendar" className="py-16 md:py-24 bg-cream relative">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-14">
          <div className="section-eyebrow bg-white text-primary-800 border-stone-200 mb-4 shadow-sm">
            <Calendar size={14} className="text-primary-600" />
            <span>Seasonal Cultivation Guide</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-primary-950 mb-4 leading-tight">
            Sri Lanka Planting Calendar
          </h2>
          <p className="text-stone-600 text-sm sm:text-lg leading-relaxed">
            Align your soil preparation and crop selection with Sri Lanka’s two primary monsoon cultivation seasons.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {PLANTING_SEASONS.map((season) => {
            const isMaha = season.accent === 'emerald';
            const Icon = isMaha ? Droplet : Sun;

            return (
              <div
                key={season.id}
                className="bg-white rounded-3xl border border-stone-200/90 p-7 sm:p-8 flex flex-col h-full shadow-card hover:shadow-elevated transition-all duration-300"
              >
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div>
                    <span
                      className={`inline-block text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-2.5 ${
                        isMaha
                          ? 'bg-primary-50 text-primary-800 border border-primary-100'
                          : 'bg-harvest-50 text-harvest-700 border border-harvest-200'
                      }`}
                    >
                      {season.monsoon}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-primary-950">
                      {season.name}
                    </h3>
                    <p className="text-sm font-semibold text-primary-600 mt-0.5">
                      {season.months}
                    </p>
                  </div>

                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                      isMaha
                        ? 'bg-primary-50 text-primary-700 border border-primary-100'
                        : 'bg-harvest-50 text-harvest-600 border border-harvest-200'
                    }`}
                  >
                    <Icon size={24} />
                  </div>
                </div>

                <p className="text-stone-600 text-sm sm:text-base leading-relaxed mb-5">
                  {season.desc}
                </p>

                <div className="bg-cream rounded-2xl p-4 border border-stone-200/70 mb-6">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-primary-800 flex items-center gap-1.5 mb-1">
                    <Sprout size={13} className="text-primary-600" />
                    Soil Prep Tip
                  </span>
                  <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                    {season.tip}
                  </p>
                </div>

                <div className="mt-auto">
                  <h4 className="text-[11px] font-bold text-stone-400 uppercase tracking-widest mb-2.5">
                    Recommended Crops
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {season.crops.map((crop) => (
                      <span
                        key={crop}
                        className="bg-primary-50/70 border border-primary-100 text-primary-900 px-3 py-1 rounded-full text-xs sm:text-sm font-medium"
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
    </section>
  );
}
