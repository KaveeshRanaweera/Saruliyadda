import React, { useState } from 'react';
import { Phone, Mail, Copy, Check, ExternalLink } from 'lucide-react';
import {
  img,
  whatsappUrl,
  PRIMARY_PHONE,
  SECONDARY_PHONE,
  CONTACT_EMAIL,
} from '../utils/assets';

const INQUIRY_TOPICS = [
  'Product Inquiry & Pricing',
  'Bulk Compost & Delivery',
  'Plant Care Advice',
  'Branch Stock Check (Kadawatha / Makola)',
];

function sanitizeSingleLine(value, maxLen) {
  return value.replace(/[\r\n]+/g, ' ').trim().slice(0, maxLen);
}

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    topic: INQUIRY_TOPICS[0],
    message: '',
  });
  const [errorMsg, setErrorMsg] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const safeTopic = INQUIRY_TOPICS.includes(formData.topic)
    ? formData.topic
    : INQUIRY_TOPICS[0];

  const validateAndFormat = () => {
    const cleanName = sanitizeSingleLine(formData.name, 80);
    const cleanContact = sanitizeSingleLine(formData.contact, 80);
    const cleanMessage = formData.message.trim().slice(0, 1000);

    if (!cleanName || !cleanMessage) {
      setErrorMsg('Please enter your name and message before sending.');
      return null;
    }

    setErrorMsg('');
    const lines = [
      'Ayubowan Saruliyadda!',
      `Name: ${cleanName}`,
      cleanContact ? `Contact: ${cleanContact}` : null,
      `Topic: ${safeTopic}`,
      `Message: ${cleanMessage}`,
    ].filter(Boolean);

    return {
      cleanName,
      body: lines.join('\n'),
    };
  };

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    const payload = validateAndFormat();
    if (!payload) return;
    window.open(whatsappUrl(payload.body), '_blank', 'noopener,noreferrer');
  };

  const handleEmailFallback = () => {
    const payload = validateAndFormat();
    if (!payload) return;
    const subject = `[Saruliyadda Website] ${safeTopic} - ${payload.cleanName}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(payload.body)}`;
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
        className="absolute inset-0 opacity-[0.05] bg-cover bg-center"
        style={{ backgroundImage: `url('${img('HomePageImages/fruit 2.jpg')}')` }}
      />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center max-w-6xl mx-auto">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="w-6 h-px bg-harvest-300" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-[0.18em] uppercase text-harvest-300">
                Get in Touch
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-4 leading-tight">
              We’d Love to Hear From You
            </h2>
            <p className="text-primary-200/90 text-sm sm:text-base mb-8 leading-relaxed">
              Have questions about our products or need gardening advice? Reach us by phone, WhatsApp, or email, or visit either branch.
            </p>

            <div className="space-y-4">
              <div className="bg-white/5 border border-white/10 rounded-xl p-4 sm:p-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/10 text-harvest-300 flex items-center justify-center shrink-0">
                  <Phone size={19} />
                </div>
                <div>
                  <strong className="block text-sm font-semibold text-white mb-1">
                    Phone &amp; Hotline
                  </strong>
                  <div className="flex flex-col gap-1 text-sm text-primary-100">
                    <a
                      href={`tel:${PRIMARY_PHONE.replace(/\s+/g, '')}`}
                      className="hover:text-harvest-300 transition-colors font-medium"
                    >
                      {PRIMARY_PHONE}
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

              <div className="bg-white/5 border border-white/10 rounded-xl p-4 sm:p-5 flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-white/10 text-harvest-300 flex items-center justify-center shrink-0">
                    <Mail size={19} />
                  </div>
                  <div className="min-w-0">
                    <strong className="block text-sm font-semibold text-white mb-1">
                      Email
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
                  className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-medium text-white transition-colors"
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

          <div className="lg:col-span-7">
            <div className="bg-white text-primary-950 p-6 sm:p-8 md:p-10 rounded-xl shadow-2xl border border-stone-200">
              <div className="mb-6">
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-primary-950 mb-1.5">
                  Send an Inquiry
                </h3>
                <p className="text-xs sm:text-sm text-stone-500">
                  Your message opens directly in WhatsApp or your email app—no third-party data storage required.
                </p>
              </div>

              <form onSubmit={handleWhatsAppSubmit} noValidate className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-stone-600 mb-1.5">
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      maxLength={80}
                      placeholder="e.g. Kasun Perera"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="w-full px-3.5 py-2.5 bg-cream border border-stone-300 rounded-lg focus:bg-white focus:border-primary-600 focus:ring-4 focus:ring-primary-100 outline-none transition-all text-sm text-primary-950"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-info" className="block text-xs font-semibold text-stone-600 mb-1.5">
                      Phone or Email
                    </label>
                    <input
                      id="contact-info"
                      type="text"
                      maxLength={80}
                      placeholder="e.g. 077 123 4567"
                      value={formData.contact}
                      onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-cream border border-stone-300 rounded-lg focus:bg-white focus:border-primary-600 focus:ring-4 focus:ring-primary-100 outline-none transition-all text-sm text-primary-950"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-topic" className="block text-xs font-semibold text-stone-600 mb-1.5">
                    Inquiry Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={safeTopic}
                    onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-cream border border-stone-300 rounded-lg focus:bg-white focus:border-primary-600 focus:ring-4 focus:ring-primary-100 outline-none transition-all text-sm text-primary-950 cursor-pointer"
                  >
                    {INQUIRY_TOPICS.map((topic) => (
                      <option key={topic} value={topic}>
                        {topic}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-stone-600 mb-1.5">
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows="4"
                    maxLength={1000}
                    placeholder="Tell us what crops or plants you're growing, or which products you need..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    className="w-full px-3.5 py-2.5 bg-cream border border-stone-300 rounded-lg focus:bg-white focus:border-primary-600 focus:ring-4 focus:ring-primary-100 outline-none transition-all resize-none text-sm text-primary-950"
                  />
                </div>

                {errorMsg && (
                  <p role="alert" className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                    {errorMsg}
                  </p>
                )}

                <div className="grid sm:grid-cols-2 gap-3 pt-1">
                  <button
                    type="submit"
                    className="btn-whatsapp w-full py-3 text-sm font-semibold"
                  >
                    <Phone size={16} />
                    <span>Send via WhatsApp</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleEmailFallback}
                    className="btn-secondary w-full py-3 text-sm font-semibold"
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
