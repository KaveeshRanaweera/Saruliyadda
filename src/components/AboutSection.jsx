import React from 'react';
import { CheckCircle2, Recycle } from 'lucide-react';
import { img } from '../utils/assets';

const STORY_HIGHLIGHTS = [
  'Expert gardening consultancy',
  '100% natural organic compost',
  'Wide range of fertilizers & supplies',
  'Two accessible locations in Kadawatha & Kiribathgoda',
];

export default function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-24 bg-white border-t border-stone-200 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 relative order-2 lg:order-1 sm:pb-8 lg:pb-8">
            <div className="relative rounded-xl overflow-hidden shadow-elevated border border-stone-200">
              <img
                src={img('HomePageImages/fruit 7.jpg')}
                alt="Fresh green citrus harvest grown with organic care"
                className="w-full object-cover h-[280px] sm:h-[380px] lg:h-[450px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-950/55 via-transparent to-transparent" />
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4 mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:left-5 sm:right-5">
              <div className="bg-primary-950 text-white p-4 sm:p-5 rounded-xl shadow-elevated border border-white/10">
                <span className="block font-serif text-2xl sm:text-3xl font-bold text-harvest-300 leading-none">
                  20+ Years
                </span>
                <span className="block text-xs text-primary-200 mt-1.5 font-medium">
                  Serving Sri Lanka Since 2003
                </span>
              </div>
              <div className="bg-white text-primary-950 p-4 sm:p-5 rounded-xl shadow-elevated border border-stone-200 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary-50 text-primary-700 flex items-center justify-center shrink-0">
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

          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="eyebrow-label mb-4">
              <span className="w-6 h-px bg-primary-600" aria-hidden="true" />
              <span>The Saruliyadda Story</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-[2.75rem] font-bold text-primary-950 mb-5 leading-tight">
              Your Trusted Partner in Organic Gardening
            </h2>

            <p className="text-stone-600 text-base sm:text-lg mb-4 leading-relaxed">
              Founded by <strong className="text-primary-950 font-semibold">Mr. D. Upul Priyadarshana</strong>, Saruliyadda Garden Shop has spent over two decades helping Sri Lankan gardeners, farmers, and plant lovers cultivate healthier, greener gardens naturally.
            </p>
            <p className="text-stone-600 text-base sm:text-lg mb-7 leading-relaxed">
              We are the producers of <strong className="text-primary-950 font-semibold">Saruliyadda Compost</strong>, an organic fertilizer crafted from natural materials, and authorized distributors of CIC and Unipower products.
            </p>

            <div className="grid sm:grid-cols-2 gap-3">
              {STORY_HIGHLIGHTS.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 bg-cream border border-stone-200 p-3.5 rounded-lg"
                >
                  <CheckCircle2 size={17} className="text-primary-700 shrink-0 mt-0.5" />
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
