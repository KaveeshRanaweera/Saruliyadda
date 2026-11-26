import React from 'react';
import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/content';

export default function Testimonials() {
  return (
    <section className="py-16 md:py-24 bg-cream relative">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="eyebrow-label justify-center mb-3">
              <span className="w-6 h-px bg-primary-600" aria-hidden="true" />
              <span>Customer Feedback</span>
              <span className="w-6 h-px bg-primary-600" aria-hidden="true" />
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-primary-950 mb-3 leading-tight">
              What Our Gardeners Say
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item) => {
              const initials = item.name
                .split(' ')
                .map((n) => n[0])
                .join('')
                .slice(0, 2);

              return (
                <figure
                  key={item.name}
                  className="bg-white p-6 sm:p-7 rounded-xl border border-stone-200 shadow-soft flex flex-col justify-between h-full"
                >
                  <div>
                    <div className="flex items-center gap-1 text-harvest-400 mb-4" aria-label="5 out of 5 stars">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} size={15} fill="currentColor" />
                      ))}
                    </div>
                    <blockquote className="text-stone-700 text-sm sm:text-base leading-relaxed mb-6">
                      “{item.text}”
                    </blockquote>
                  </div>

                  <figcaption className="flex items-center gap-3 pt-4 border-t border-stone-100">
                    <div className="w-9 h-9 rounded-lg bg-primary-100 text-primary-900 font-serif font-bold text-xs flex items-center justify-center shrink-0">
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
      </div>
    </section>
  );
}
