import React from 'react';
import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/content';

export default function Testimonials() {
  return (
    <section className="py-16 md:py-24 bg-cream relative">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-14">
          <div className="section-eyebrow bg-white text-primary-800 border-stone-200 mb-4 shadow-sm">
            <Star size={14} className="text-harvest-500" fill="currentColor" />
            <span>Customer Stories</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-primary-950 mb-3 leading-tight">
            Trusted by Sri Lankan Growers
          </h2>
          <p className="text-stone-600 text-sm sm:text-lg">
            Feedback from home gardeners, orchid collectors, and landscape professionals across Colombo and Gampaha.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {TESTIMONIALS.map((item) => {
            const initials = item.name
              .split(' ')
              .map((n) => n[0])
              .join('')
              .slice(0, 2);

            return (
              <figure
                key={item.name}
                className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200/90 shadow-card flex flex-col justify-between h-full"
              >
                <div>
                  <div className="flex items-center gap-1 text-harvest-400 mb-5" aria-label="5 out of 5 stars">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} size={16} fill="currentColor" />
                    ))}
                  </div>
                  <blockquote className="text-stone-700 text-sm sm:text-base leading-relaxed mb-7">
                    “{item.text}”
                  </blockquote>
                </div>

                <figcaption className="flex items-center gap-3 pt-4 border-t border-stone-100">
                  <div className="w-10 h-10 rounded-full bg-primary-100 text-primary-900 font-serif font-bold text-sm flex items-center justify-center shrink-0">
                    {initials}
                  </div>
                  <div>
                    <strong className="block text-sm font-semibold text-primary-950">
                      {item.name}
                    </strong>
                    <span className="text-xs text-stone-500">{item.role}</span>
                  </div>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
