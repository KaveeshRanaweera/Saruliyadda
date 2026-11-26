import React, { useEffect } from 'react';
import { X, BadgeCheck, Phone, ShieldCheck } from 'lucide-react';
import { img, whatsappUrl } from '../utils/assets';

export default function ProductModal({ product, onClose }) {
  useEffect(() => {
    if (!product) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-primary-950/75 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <div
        className="bg-white rounded-3xl max-w-4xl w-full flex flex-col md:flex-row overflow-hidden shadow-2xl animate-modal-in my-auto relative max-h-[92vh] md:max-h-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/90 hover:bg-stone-100 text-stone-600 hover:text-primary-950 border border-stone-200 flex items-center justify-center shadow-sm transition-colors"
        >
          <X size={18} />
        </button>

        {/* Product Image Canvas */}
        <div className="w-full md:w-[46%] bg-cream p-6 sm:p-10 flex items-center justify-center relative shrink-0 border-b md:border-b-0 md:border-r border-stone-100">
          {product.badge && (
            <span className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full text-xs font-semibold text-primary-900 border border-stone-200 shadow-sm">
              {product.badge}
            </span>
          )}
          <img
            src={product.img}
            alt={product.name}
            onError={(e) => {
              e.currentTarget.src = img('HomePageImages/Logo.png');
            }}
            className={`w-full max-w-[200px] md:max-w-[280px] h-auto max-h-[210px] md:max-h-[360px] object-contain drop-shadow-md transition-transform duration-300 ${
              product.imageClass || ''
            }`}
          />
        </div>

        {/* Product Details */}
        <div className="w-full md:w-[54%] p-6 sm:p-8 md:p-10 flex flex-col justify-between overflow-y-auto">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3 pr-10">
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-primary-50 text-primary-800 border border-primary-100">
                {product.brand || product.cat}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-100">
                <ShieldCheck size={12} /> Genuine Stock
              </span>
            </div>

            <h2
              id="product-modal-title"
              className="font-serif text-2xl sm:text-3xl font-bold text-primary-950 mb-3 leading-tight"
            >
              {product.name}
            </h2>
            <div className="w-12 h-0.5 bg-harvest-400 rounded-full mb-4" />

            <p className="text-stone-600 text-sm sm:text-base leading-relaxed mb-6">
              {product.desc}
            </p>

            {product.spec && product.spec.length > 0 && (
              <div className="bg-cream rounded-2xl p-4 sm:p-5 border border-stone-200/80 mb-6">
                <h3 className="text-xs font-bold uppercase tracking-wider text-primary-900 mb-3 flex items-center gap-1.5">
                  <BadgeCheck size={15} className="text-primary-600" />
                  Specifications &amp; Usage
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {product.spec.map((item) => (
                    <li
                      key={item}
                      className="text-xs sm:text-sm text-stone-700 flex items-center gap-2 font-medium"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-500 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="pt-2 space-y-2.5">
            <a
              href={whatsappUrl(
                `Ayubowan! I would like to check pricing and availability for: ${product.name} (${product.brand}).`
              )}
              target="_blank"
              rel="noreferrer"
              className="btn-whatsapp w-full justify-center py-3.5 text-sm sm:text-base font-bold"
            >
              <Phone size={18} />
              <span>Inquire &amp; Order via WhatsApp</span>
            </a>
            <p className="text-center text-[11px] text-stone-500">
              Available at our Kadawatha &amp; Kiribathgoda branches or island-wide delivery
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
