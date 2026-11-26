import React, { useState, useMemo } from 'react';
import { Search, X, Eye, ChevronDown } from 'lucide-react';
import { ALL_PRODUCTS, PRODUCT_CATEGORIES } from '../data/products';
import { img } from '../utils/assets';

const INITIAL_VISIBLE_ALL = 12;

export default function ProductCatalog({
  activeCategory,
  onCategoryChange,
  onSelectProduct,
}) {
  const [search, setSearch] = useState('');
  const [showAllInDefault, setShowAllInDefault] = useState(false);

  const categoryCounts = useMemo(() => {
    const counts = { all: ALL_PRODUCTS.length };
    for (const product of ALL_PRODUCTS) {
      counts[product.cat] = (counts[product.cat] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    return ALL_PRODUCTS.filter((p) => {
      const matchCat = activeCategory === 'all' || p.cat === activeCategory;
      if (!matchCat) return false;
      if (!query) return true;
      return (
        p.name.toLowerCase().includes(query) ||
        (p.brand && p.brand.toLowerCase().includes(query)) ||
        (p.badge && p.badge.toLowerCase().includes(query)) ||
        p.desc.toLowerCase().includes(query)
      );
    });
  }, [activeCategory, search]);

  const isDefaultCollapsed =
    activeCategory === 'all' && !search.trim() && !showAllInDefault;

  const visibleProducts = isDefaultCollapsed
    ? filteredProducts.slice(0, INITIAL_VISIBLE_ALL)
    : filteredProducts;

  const handleCategoryClick = (categoryId) => {
    onCategoryChange(categoryId);
    setShowAllInDefault(false);
  };

  return (
    <section id="products" className="py-16 md:py-24 bg-cream relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div>
          {/* Header + Search Bar Row */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <div className="eyebrow-label mb-3">
                <span className="w-6 h-px bg-primary-600" aria-hidden="true" />
                <span>Product Catalog</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-primary-950 leading-tight">
                Garden &amp; Agricultural Supplies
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
                placeholder="Search products, brands, or NPK..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Search products"
                className="w-full pl-10 pr-10 py-2.5 rounded-lg border border-stone-300 bg-white focus:border-primary-600 focus:ring-4 focus:ring-primary-100 outline-none transition-all text-sm text-stone-800"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-primary-800 p-1 rounded-md hover:bg-stone-100"
                >
                  <X size={16} />
                </button>
              )}
            </div>
          </div>

          {/* Category Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-stone-200">
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide w-full lg:w-auto">
              {PRODUCT_CATEGORIES.map((cat) => {
                const isSelected = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleCategoryClick(cat.id)}
                    className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 border flex items-center gap-2 ${
                      isSelected
                        ? 'bg-primary-900 text-white border-primary-900'
                        : 'bg-white text-stone-700 border-stone-200 hover:border-primary-400 hover:text-primary-950'
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span
                      className={`text-[11px] px-1.5 py-0.5 rounded font-semibold ${
                        isSelected
                          ? 'bg-white/15 text-white'
                          : 'bg-stone-100 text-stone-500'
                      }`}
                    >
                      {categoryCounts[cat.id] || 0}
                    </span>
                  </button>
                );
              })}
            </div>

            <span className="text-xs font-medium text-stone-500">
              Showing {visibleProducts.length} of {filteredProducts.length} products
            </span>
          </div>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="max-w-lg mx-auto text-center py-14 px-6 bg-white rounded-xl border border-stone-200">
              <Search size={36} className="mx-auto mb-3 text-stone-300" />
              <h3 className="text-xl font-serif font-bold text-primary-950 mb-2">
                No matching products found
              </h3>
              <p className="text-sm text-stone-600 mb-5">
                Try searching with another term or clear your category filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  onCategoryChange('all');
                }}
                className="btn-secondary py-2 px-5 text-sm"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 min-[360px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
                {visibleProducts.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="text-left bg-white p-3.5 sm:p-4 rounded-xl border border-stone-200 hover:border-primary-500 shadow-soft hover:shadow-elevated transition-all duration-200 flex flex-col h-full group cursor-pointer"
                  >
                    <div className="aspect-square w-full bg-cream rounded-lg mb-3 overflow-hidden flex items-center justify-center p-3 relative border border-stone-100">
                      {product.badge && (
                        <span className="absolute top-2 left-2 z-10 bg-white text-primary-900 border border-stone-200 text-[10px] font-semibold px-2 py-0.5 rounded">
                          {product.badge}
                        </span>
                      )}
                      <div className="hidden sm:flex absolute inset-0 bg-primary-950/10 opacity-0 group-hover:opacity-100 transition-opacity z-10 items-center justify-center">
                        <span className="bg-white text-primary-950 text-xs font-semibold px-3 py-1.5 rounded-lg shadow-sm inline-flex items-center gap-1.5">
                          <Eye size={14} /> Details
                        </span>
                      </div>
                      <img
                        src={product.img}
                        alt={product.name}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = img('HomePageImages/Logo.png');
                        }}
                        className={`max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-300 ${
                          product.imageClass || ''
                        }`}
                      />
                    </div>

                    <div className="mt-auto">
                      <span className="text-[10px] sm:text-[11px] font-semibold text-primary-700 uppercase tracking-wider block mb-0.5 truncate">
                        {product.brand}
                      </span>
                      <h3 className="font-semibold text-primary-950 leading-snug text-sm sm:text-base line-clamp-2 group-hover:text-primary-700 transition-colors">
                        {product.name}
                      </h3>
                    </div>
                  </button>
                ))}
              </div>

              {activeCategory === 'all' &&
                !search.trim() &&
                filteredProducts.length > INITIAL_VISIBLE_ALL && (
                  <div className="text-center mt-10">
                    <button
                      type="button"
                      onClick={() => setShowAllInDefault((prev) => !prev)}
                      className="btn-secondary px-7 py-2.5 text-sm font-semibold inline-flex items-center gap-2"
                    >
                      <span>
                        {showAllInDefault
                          ? 'Show Featured 12 Products'
                          : `View All ${filteredProducts.length} Products`}
                      </span>
                      <ChevronDown
                        size={16}
                        className={`transition-transform duration-200 ${
                          showAllInDefault ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>
                )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
