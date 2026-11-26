import React, { useState } from 'react';
import { Phone, Mail, Copy, Check, ExternalLink } from 'lucide-react';
import {
  img,
  whatsappUrl,
  PRIMARY_PHONE,
  SECONDARY_PHONE,
  CONTACT_EMAIL,
} from '../utils/assets';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    topic: 'Product Inquiry & Pricing',
    message: '',
  });
  const [copiedEmail, setCopiedEmail] = useState(false);

  const buildFormattedMessage = () => {
    const lines = [
      `Ayubowan Saruliyadda!`,
      `Name: ${formData.name || 'Customer'}`,
      formData.contact ? `Contact: ${formData.contact}` : null,
      `Topic: ${formData.topic}`,
      `Message: ${formData.message}`,
    ].filter(Boolean);
    return lines.join('\n');
  };

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    const url = whatsappUrl(buildFormattedMessage());
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleEmailFallback = () => {
    const subject = `[Saruliyadda Website] ${formData.topic} — ${formData.name || 'Inquiry'}`;
    const body = buildFormattedMessage();
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-primary-900 text-white relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.06] bg-cover bg-center"
        style={{ backgroundImage: `url('${img('HomePageImages/fruit 2.jpg')}')` }}
      />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center max-w-6xl mx-auto">
          {/* Left Info Column */}
          <div className="lg:col-span-5">
            <div className="section-eyebrow bg-white/10 text-harvest-300 border-white/15 mb-5">
              <Phone size={14} />
              <span>Get in Touch</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-4 leading-tight">
              We’d Love to Help Your Garden Grow
            </h2>
            <p className="text-primary-200/90 text-sm sm:text-base mb-8 leading-relaxed">
              Have questions about bulk compost delivery, orchid fertilizers, or plant care? Reach Mr. Upul and our team directly by phone, WhatsApp, or email.
            </p>

            <div className="space-y-4">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 sm:p-5 flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-white/10 text-harvest-300 flex items-center justify-center shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <strong className="block text-sm font-semibold text-white mb-1">
                    Hotline &amp; WhatsApp
                  </strong>
                  <div className="flex flex-col gap-1 text-sm text-primary-100">
                    <a
                      href={`tel:${PRIMARY_PHONE.replace(/\s+/g, '')}`}
                      className="hover:text-harvest-300 transition-colors font-medium"
                    >
                      {PRIMARY_PHONE} (Primary / WhatsApp)
                    </a>
                    <a
                      href={`tel:${SECONDARY_PHONE.replace(/\s+/g, '')}`}
                      className="hover:text-harvest-300 transition-colors font-medium"
                    >
                      {SECONDARY_PHONE}
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 sm:p-5 flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-white/10 text-harvest-300 flex items-center justify-center shrink-0">
                    <Mail size={20} />
                  </div>
                  <div className="min-w-0">
                    <strong className="block text-sm font-semibold text-white mb-1">
                      Email Address
                    </strong>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="text-sm text-primary-100 hover:text-harvest-300 transition-colors font-medium break-all"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-medium text-white transition-colors"
                >
                  {copiedEmail ? (
                    <>
                      <Check size={13} className="text-emerald-300" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Direct Inquiry Card */}
          <div className="lg:col-span-7">
            <div className="bg-white text-primary-950 p-6 sm:p-8 md:p-10 rounded-3xl shadow-2xl border border-stone-200/80">
              <div className="mb-6">
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-primary-950 mb-1.5">
                  Send an Inquiry
                </h3>
                <p className="text-xs sm:text-sm text-stone-500">
                  Compose your message below and send it straight to our WhatsApp counter or your email app.
                </p>
              </div>

              <form onSubmit={handleWhatsAppSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-stone-600 mb-1.5">
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="e.g. Kasun Perera"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="w-full px-4 py-3 bg-cream border border-stone-200 rounded-xl focus:bg-white focus:border-primary-600 focus:ring-4 focus:ring-primary-100 outline-none transition-all text-sm text-primary-950"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-info" className="block text-xs font-semibold text-stone-600 mb-1.5">
                      Phone or Email
                    </label>
                    <input
                      id="contact-info"
                      type="text"
                      placeholder="e.g. 077 123 4567"
                      value={formData.contact}
                      onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                      className="w-full px-4 py-3 bg-cream border border-stone-200 rounded-xl focus:bg-white focus:border-primary-600 focus:ring-4 focus:ring-primary-100 outline-none transition-all text-sm text-primary-950"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-topic" className="block text-xs font-semibold text-stone-600 mb-1.5">
                    Inquiry Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={formData.topic}
                    onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                    className="w-full px-4 py-3 bg-cream border border-stone-200 rounded-xl focus:bg-white focus:border-primary-600 focus:ring-4 focus:ring-primary-100 outline-none transition-all text-sm text-primary-950 cursor-pointer"
                  >
                    <option value="Product Inquiry & Pricing">Product Inquiry &amp; Pricing</option>
                    <option value="Bulk Compost & Delivery">Bulk Compost &amp; Delivery</option>
                    <option value="Plant Care Advice">Plant Care &amp; Fertilizer Advice</option>
                    <option value="Branch Pickup">Branch Stock Check (Kadawatha / Makola)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-stone-600 mb-1.5">
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows="4"
                    placeholder="Tell us what crops or plants you're growing, or which products you need..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    className="w-full px-4 py-3 bg-cream border border-stone-200 rounded-xl focus:bg-white focus:border-primary-600 focus:ring-4 focus:ring-primary-100 outline-none transition-all resize-none text-sm text-primary-950"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-3 pt-2">
                  <button
                    type="submit"
                    className="btn-whatsapp w-full py-3.5 text-sm font-bold"
                  >
                    <Phone size={16} />
                    <span>Send via WhatsApp</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleEmailFallback}
                    className="btn-secondary w-full py-3.5 text-sm font-semibold"
                  >
                    <Mail size={16} />
                    <span>Open Email App</span>
                    <ExternalLink size={13} className="opacity-60" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
