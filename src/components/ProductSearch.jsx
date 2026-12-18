import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Phone, MessageCircle, Info, Filter } from 'lucide-react';
import { PRODUCTS_CATALOGUE } from '../data/products';
import { PRODUCT_CATEGORIES } from '../data/categories';
import { BUSINESS_INFO } from '../data/business';
import { buildProductWhatsAppUrl } from '../utils/whatsapp';

/**
 * Section 8: Product Search and Availability Enquiry
 * Searches a configurable local product catalogue without claiming live stock status
 * or offering medical diagnosis/dosage advice.
 */
export function ProductSearch() {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredProducts = useMemo(() => {
    const trimmed = query.trim().toLowerCase();

    return PRODUCTS_CATALOGUE.filter((item) => {
      const matchesCategory =
        selectedCategory === 'all' || item.categoryId === selectedCategory;

      if (!matchesCategory) return false;
      if (!trimmed) return true;

      const haystack = [
        item.name,
        item.category,
        item.description,
        ...(item.keywords || []),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(trimmed);
    });
  }, [query, selectedCategory]);

  const handleClear = () => {
    setQuery('');
    setSelectedCategory('all');
  };

  const hasActiveFilter = query.trim().length > 0 || selectedCategory !== 'all';

  return (
    <section
      id="product-search"
      aria-labelledby="product-search-heading"
      className="section-padding bg-surface-off border-y border-borderc"
    >
      <div className="section-container">
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-10">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary bg-primary-light px-3 py-1 rounded-full">
            Product Search &amp; Availability Enquiry
          </span>
          <h2
            id="product-search-heading"
            className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-ink tracking-tight"
          >
            Looking for a Medicine or Healthcare Product?
          </h2>
          <p className="text-ink-secondary text-base sm:text-lg leading-relaxed">
            Search our product categories or contact our store directly to enquire about a specific
            medicine or healthcare product.
          </p>
        </div>

        {/* Search & Category Filter Controls */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl border border-borderc shadow-card p-4 sm:p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-center">
            {/* Search Input */}
            <div className="md:col-span-6 relative">
              <label htmlFor="product-search-input" className="sr-only">
                Search products or categories
              </label>
              <Search
                className="w-5 h-5 text-ink-secondary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="product-search-input"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search medicines, soaps, toothpaste, saline, 1mg..."
                className="w-full pl-11 pr-10 py-3 rounded-xl border border-borderc bg-surface-off text-sm text-ink placeholder:text-ink-secondary/75 focus:bg-white focus:border-primary focus:outline-none transition-colors"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search text"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-secondary hover:text-ink p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Category Filter */}
            <div className="md:col-span-4 relative">
              <label htmlFor="product-category-filter" className="sr-only">
                Filter by product category
              </label>
              <Filter
                className="w-4 h-4 text-ink-secondary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <select
                id="product-category-filter"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-borderc bg-surface-off text-sm text-ink focus:bg-white focus:border-primary focus:outline-none transition-colors"
              >
                <option value="all">All Categories</option>
                {PRODUCT_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Clear Search Button */}
            <div className="md:col-span-2">
              <button
                type="button"
                onClick={handleClear}
                disabled={!hasActiveFilter}
                className="w-full py-3 px-4 rounded-xl border border-borderc text-sm font-semibold text-ink hover:bg-surface-off disabled:opacity-45 disabled:cursor-not-allowed transition-colors"
              >
                Clear
              </button>
            </div>
          </div>

          {/* Required Availability Notice */}
          <div className="mt-4 pt-3.5 border-t border-borderc flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-ink-secondary">
            <div className="inline-flex items-center gap-2">
              <Info className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
              <span>Please contact our store to confirm current product availability.</span>
            </div>
            <span className="font-medium text-ink">
              Showing {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'item' : 'items'}
            </span>
          </div>
        </div>

        {/* Search Results Area */}
        <AnimatePresence mode="wait">
          {filteredProducts.length > 0 ? (
            <motion.div
              key={`${selectedCategory}-${query}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {filteredProducts.map((product) => (
                <article
                  key={product.id}
                  className="bg-white rounded-2xl border border-borderc shadow-soft hover:shadow-card transition-all duration-300 flex flex-col overflow-hidden"
                >
                  {product.image && (
                    <div className="h-40 bg-surface-off border-b border-borderc overflow-hidden">
                      <img
                        src={product.image}
                        alt={`Illustrative ${product.name}`}
                        loading="lazy"
                        width={480}
                        height={320}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  <div className="p-5 flex flex-col flex-1">
                    <span className="inline-block self-start text-[11px] font-bold uppercase tracking-wider text-primary-dark bg-primary-light px-2.5 py-1 rounded-full mb-2.5">
                      {product.category}
                    </span>

                    <h3 className="font-heading text-lg font-bold text-ink mb-2">
                      {product.name}
                    </h3>

                    <p className="text-sm text-ink-secondary leading-relaxed mb-5 flex-1">
                      {product.description}
                    </p>

                    <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-borderc">
                      <a
                        href={buildProductWhatsAppUrl(product.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-primary hover:bg-primary-dark text-white text-xs sm:text-sm font-semibold transition-colors"
                      >
                        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>WhatsApp</span>
                      </a>

                      <a
                        href={BUSINESS_INFO.contact.phoneHref}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-surface-off hover:bg-primary-light text-ink border border-borderc text-xs sm:text-sm font-semibold transition-colors"
                      >
                        <Phone className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                        <span>Call Store</span>
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="empty-results"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="max-w-2xl mx-auto bg-white rounded-3xl border border-borderc shadow-soft p-8 text-center space-y-4"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary-light text-primary flex items-center justify-center mx-auto">
                <Search className="w-7 h-7" aria-hidden="true" />
              </div>
              <h3 className="font-heading text-xl font-bold text-ink">
                No matching catalogue entry found
              </h3>
              <p className="text-ink-secondary text-base leading-relaxed">
                Couldn&apos;t find the product you are looking for? Contact our store directly to
                check availability.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <a
                  href={buildProductWhatsAppUrl(query.trim() || 'a specific product')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primary hover:bg-primary-dark text-white text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>
                <a
                  href={BUSINESS_INFO.contact.phoneHref}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-surface-off hover:bg-primary-light text-ink border border-borderc text-sm font-semibold transition-colors"
                >
                  <Phone className="w-4 h-4 text-primary" aria-hidden="true" />
                  <span>Call {BUSINESS_INFO.contact.phoneDisplay}</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
