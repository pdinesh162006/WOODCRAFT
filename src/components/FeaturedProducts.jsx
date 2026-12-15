import { ArrowRight, Eye } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { LUXURY_EASE, SectionHeader } from './MotionPrimitives';
import { OptimizedImage } from './OptimizedImage';
import { FEATURED_PRODUCTS, FURNITURE_CATEGORIES } from '../data/furnitureData';

export function FeaturedProducts({
  activeCategory,
  onSelectCategory,
  onViewProduct,
  onEnquireProduct,
}) {
  const prefersReducedMotion = useReducedMotion();
  const filterTabs = ['All', ...FURNITURE_CATEGORIES];

  const visibleProducts =
    activeCategory === 'All'
      ? FEATURED_PRODUCTS
      : FEATURED_PRODUCTS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="products"
      className="py-20 sm:py-24 lg:py-32 bg-[#F5F1E9] border-t border-[#30271F]/8"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-8 lg:mb-10">
          <SectionHeader
            eyebrow="Signature Craftsmanship"
            title="Featured Products"
            description="Discover bespoke living, bedroom, dining, office, and custom furniture pieces—crafted with enduring proportion and honest materials."
          />

          {/* Interactive Collection Filter */}
          <div
            role="tablist"
            aria-label="Filter featured products by category"
            className="flex flex-wrap gap-2"
          >
            {filterTabs.map((tab) => {
              const selected = activeCategory === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => onSelectCategory(tab)}
                  className={`px-3.5 sm:px-4 py-2 text-[11px] sm:text-xs uppercase tracking-[0.15em] font-medium transition-colors cursor-pointer border ${
                    selected
                      ? 'bg-[#353B25] text-white border-[#353B25]'
                      : 'bg-white/80 text-[#30271F]/85 border-[#30271F]/12 hover:border-[#76563E] hover:text-[#30271F]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Catalog Count Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-[#30271F]/10 text-xs">
          <p className="uppercase tracking-[0.18em] text-[#76563E] font-medium">
            Showing {visibleProducts.length}{' '}
            {activeCategory === 'All'
              ? 'Signature Pieces Across All 5 Collections'
              : `${activeCategory} Pieces`}
          </p>
          {activeCategory !== 'All' && (
            <button
              type="button"
              onClick={() => onSelectCategory('All')}
              className="uppercase tracking-[0.16em] text-[#353B25] hover:text-[#30271F] font-medium underline underline-offset-4 cursor-pointer"
            >
              View All {FEATURED_PRODUCTS.length} Products
            </button>
          )}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.18, ease: LUXURY_EASE }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6 xl:gap-7"
          >
            {visibleProducts.map((product, index) => (
              <motion.article
                key={product.id}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.34,
                  delay: prefersReducedMotion ? 0 : Math.min(index, 7) * 0.025,
                  ease: LUXURY_EASE,
                }}
                className="group bg-white border border-[#30271F]/10 flex flex-col justify-between h-full overflow-hidden transition-shadow duration-300 hover:border-[#76563E]/40 hover:shadow-[0_22px_50px_-26px_rgba(48,39,31,0.25)]"
              >
                <div className="flex-1 flex flex-col">
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#E8DFD1]">
                    <OptimizedImage
                      src={product.image}
                      alt={product.alt}
                      objectPosition={product.objectPosition || 'object-center'}
                      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, (max-width: 1279px) 34vw, 25vw"
                      className="transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    />
                    <span className="absolute top-3.5 left-3.5 bg-[#F5F1E9]/94 backdrop-blur-xs px-2.5 py-1 text-[9.5px] uppercase tracking-[0.18em] text-[#30271F] font-medium border border-[#30271F]/8">
                      {product.category}
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-serif text-[1.32rem] xl:text-[1.38rem] font-medium text-[#30271F] leading-snug">
                        {product.name}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#30271F]/72 line-clamp-2">
                        {product.summary}
                      </p>
                    </div>

                    <div className="mt-4 pt-3.5 border-t border-[#30271F]/10 space-y-2">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-[10px] uppercase tracking-[0.16em] text-[#76563E] font-medium">
                          Price
                        </span>
                        <span className="font-serif text-[1.3rem] font-semibold text-[#30271F] tabular-nums leading-none">
                          {product.price}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2 text-[11px] text-[#30271F]/70">
                        <span className="truncate">{product.material}</span>
                        <span className="font-medium text-[#30271F]/90 shrink-0">
                          {product.specValue}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-0.5 grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => onViewProduct(product)}
                    className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2.5 border border-[#30271F]/20 bg-[#F5F1E9]/70 hover:bg-[#E8DFD1]/80 hover:border-[#76563E] text-[#30271F] text-[10.5px] uppercase tracking-[0.11em] font-medium transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Eye className="w-3.5 h-3.5 text-[#76563E] shrink-0" />
                    <span>View Details</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onEnquireProduct(product)}
                    className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2.5 bg-[#353B25] hover:bg-[#272C1B] text-white text-[10.5px] uppercase tracking-[0.11em] font-medium transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Enquire Now</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </button>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>

        {activeCategory !== 'All' && (
          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => onSelectCategory('All')}
              className="inline-flex items-center gap-2 px-6 py-3 border border-[#30271F]/25 hover:border-[#353B25] bg-white/70 hover:bg-white text-xs uppercase tracking-[0.18em] font-medium text-[#30271F] transition-colors cursor-pointer"
            >
              Show All {FEATURED_PRODUCTS.length} Featured Products
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
