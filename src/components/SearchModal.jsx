import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { LUXURY_EASE } from './MotionPrimitives';
import { OptimizedImage } from './OptimizedImage';
import { useModalBehavior } from '../hooks/useModalBehavior';
import { COLLECTIONS, FEATURED_PRODUCTS } from '../data/furnitureData';

export function SearchModal({
  isOpen,
  onClose,
  onSelectCollection,
  onSelectProduct,
}) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useModalBehavior(isOpen, onClose);

  useEffect(() => {
    if (!isOpen) return undefined;
    setQuery('');
    const timer = setTimeout(() => inputRef.current?.focus(), 60);
    return () => clearTimeout(timer);
  }, [isOpen]);

  const normalized = query.trim().toLowerCase();

  const matchingCollections = useMemo(() => {
    if (!normalized) return COLLECTIONS;
    return COLLECTIONS.filter(
      (c) =>
        c.title.toLowerCase().includes(normalized) ||
        c.description.toLowerCase().includes(normalized)
    );
  }, [normalized]);

  const matchingProducts = useMemo(() => {
    if (!normalized) return FEATURED_PRODUCTS;
    return FEATURED_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(normalized) ||
        p.category.toLowerCase().includes(normalized) ||
        p.material.toLowerCase().includes(normalized) ||
        p.specValue.toLowerCase().includes(normalized) ||
        p.specLabel.toLowerCase().includes(normalized) ||
        p.summary.toLowerCase().includes(normalized)
    );
  }, [normalized]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
          className="fixed inset-0 z-50 bg-[#30271F]/55 backdrop-blur-xs flex items-start justify-center p-4 sm:pt-20 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Search WOODCRAFT LIVING catalog"
          onClick={onClose}
        >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.3, ease: LUXURY_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-[#F5F1E9] border border-[#30271F]/15 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-5 sm:px-6 py-4 bg-white border-b border-[#30271F]/10">
              <Search className="w-5 h-5 text-[#76563E] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search furniture, solid wood, 3-door wardrobe, office..."
                aria-label="Search furniture collections and products"
                className="w-full bg-transparent text-sm sm:text-base text-[#30271F] placeholder:text-[#30271F]/45 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="w-9 h-9 rounded-full hover:bg-[#F5F1E9] flex items-center justify-center text-[#30271F] cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[68vh] overflow-y-auto p-5 sm:p-6 space-y-6">
              {matchingProducts.length === 0 && matchingCollections.length === 0 ? (
                <div className="py-10 text-center space-y-2">
                  <p className="font-serif text-2xl text-[#30271F]">No matching pieces found</p>
                  <p className="text-sm text-[#30271F]/70">
                    Try searching for &ldquo;Solid Wood&rdquo;, &ldquo;Sofa&rdquo;, &ldquo;Wardrobe&rdquo;, or &ldquo;Office&rdquo;.
                  </p>
                </div>
              ) : (
                <>
                  {matchingProducts.length > 0 && (
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.2em] text-[#76563E] font-medium mb-3">
                        Featured Pieces ({matchingProducts.length})
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {matchingProducts.map((product) => (
                          <button
                            key={product.id}
                            type="button"
                            onClick={() => {
                              onSelectProduct(product);
                              onClose();
                            }}
                            className="flex items-center gap-3.5 p-2.5 bg-white border border-[#30271F]/10 hover:border-[#353B25] transition-colors text-left cursor-pointer group"
                          >
                            <div className="w-16 h-16 shrink-0 overflow-hidden bg-[#E8DFD1]">
                              <OptimizedImage
                                src={product.image}
                                alt={product.name}
                                objectPosition={product.objectPosition || 'object-center'}
                                sizes="64px"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="font-serif text-lg font-medium text-[#30271F] truncate group-hover:text-[#353B25]">
                                {product.name}
                              </p>
                              <p className="text-xs text-[#76563E] truncate">
                                {product.price} • {product.material} • {product.specValue}
                              </p>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {matchingCollections.length > 0 && (
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.2em] text-[#76563E] font-medium mb-3">
                        Collections ({matchingCollections.length})
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {matchingCollections.map((col) => (
                          <button
                            key={col.id}
                            type="button"
                            onClick={() => {
                              onSelectCollection(col.title);
                              onClose();
                            }}
                            className="inline-flex items-center gap-2 px-4 py-2 bg-[#E8DFD1]/80 hover:bg-[#353B25] text-[#30271F] hover:text-white text-xs uppercase tracking-[0.15em] font-medium transition-colors cursor-pointer"
                          >
                            <span>{col.title}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
