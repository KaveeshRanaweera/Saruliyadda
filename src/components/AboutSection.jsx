import React from 'react';
import { Info, CheckCircle2, Recycle } from 'lucide-react';
import { img } from '../utils/assets';

const STORY_HIGHLIGHTS = [
  '20+ years of practical gardening & soil expertise',
  '100% natural, screened Saruliyadda organic compost',
  'Genuine Unipower, Yara, ICL & CIC stock',
  'Two accessible branches in Kadawatha & Kiribathgoda',
];

export default function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-24 bg-white border-t border-stone-200/70 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center max-w-6xl mx-auto">
          {/* Visual Column */}
          <div className="lg:col-span-6 relative order-2 lg:order-1">
            <div className="relative rounded-3xl overflow-hidden shadow-elevated border border-stone-200/60">
              <img
                src={img('HomePageImages/fruit 7.jpg')}
                alt="Fresh green citrus harvest grown with organic care"
                className="w-full object-cover h-[280px] sm:h-[380px] lg:h-[460px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-950/60 via-transparent to-transparent" />
            </div>

            {/* Clean Editorial Stat Plaques */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:left-6 sm:right-6">
              <div className="bg-primary-950 text-white p-4 sm:p-5 rounded-2xl shadow-elevated border border-white/10">
                <span className="block font-serif text-2xl sm:text-3xl font-bold text-harvest-300 leading-none">
                  20+ Years
                </span>
                <span className="block text-xs text-primary-200 mt-1.5 font-medium">
                  Serving Sri Lanka Since 2003
                </span>
              </div>
              <div className="bg-white text-primary-950 p-4 sm:p-5 rounded-2xl shadow-elevated border border-stone-200 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary-50 text-primary-700 flex items-center justify-center shrink-0">
                  <Recycle size={20} />
                </div>
                <div>
                  <span className="block font-serif text-xl sm:text-2xl font-bold leading-none">
                    10,000+
                  </span>
                  <span className="block text-xs text-stone-500 mt-1 font-medium">
                    Tons Compost Produced
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Editorial Copy Column */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="section-eyebrow bg-primary-50 text-primary-800 border-primary-200 mb-5">
              <Info size={14} className="text-primary-600" />
              <span>The Saruliyadda Story</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-[2.75rem] font-bold text-primary-950 mb-5 leading-tight">
              Your Trusted Partner in Organic Gardening
            </h2>

            <p className="text-stone-600 text-base sm:text-lg mb-4 leading-relaxed">
              Founded by <strong className="text-primary-950 font-semibold">Mr. D. Upul Priyadarshana</strong>, Saruliyadda Garden Shop has spent over two decades helping Sri Lankan home gardeners, nurseries, and commercial farmers cultivate richer soil and healthier harvests.
            </p>
            <p className="text-stone-600 text-base sm:text-lg mb-7 leading-relaxed">
              Alongside producing our signature <strong className="text-primary-950 font-semibold">Saruliyadda Organic Compost</strong> from natural agricultural inputs, we are proud authorized distributors for Unipower, Yara, and CIC crop nutrition products.
            </p>

            <div className="grid sm:grid-cols-2 gap-3">
              {STORY_HIGHLIGHTS.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 bg-cream border border-stone-200/70 p-3.5 rounded-2xl"
                >
                  <CheckCircle2 size={18} className="text-primary-600 shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-primary-950 leading-snug">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
