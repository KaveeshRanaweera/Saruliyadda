import React, { useState, useMemo } from 'react';
import { ShoppingBag, Search, X, Eye, ChevronDown } from 'lucide-react';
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
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-12">
          <div className="section-eyebrow bg-white text-primary-800 border-stone-200 mb-4 shadow-sm">
            <ShoppingBag size={14} className="text-primary-600" />
            <span>Complete Catalog</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-primary-950 mb-4 leading-tight">
            Explore Our Garden Supplies
          </h2>
          <p className="text-stone-600 text-sm sm:text-lg leading-relaxed">
            Genuine organic soil media, controlled-release NPK blends, foliar tonics, and UV-stabilized nursery nets.
          </p>
        </div>

        {/* Category Filter Tabs + Search Row */}
        <div className="max-w-6xl mx-auto mb-8 space-y-5">
          <div className="flex justify-start lg:justify-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {PRODUCT_CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryClick(cat.id)}
                  className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 whitespace-nowrap shrink-0 border flex items-center gap-2 ${
                    isSelected
                      ? 'bg-primary-900 text-white border-primary-900 shadow-soft'
                      : 'bg-white text-stone-700 border-stone-200 hover:border-primary-300 hover:text-primary-900'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`text-[11px] px-2 py-0.5 rounded-full font-bold ${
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

          {/* Search Input & Count */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 max-w-2xl mx-auto">
            <div className="relative w-full">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none"
              />
              <input
                type="text"
                placeholder="Search by name, brand, or NPK (e.g. Yara, Orchid, 15-15-15)..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-11 pr-10 py-3 rounded-full border border-stone-200 bg-white focus:border-primary-600 focus:ring-4 focus:ring-primary-100 outline-none transition-all text-sm sm:text-base text-stone-800 shadow-sm"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  aria-label="Clear search"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-primary-800 p-1 rounded-full hover:bg-stone-100"
                >
                  <X size={16} />
                </button>
              )}
            </div>
          </div>

          <p className="text-center text-xs font-semibold text-stone-500 uppercase tracking-widest">
            Showing {visibleProducts.length} of {filteredProducts.length} matching products
          </p>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="max-w-lg mx-auto text-center py-16 px-6 bg-white rounded-3xl border border-stone-200/80 shadow-sm">
            <Search size={40} className="mx-auto mb-3 text-stone-300" />
            <h3 className="text-xl font-serif font-bold text-primary-950 mb-2">
              No matching products found
            </h3>
            <p className="text-sm text-stone-600 mb-5">
              Try a different keyword or browse all categories.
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
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5 md:gap-6 max-w-6xl mx-auto">
              {visibleProducts.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="text-left bg-white p-3 sm:p-4 rounded-2xl border border-stone-200/80 hover:border-primary-400 shadow-card hover:shadow-elevated transition-all duration-300 flex flex-col h-full group cursor-pointer"
                >
                  <div className="aspect-square w-full bg-cream rounded-xl mb-3 sm:mb-4 overflow-hidden flex items-center justify-center p-3 sm:p-4 relative border border-stone-100">
                    {product.badge && (
                      <span className="absolute top-2 left-2 z-10 bg-white/95 backdrop-blur-sm text-primary-900 border border-stone-200/80 text-[10px] font-semibold px-2 py-0.5 rounded-full shadow-sm">
                        {product.badge}
                      </span>
                    )}
                    <div className="hidden sm:flex absolute inset-0 bg-primary-950/10 opacity-0 group-hover:opacity-100 transition-opacity z-10 items-center justify-center">
                      <span className="bg-white text-primary-950 text-xs font-semibold px-3.5 py-1.5 rounded-full shadow-md transform translate-y-2 group-hover:translate-y-0 transition-transform inline-flex items-center gap-1.5">
                        <Eye size={14} /> Quick View
                      </span>
                    </div>
                    <img
                      src={product.img}
                      alt={product.name}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.src = img('HomePageImages/Logo.png');
                      }}
                      className={`max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-500 ${
                        product.imageClass || ''
                      }`}
                    />
                  </div>

                  <div className="mt-auto px-1 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] sm:text-xs font-semibold text-primary-600 uppercase tracking-wider block mb-1 truncate">
                        {product.brand}
                      </span>
                      <h3 className="font-semibold text-primary-950 leading-snug text-sm sm:text-base line-clamp-2 group-hover:text-primary-700 transition-colors">
                        {product.name}
                      </h3>
                    </div>
                    <span className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-medium text-stone-500 group-hover:text-primary-700">
                      View details &rarr;
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {/* Expand / Collapse All Products */}
            {activeCategory === 'all' && !search.trim() && filteredProducts.length > INITIAL_VISIBLE_ALL && (
              <div className="text-center mt-10">
                <button
                  type="button"
                  onClick={() => setShowAllInDefault((prev) => !prev)}
                  className="btn-secondary px-7 py-3 text-sm font-semibold inline-flex items-center gap-2"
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
    </section>
  );
}
