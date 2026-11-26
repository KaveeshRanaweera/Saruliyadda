import React, { useState, useMemo } from 'react';
import {
  Stethoscope,
  Search,
  ChevronRight,
  Leaf,
  Phone,
  CheckCircle2,
  Eye,
  X,
} from 'lucide-react';
import { CLINIC_ISSUES } from '../data/content';
import { ALL_PRODUCTS } from '../data/products';
import { whatsappUrl } from '../utils/assets';

export default function PlantClinic({ onSelectProduct }) {
  const [selectedIssue, setSelectedIssue] = useState(CLINIC_ISSUES[0]);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredIssues = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return CLINIC_ISSUES;
    return CLINIC_ISSUES.filter(
      (issue) =>
        issue.symptom.toLowerCase().includes(query) ||
        issue.diagnosis.toLowerCase().includes(query) ||
        issue.keywords.some((k) => query.includes(k) || k.includes(query))
    );
  }, [searchQuery]);

  const recommendedProducts = useMemo(() => {
    if (!selectedIssue) return [];
    return selectedIssue.recommendedProductIds
      .map((id) => ALL_PRODUCTS.find((p) => p.id === id))
      .filter(Boolean);
  }, [selectedIssue]);

  return (
    <section id="clinic" className="py-16 md:py-24 bg-white border-y border-stone-200/70 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-14">
          <div className="section-eyebrow bg-primary-50 text-primary-800 border-primary-200 mb-4">
            <Stethoscope size={14} className="text-primary-600" />
            <span>Plant Care &amp; Symptom Guide</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-primary-950 mb-4 leading-tight">
            Diagnose Common Plant Issues
          </h2>
          <p className="text-stone-600 text-sm sm:text-lg mb-7">
            Search or select a symptom below to view the likely cause, field-tested remedies, and exact products stocked at Saruliyadda.
          </p>

          {/* Search Symptoms */}
          <div className="relative max-w-lg mx-auto">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none"
            />
            <input
              type="text"
              placeholder="Search symptom (e.g. yellow leaves, pests, wilting, root rot)..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                const firstMatch = CLINIC_ISSUES.find(
                  (issue) =>
                    issue.symptom.toLowerCase().includes(e.target.value.toLowerCase()) ||
                    issue.keywords.some((k) => e.target.value.toLowerCase().includes(k))
                );
                if (firstMatch) setSelectedIssue(firstMatch);
              }}
              className="w-full pl-11 pr-10 py-3.5 rounded-full border border-stone-200 bg-cream focus:bg-white focus:border-primary-600 focus:ring-4 focus:ring-primary-100 outline-none transition-all text-sm sm:text-base text-stone-800 shadow-sm"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear symptom search"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-primary-800 p-1"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 max-w-6xl mx-auto items-stretch">
          {/* Symptom Selector */}
          <div className="lg:col-span-5 space-y-2.5">
            {filteredIssues.length > 0 ? (
              filteredIssues.map((issue) => {
                const isSelected = selectedIssue?.id === issue.id;
                return (
                  <button
                    key={issue.id}
                    type="button"
                    onClick={() => setSelectedIssue(issue)}
                    className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all duration-200 flex items-center justify-between gap-3 group ${
                      isSelected
                        ? 'bg-primary-900 border-primary-900 text-white shadow-elevated'
                        : 'bg-cream border-stone-200/80 hover:border-primary-300 hover:bg-primary-50/40 text-primary-950'
                    }`}
                  >
                    <div>
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider block mb-1 ${
                          isSelected ? 'text-harvest-300' : 'text-primary-600'
                        }`}
                      >
                        {issue.severity}
                      </span>
                      <span className="font-semibold text-base sm:text-lg block">
                        {issue.symptom}
                      </span>
                    </div>
                    <ChevronRight
                      size={18}
                      className={`shrink-0 transition-transform ${
                        isSelected
                          ? 'text-harvest-300 translate-x-0.5'
                          : 'text-stone-400 group-hover:text-primary-700'
                      }`}
                    />
                  </button>
                );
              })
            ) : (
              <div className="bg-cream rounded-2xl p-8 text-center border border-stone-200 h-full flex flex-col justify-center">
                <p className="text-stone-600 font-medium mb-3">
                  No matching symptom found for “{searchQuery}”.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedIssue(CLINIC_ISSUES[0]);
                  }}
                  className="text-primary-700 font-semibold text-sm hover:underline"
                >
                  Show all 6 common symptoms
                </button>
              </div>
            )}
          </div>

          {/* Care Guidance & Product Recommendations */}
          <div className="lg:col-span-7 bg-cream rounded-3xl p-6 sm:p-8 md:p-10 border border-stone-200/80 shadow-card flex flex-col justify-between">
            {selectedIssue ? (
              <div key={selectedIssue.id} className="animate-fade-in space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-stone-200/80">
                  <span className="inline-flex items-center gap-1.5 bg-harvest-100 text-harvest-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                    <Leaf size={13} />
                    {selectedIssue.severity}
                  </span>
                  <span className="text-xs font-medium text-stone-500">
                    Symptom: {selectedIssue.symptom}
                  </span>
                </div>

                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-primary-950 mb-2">
                    {selectedIssue.diagnosis}
                  </h3>
                  <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
                    {selectedIssue.cause}
                  </p>
                </div>

                <div className="bg-white rounded-2xl p-5 border border-primary-100 shadow-sm">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-primary-700 mb-2 flex items-center gap-1.5">
                    <CheckCircle2 size={15} className="text-primary-600" />
                    Recommended Treatment
                  </h4>
                  <p className="text-stone-700 text-sm sm:text-base leading-relaxed">
                    {selectedIssue.solution}
                  </p>
                </div>

                {/* Clickable Recommended Products */}
                {recommendedProducts.length > 0 && (
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3">
                      Recommended From Our Stock (Click to Inspect)
                    </h4>
                    <div className="grid sm:grid-cols-3 gap-2.5">
                      {recommendedProducts.map((prod) => (
                        <button
                          key={prod.id}
                          type="button"
                          onClick={() => onSelectProduct && onSelectProduct(prod)}
                          className="flex items-center gap-3 p-2.5 bg-white hover:bg-primary-50 border border-stone-200 hover:border-primary-300 rounded-xl text-left transition-all group"
                        >
                          <img
                            src={prod.img}
                            alt={prod.name}
                            className={`w-10 h-10 object-contain rounded-lg bg-cream p-1 shrink-0 ${
                              prod.imageClass || ''
                            }`}
                          />
                          <div className="min-w-0 flex-1">
                            <span className="block text-xs font-semibold text-primary-950 truncate group-hover:text-primary-700">
                              {prod.name}
                            </span>
                            <span className="inline-flex items-center gap-1 text-[10px] text-stone-500">
                              <Eye size={10} /> Quick View
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <a
                    href={whatsappUrl(
                      `Ayubowan! My plant is showing "${selectedIssue.symptom}" (${selectedIssue.diagnosis}). Could Mr. Upul advise on the right treatment?`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-whatsapp flex-1 py-3 text-sm font-bold"
                  >
                    <Phone size={16} />
                    <span>Consult Mr. Upul on WhatsApp</span>
                  </a>
                  <a
                    href="#products"
                    className="btn-secondary flex-1 py-3 text-sm font-semibold"
                  >
                    Browse Full Catalog
                  </a>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
