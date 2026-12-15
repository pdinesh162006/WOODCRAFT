import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { LUXURY_EASE, SectionHeader } from './MotionPrimitives';
import { OptimizedImage } from './OptimizedImage';
import { COLLECTIONS } from '../data/furnitureData';

export function Collections({ onExploreCategory }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="collections"
      className="py-20 sm:py-24 lg:py-32 bg-[#F5F1E9] border-t border-[#30271F]/8"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 lg:mb-16">
          <SectionHeader
            eyebrow="Curated Categories"
            title="Our Collections"
            description="Five thoughtfully composed furniture lines tailored for residences, executive studios, and bespoke architectural interiors."
          />
          <p className="text-xs uppercase tracking-[0.2em] text-[#76563E] font-medium shrink-0">
            05 Signature Categories
          </p>
        </div>

        {/* 2 + 3 Balanced Editorial Grid across Desktop, Tablet, and Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-6 lg:gap-8">
          {COLLECTIONS.map((collection, index) => {
            const isTopRow = index < 2;
            const colSpanClass = isTopRow
              ? 'md:col-span-3 lg:col-span-6'
              : index === 4
                ? 'md:col-span-6 lg:col-span-4'
                : 'md:col-span-3 lg:col-span-4';
            const aspectClass = isTopRow ? 'aspect-[16/10]' : 'aspect-[4/3]';

            return (
              <motion.article
                key={collection.id}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.68,
                  delay: prefersReducedMotion ? 0 : index * 0.07,
                  ease: LUXURY_EASE,
                }}
                className={`${colSpanClass} group bg-white border border-[#30271F]/10 overflow-hidden flex flex-col h-full transition-shadow duration-300 hover:border-[#76563E]/35 hover:shadow-[0_24px_50px_-28px_rgba(48,39,31,0.24)]`}
              >
                <div className={`relative ${aspectClass} overflow-hidden bg-[#E8DFD1]`}>
                  <OptimizedImage
                    src={collection.image}
                    alt={collection.alt}
                    objectPosition={collection.objectPosition || 'object-center'}
                    sizes={
                      isTopRow
                        ? '(max-width: 767px) 100vw, 50vw'
                        : '(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 34vw'
                    }
                    className="transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#30271F]/35 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity"
                  />
                  <span className="absolute top-4 left-4 bg-[#F5F1E9]/94 backdrop-blur-xs px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#30271F] font-medium border border-[#30271F]/8">
                    {collection.eyebrow}
                  </span>
                </div>

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
                  <div>
                    <h3 className="font-serif text-2xl sm:text-[1.75rem] font-medium text-[#30271F] leading-snug">
                      {collection.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#30271F]/78">
                      {collection.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#30271F]/10 flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => onExploreCategory(collection.title)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#353B25] hover:bg-[#272C1B] text-white text-xs uppercase tracking-[0.18em] font-medium transition-colors cursor-pointer"
                    >
                      <span>Explore</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </button>
                    <span className="text-[11px] uppercase tracking-[0.18em] text-[#76563E]">
                      Collection
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
