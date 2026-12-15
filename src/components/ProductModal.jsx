import { X, ArrowRight, Check } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { LUXURY_EASE } from './MotionPrimitives';
import { OptimizedImage } from './OptimizedImage';
import { useModalBehavior } from '../hooks/useModalBehavior';

export function ProductModal({ product, onClose, onEnquire, onFilterCategory }) {
  const prefersReducedMotion = useReducedMotion();

  useModalBehavior(Boolean(product), onClose);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
          className="fixed inset-0 z-50 bg-[#30271F]/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.35, ease: LUXURY_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl lg:max-w-[960px] bg-[#F5F1E9] border border-[#30271F]/15 shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12 my-auto"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product specification"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/95 hover:bg-white text-[#30271F] flex items-center justify-center shadow-sm cursor-pointer transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative aspect-[4/3] sm:aspect-[16/10] md:aspect-auto md:min-h-[460px] md:col-span-6 bg-[#E8DFD1] overflow-hidden">
              <div className="absolute inset-0">
                <OptimizedImage
                  src={product.image}
                  alt={product.alt}
                  objectPosition={product.objectPosition || 'object-center'}
                  sizes="(max-width: 767px) 100vw, 460px"
                />
              </div>
            </div>

            <div className="md:col-span-6 p-6 sm:p-8 lg:p-9 flex flex-col justify-between bg-[#F5F1E9]">
              <div className="space-y-5">
                <div className="pr-8">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#76563E] font-medium">
                    {product.category}
                  </p>
                  <h3
                    id="product-modal-title"
                    className="font-serif text-3xl sm:text-4xl font-medium text-[#30271F] mt-2 leading-tight"
                  >
                    {product.name}
                  </h3>
                </div>

                <p className="text-sm leading-relaxed text-[#30271F]/80">
                  {product.summary}
                </p>

                <div className="border-y border-[#30271F]/12 py-4 space-y-2.5 text-sm">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs uppercase tracking-[0.16em] text-[#76563E]">
                      Indicative Price
                    </span>
                    <span className="font-serif text-xl font-semibold text-[#30271F]">
                      {product.price}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs uppercase tracking-[0.16em] text-[#76563E]">
                      Material
                    </span>
                    <span className="font-medium text-[#30271F]">{product.material}</span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs uppercase tracking-[0.16em] text-[#76563E]">
                      {product.specLabel}
                    </span>
                    <span className="font-medium text-[#30271F]">{product.specValue}</span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs uppercase tracking-[0.16em] text-[#76563E]">
                      Finish Options
                    </span>
                    <span className="font-medium text-[#30271F] text-right">
                      {product.finish}
                    </span>
                  </div>
                </div>

                <ul className="space-y-2">
                  {product.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-xs sm:text-sm text-[#30271F]/82"
                    >
                      <Check className="w-4 h-4 text-[#353B25] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => onEnquire(product)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#353B25] hover:bg-[#272C1B] text-white text-[11px] sm:text-xs uppercase tracking-[0.15em] font-medium transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Enquire Now</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
                <button
                  type="button"
                  onClick={() => onFilterCategory(product.category)}
                  className="px-4 py-3.5 border border-[#30271F]/25 hover:border-[#353B25] text-[#30271F] text-[11px] sm:text-xs uppercase tracking-[0.14em] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {product.category}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
