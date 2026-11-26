import React from 'react';
import { MapPin, Phone, Clock } from 'lucide-react';
import { img, PRIMARY_PHONE, SECONDARY_PHONE, CONTACT_EMAIL } from '../utils/assets';

export default function Footer({ onNavigateCategory }) {
  const handleCategoryJump = (categoryId) => {
    if (onNavigateCategory) onNavigateCategory(categoryId);
    const el = document.getElementById('products');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-primary-950 text-primary-200 pt-14 pb-8 border-t border-white/10">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Summary */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-5">
              <img
                src={img('HomePageImages/Logo.png')}
                alt="Saruliyadda Logo"
                className="h-11 w-auto brightness-0 invert"
              />
              <div>
                <span className="block font-serif font-bold text-2xl text-white leading-none">
                  Saruliyadda
                </span>
                <span className="block text-[11px] tracking-[0.18em] text-harvest-300 uppercase mt-1 font-semibold">
                  Garden Shop &bull; Est. 2003
                </span>
              </div>
            </div>
            <p className="text-primary-200/80 leading-relaxed max-w-md text-sm">
              Helping Sri Lankan home gardeners, nurseries, and farmers grow healthier plants naturally with 100% organic compost and genuine global crop nutrition.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', href: '#home' },
                { label: 'Plant Care Guide', href: '#clinic' },
                { label: 'Soil Calculator', href: '#calculator' },
                { label: 'Planting Calendar', href: '#calendar' },
                { label: 'Our Story', href: '#about' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-primary-200/80 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Categories */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Products
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Organic Compost', cat: 'saruliyadda' },
                { label: 'Yara & Osmocote', cat: 'unipower' },
                { label: 'Foliar & Rooting', cat: 'foliar' },
                { label: 'Nets & Mulch', cat: 'tools' },
                { label: 'Full Catalog', cat: 'all' },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => handleCategoryJump(item.cat)}
                    className="text-primary-200/80 hover:text-white transition-colors text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Branches & Hours */}
          <div className="lg:col-span-3">
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Branches &amp; Hours
            </h4>
            <ul className="space-y-3 text-sm text-primary-200/80">
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="text-harvest-300 shrink-0 mt-0.5" />
                <span>645-D, Kandy Road, Bandarawatta, Kadawatha</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="text-harvest-300 shrink-0 mt-0.5" />
                <span>281/B, Makola Road, Kiribathgoda</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock size={16} className="text-harvest-300 shrink-0" />
                <span>Open Daily: 7:00 AM – 6:00 PM</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={16} className="text-harvest-300 shrink-0" />
                <span>
                  <a href={`tel:${PRIMARY_PHONE.replace(/\s+/g, '')}`} className="hover:text-white">
                    {PRIMARY_PHONE}
                  </a>{' '}
                  / {SECONDARY_PHONE}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row justify-between items-center text-xs text-primary-300/70 gap-3 text-center sm:text-left">
          <p>&copy; {new Date().getFullYear()} Saruliyadda Garden Shop. All rights reserved.</p>
          <p>
            <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-white transition-colors">
              {CONTACT_EMAIL}
            </a>
            <span className="mx-2">&bull;</span>
            <span>Powered by Trexide Labs</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
