import React, { useState, useEffect } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TrustBar from './components/TrustBar';
import SignatureCompost from './components/SignatureCompost';
import ProductCatalog from './components/ProductCatalog';
import PlantClinic from './components/PlantClinic';
import SoilCalculator from './components/SoilCalculator';
import PlantingCalendar from './components/PlantingCalendar';
import TrustedBrands from './components/TrustedBrands';
import Testimonials from './components/Testimonials';
import AboutSection from './components/AboutSection';
import StoresSection from './components/StoresSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ProductModal from './components/ProductModal';
import { whatsappUrl } from './utils/assets';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 480);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-cream font-sans text-stone-800 overflow-x-hidden flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[120] focus:bg-primary-950 focus:text-white focus:px-4 focus:py-2 focus:rounded-lg focus:text-sm focus:font-semibold focus:shadow-lg"
      >
        Skip to main content
      </a>
      <Navbar />

      <main id="main-content" className="flex-1">
        <HeroSection />
        <TrustBar />
        <SignatureCompost onSelectProduct={setSelectedProduct} />
        <ProductCatalog
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onSelectProduct={setSelectedProduct}
        />
        <PlantClinic onSelectProduct={setSelectedProduct} />
        <SoilCalculator />
        <PlantingCalendar />
        <TrustedBrands onNavigateCategory={setActiveCategory} />
        <Testimonials />
        <AboutSection />
        <StoresSection />
        <ContactSection />
      </main>

      <Footer onNavigateCategory={setActiveCategory} />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className={`fixed bottom-20 right-4 sm:bottom-24 sm:right-6 w-10 h-10 bg-white text-primary-950 rounded-lg flex items-center justify-center shadow-elevated border border-stone-200 hover:bg-stone-50 transition-all duration-300 z-40 ${
          showScrollTop
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        <ArrowUp size={18} />
      </button>

      <a
        href={whatsappUrl('Ayubowan! I would like to ask about Saruliyadda products.')}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 h-11 px-4 bg-[#1E8E4E] hover:bg-[#177740] text-white rounded-lg flex items-center gap-2 shadow-elevated hover:-translate-y-0.5 transition-all duration-200 z-40 font-semibold text-sm"
      >
        <MessageCircle size={18} />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}
