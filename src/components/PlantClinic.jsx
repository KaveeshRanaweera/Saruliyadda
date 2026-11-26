import React, { useState, useMemo, useRef } from 'react';
import {
  Search,
  ChevronRight,
  Phone,
  CheckCircle2,
  Eye,
  X,
} from 'lucide-react';
import { CLINIC_ISSUES } from '../data/content';
import { ALL_PRODUCTS } from '../data/products';
import { img, whatsappUrl } from '../utils/assets';

export default function PlantClinic({ onSelectProduct }) {
  const [selectedIssue, setSelectedIssue] = useState(CLINIC_ISSUES[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const detailPanelRef = useRef(null);

  const handleSelectIssue = (issue) => {
    setSelectedIssue(issue);
    if (typeof window !== 'undefined' && window.innerWidth < 1024 && detailPanelRef.current) {
      detailPanelRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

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
    <section id="clinic" className="py-16 md:py-24 bg-white border-y border-stone-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-xl">
              <div className="eyebrow-label mb-3">
                <span className="w-6 h-px bg-primary-600" aria-hidden="true" />
                <span>Plant Care &amp; Symptom Guide</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-primary-950 leading-tight">
                Diagnose Common Plant Issues
              </h2>
            </div>

            <div className="relative w-full lg:w-96">
              <Search
                size={18}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none"
              />
              <input
                type="text"
                maxLength={100}
                placeholder="Search symptom (e.g. yellow leaves, pests)..."
                value={searchQuery}
                aria-label="Search plant symptoms"
                onChange={(e) => {
                  const val = e.target.value;
                  setSearchQuery(val);
                  const firstMatch = CLINIC_ISSUES.find(
                    (issue) =>
                      issue.symptom.toLowerCase().includes(val.toLowerCase()) ||
                      issue.keywords.some((k) => val.toLowerCase().includes(k))
                  );
                  if (firstMatch) setSelectedIssue(firstMatch);
                }}
                className="w-full pl-10 pr-10 py-2.5 rounded-lg border border-stone-300 bg-cream focus:bg-white focus:border-primary-600 focus:ring-4 focus:ring-primary-100 outline-none transition-all text-sm text-stone-800"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear symptom search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-primary-800 p-1"
                >
                  <X size={16} />
                </button>
              )}
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 content-start">
              {filteredIssues.length > 0 ? (
                filteredIssues.map((issue) => {
                  const isSelected = selectedIssue?.id === issue.id;
                  return (
                    <button
                      key={issue.id}
                      type="button"
                      onClick={() => handleSelectIssue(issue)}
                      className={`w-full text-left p-4 rounded-xl border transition-all duration-200 flex items-center justify-between gap-3 group ${
                        isSelected
                          ? 'bg-primary-900 border-primary-900 text-white shadow-soft'
                          : 'bg-cream border-stone-200 hover:border-primary-400 text-primary-950'
                      }`}
                    >
                      <div>
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider block mb-1 ${
                            isSelected ? 'text-harvest-300' : 'text-primary-700'
                          }`}
                        >
                          {issue.severity}
                        </span>
                        <span className="font-semibold text-base block">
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
                <div className="bg-cream rounded-xl p-8 text-center border border-stone-200 h-full flex flex-col justify-center">
                  <p className="text-stone-600 font-medium mb-3">
                    No matching symptom found for “{searchQuery}”.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedIssue(CLINIC_ISSUES[0]);
                    }}
                    className="text-primary-800 font-semibold text-sm hover:underline"
                  >
                    Show all 6 common symptoms
                  </button>
                </div>
              )}
            </div>

            <div ref={detailPanelRef} className="lg:col-span-7 bg-cream rounded-xl p-5 sm:p-8 border border-stone-200 flex flex-col justify-between">
              {selectedIssue ? (
                <div key={selectedIssue.id} className="animate-fade-in space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-stone-200">
                    <span className="inline-flex items-center bg-harvest-100 text-harvest-700 px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider">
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

                  <div className="bg-white rounded-xl p-5 border border-stone-200">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-primary-800 mb-2 flex items-center gap-1.5">
                      <CheckCircle2 size={15} className="text-primary-700" />
                      Recommended Treatment
                    </h4>
                    <p className="text-stone-700 text-sm sm:text-base leading-relaxed">
                      {selectedIssue.solution}
                    </p>
                  </div>

                  {recommendedProducts.length > 0 && (
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-2.5">
                        Recommended From Our Stock
                      </h4>
                      <div className="grid sm:grid-cols-3 gap-2.5">
                        {recommendedProducts.map((prod) => (
                          <button
                            key={prod.id}
                            type="button"
                            onClick={() => onSelectProduct && onSelectProduct(prod)}
                            className="flex items-center gap-3 p-2.5 bg-white hover:border-primary-400 border border-stone-200 rounded-lg text-left transition-colors group"
                          >
                            <img
                              src={prod.img}
                              alt={prod.name}
                              onError={(e) => {
                                e.currentTarget.onerror = null;
                                e.currentTarget.src = img('HomePageImages/Logo.png');
                              }}
                              className={`w-10 h-10 object-contain rounded bg-cream p-1 shrink-0 ${
                                prod.imageClass || ''
                              }`}
                            />
                            <div className="min-w-0 flex-1">
                              <span className="block text-xs font-semibold text-primary-950 truncate group-hover:text-primary-700">
                                {prod.name}
                              </span>
                              <span className="inline-flex items-center gap-1 text-[10px] text-stone-500">
                                <Eye size={10} /> View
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
                        `Ayubowan! My plant is showing "${selectedIssue.symptom}" (${selectedIssue.diagnosis}). Could your team advise on the right treatment?`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-whatsapp flex-1 py-3 text-sm font-semibold"
                    >
                      <Phone size={16} />
                      <span>Consult via WhatsApp</span>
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
      </div>
    </section>
  );
}
