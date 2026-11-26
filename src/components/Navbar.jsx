import React, { useState, useEffect } from 'react';
import {
  Leaf,
  ShoppingBag,
  Stethoscope,
  Calculator,
  Info,
  MapPin,
  Phone,
  Clock,
} from 'lucide-react';
import { img, whatsappUrl, PRIMARY_PHONE } from '../utils/assets';

const NAV_LINKS = [
  { name: 'Home', href: '#home', icon: Leaf },
  { name: 'Catalog', href: '#products', icon: ShoppingBag },
  { name: 'Plant Care', href: '#clinic', icon: Stethoscope },
  { name: 'Calculator', href: '#calculator', icon: Calculator },
  { name: 'About', href: '#about', icon: Info },
  { name: 'Stores', href: '#stores', icon: MapPin },
  { name: 'Contact', href: '#contact', icon: Phone },
];

function getGreeting() {
  const hours = new Date().getHours();
  if (hours < 12) return 'Good Morning';
  if (hours < 18) return 'Good Afternoon';
  return 'Good Evening';
}

function getStoreStatus() {
  const hours = new Date().getHours();
  if (hours >= 7 && hours < 18) {
    return { open: true, short: 'Open Today • 7 AM – 6 PM', detail: 'Open Now (Daily 7 AM – 6 PM)' };
  }
  return { open: false, short: 'Opens Daily at 7 AM', detail: 'Closed Now (Opens at 7 AM)' };
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href.slice(1));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  const storeStatus = getStoreStatus();

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isOpen
          ? 'bg-cream border-b border-stone-200 py-3'
          : scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-soft border-b border-stone-200/80 py-2.5'
          : 'bg-cream/95 backdrop-blur-md border-b border-stone-200/70 py-3'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center gap-3 sm:gap-4">
        <a
          href="#home"
          onClick={() => setIsOpen(false)}
          className="flex items-center gap-2.5 sm:gap-3 z-50 shrink-0 min-w-0 group"
        >
          <img
            src={img('HomePageImages/Logo.png')}
            alt="Saruliyadda Logo"
            className="h-8 sm:h-10 w-auto shrink-0"
          />
          <div className="min-w-0">
            <span className="block font-serif font-bold text-base sm:text-xl text-primary-950 leading-none tracking-tight truncate">
              Saruliyadda
            </span>
            <span className="block text-[10px] text-primary-700 font-semibold tracking-[0.14em] sm:tracking-[0.18em] uppercase mt-1 truncate">
              Garden Shop<span className="hidden sm:inline"> &bull; Est. 2003</span>
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <a
                key={link.name}
                href={link.href}
                className={`px-2.5 xl:px-3.5 py-2 rounded-lg text-[13px] xl:text-sm font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? 'text-primary-950 font-semibold bg-primary-100/75'
                    : 'text-stone-600 hover:text-primary-950 hover:bg-stone-100/80'
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <div
            className="hidden xl:inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-stone-200 text-xs font-medium text-stone-700"
            title={storeStatus.detail}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                storeStatus.open ? 'bg-emerald-600' : 'bg-amber-500'
              }`}
            />
            <span>{storeStatus.short}</span>
          </div>
          <a
            href={whatsappUrl('Hello Saruliyadda! I would like to inquire about your garden products.')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary py-2 px-4 text-sm"
          >
            <Phone size={15} />
            <span>Inquire</span>
          </a>
        </div>

        <button
          type="button"
          className="lg:hidden text-primary-950 p-2 rounded-lg hover:bg-stone-100 transition-colors flex items-center justify-center w-11 h-11 z-50"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
        >
          <div className="relative w-6 h-5">
            <span
              className={`absolute block h-0.5 w-6 bg-primary-950 rounded-full transition-all duration-300 ${
                isOpen ? 'rotate-45 top-2' : 'top-0'
              }`}
            />
            <span
              className={`absolute block h-0.5 w-6 bg-primary-950 rounded-full transition-all duration-300 top-2 ${
                isOpen ? 'opacity-0 scale-0' : ''
              }`}
            />
            <span
              className={`absolute block h-0.5 w-6 bg-primary-950 rounded-full transition-all duration-300 ${
                isOpen ? '-rotate-45 top-2' : 'top-4'
              }`}
            />
          </div>
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        className={`fixed inset-0 bg-cream z-40 flex flex-col justify-between pt-20 pb-6 px-4 sm:px-6 transition-all duration-300 ease-out lg:hidden overflow-y-auto ${
          isOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
        <div className="space-y-5">
          <div className="bg-white rounded-xl p-4 border border-stone-200 flex items-center justify-between gap-3">
            <div>
              <p className="font-serif font-bold text-lg text-primary-950">
                Ayubowan! {getGreeting()}
              </p>
              <p className="text-xs text-stone-500 mt-0.5">
                Kadawatha &amp; Kiribathgoda Garden Centers
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 bg-primary-50 border border-primary-200 px-2.5 py-1 rounded-md text-[11px] font-semibold text-primary-800 shrink-0">
              <span
                className={`w-2 h-2 rounded-full ${
                  storeStatus.open ? 'bg-emerald-600' : 'bg-amber-500'
                }`}
              />
              {storeStatus.open ? 'Open Now' : 'Opens 7 AM'}
            </span>
          </div>

          <div className="space-y-1">
            <p className="text-[11px] font-semibold text-stone-400 uppercase tracking-widest px-2 mb-2">
              Navigation
            </p>
            {NAV_LINKS.map((link) => {
              const Icon = link.icon;
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-3.5 py-3 px-3.5 rounded-lg text-base font-semibold transition-colors ${
                    isActive
                      ? 'bg-primary-900 text-white'
                      : 'text-primary-950 hover:bg-white'
                  }`}
                >
                  <Icon
                    size={18}
                    className={isActive ? 'text-harvest-300' : 'text-primary-700'}
                  />
                  <span>{link.name}</span>
                </a>
              );
            })}
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-stone-200 space-y-3">
          <div className="flex items-center justify-between text-xs text-stone-600 px-1">
            <span className="inline-flex items-center gap-1.5">
              <Clock size={14} className="text-primary-700" /> Daily 7:00 AM – 6:00 PM
            </span>
            <a href={`tel:${PRIMARY_PHONE.replace(/\s+/g, '')}`} className="font-semibold text-primary-900">
              {PRIMARY_PHONE}
            </a>
          </div>
          <a
            href={whatsappUrl('Ayubowan! I would like to inquire about Saruliyadda products.')}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="btn-whatsapp w-full py-3.5 text-sm font-bold"
          >
            <Phone size={17} /> Chat on WhatsApp with Mr. Upul
          </a>
        </div>
      </div>
    </header>
  );
}
