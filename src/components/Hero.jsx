import { ArrowRight, ArrowDownRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { LUXURY_EASE } from './MotionPrimitives';
import { OptimizedImage } from './OptimizedImage';
import { HERO_DATA } from '../data/furnitureData';

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const scrollToTarget = (selector) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative bg-[#F5F1E9] pt-8 pb-16 sm:pt-12 sm:pb-24 lg:pt-16 lg:pb-28 overflow-hidden"
    >
      {/* Subtle architectural warm surface accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-full lg:w-[46%] h-full bg-[#E8DFD1]/38 z-0"
      />

      <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 xl:gap-16 items-center">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-6 xl:col-span-5 min-w-0 space-y-6 sm:space-y-7">
            <motion.div
              initial={prefersReducedMotion ? false : { y: 10 }}
              animate={{ y: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.55, ease: LUXURY_EASE }}
              className="flex items-center gap-2.5 sm:gap-3"
            >
              <span className="h-px w-5 sm:w-8 bg-[#76563E] shrink-0" aria-hidden="true" />
              <p className="text-[10.5px] sm:text-xs lg:text-[11px] xl:text-xs font-medium uppercase tracking-[0.14em] sm:tracking-[0.2em] lg:tracking-[0.13em] xl:tracking-[0.22em] text-[#76563E]">
                {HERO_DATA.tagline}
              </p>
            </motion.div>

            <motion.h1
              initial={prefersReducedMotion ? false : { y: 14 }}
              animate={{ y: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.65, ease: LUXURY_EASE }}
              className="font-serif text-[2.2rem] sm:text-5xl lg:text-[3.15rem] xl:text-[3.85rem] font-medium tracking-[-0.015em] leading-[1.06] text-[#30271F]"
            >
              {HERO_DATA.heading}
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { y: 12 }}
              animate={{ y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.65,
                delay: prefersReducedMotion ? 0 : 0.05,
                ease: LUXURY_EASE,
              }}
              className="text-[15px] sm:text-base lg:text-[17px] leading-[1.68] text-[#30271F]/80 max-w-lg"
            >
              {HERO_DATA.description}
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { y: 10 }}
              animate={{ y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.6,
                delay: prefersReducedMotion ? 0 : 0.1,
                ease: LUXURY_EASE,
              }}
              className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 xl:gap-3.5 pt-1"
            >
              <motion.button
                type="button"
                onClick={() => scrollToTarget('#collections')}
                whileHover={prefersReducedMotion ? undefined : { y: -1 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
                className="inline-flex items-center justify-center gap-2 xl:gap-2.5 px-5 xl:px-7 py-3.5 sm:py-4 bg-[#353B25] hover:bg-[#272C1B] text-white text-[11px] xl:text-xs uppercase tracking-[0.14em] xl:tracking-[0.18em] font-medium transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Explore Collection</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </motion.button>

              <motion.button
                type="button"
                onClick={() => scrollToTarget('#contact')}
                whileHover={prefersReducedMotion ? undefined : { y: -1 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
                className="inline-flex items-center justify-center gap-2 px-5 xl:px-7 py-3.5 sm:py-4 border border-[#30271F]/25 hover:border-[#353B25] bg-[#F5F1E9]/85 hover:bg-[#E8DFD1]/70 text-[#30271F] text-[11px] xl:text-xs uppercase tracking-[0.14em] xl:tracking-[0.18em] font-medium transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Contact Us</span>
                <ArrowDownRight className="w-4 h-4 text-[#76563E] shrink-0" />
              </motion.button>
            </motion.div>

            {/* Quiet Atelier Pillars */}
            <div className="pt-6 border-t border-[#30271F]/12 flex flex-wrap sm:grid sm:grid-cols-3 gap-x-6 gap-y-4 sm:gap-5 max-w-lg">
              <div>
                <p className="font-serif text-[17px] xl:text-xl font-medium text-[#30271F] whitespace-nowrap">
                  Solid Timber
                </p>
                <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#76563E] mt-0.5">
                  Kiln-Seasoned
                </p>
              </div>
              <div>
                <p className="font-serif text-[17px] xl:text-xl font-medium text-[#30271F] whitespace-nowrap">
                  Modular Craft
                </p>
                <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#76563E] mt-0.5">
                  Custom Fit
                </p>
              </div>
              <div>
                <p className="font-serif text-[17px] xl:text-xl font-medium text-[#30271F] whitespace-nowrap">
                  Turnkey Interiors
                </p>
                <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#76563E] mt-0.5">
                  End-to-End
                </p>
              </div>
            </div>
          </div>

          {/* Lifestyle Architecture Image Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { y: 12 }}
            animate={{ y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.75, ease: LUXURY_EASE }}
            className="lg:col-span-6 xl:col-span-7 min-w-0 relative"
          >
            <div className="relative bg-white p-2 sm:p-3 border border-[#30271F]/12 shadow-[0_32px_70px_-34px_rgba(48,39,31,0.3)]">
              <div className="relative aspect-[16/11] sm:aspect-[16/10] lg:aspect-[5/4] xl:aspect-[16/12] overflow-hidden bg-[#E8DFD1]">
                <motion.div
                  initial={prefersReducedMotion ? false : { scale: 1.04 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 1.05, ease: LUXURY_EASE }}
                  className="w-full h-full"
                >
                  <OptimizedImage
                    src={HERO_DATA.image}
                    alt={HERO_DATA.imageAlt}
                    objectPosition="object-center"
                    priority
                  />
                </motion.div>

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#30271F]/30 via-transparent to-transparent pointer-events-none"
                />

                {/* Desktop & Tablet Overlay Tag (Hidden on xs so photography breathes on 375px) */}
                <div className="hidden sm:block absolute bottom-5 left-5 max-w-xs bg-[#F5F1E9]/94 backdrop-blur-md border border-[#30271F]/12 px-5 py-4">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#353B25]" aria-hidden="true" />
                    <p className="text-[10px] uppercase tracking-[0.22em] text-[#76563E] font-medium">
                      Signature Architecture
                    </p>
                  </div>
                  <p className="font-serif text-lg text-[#30271F] mt-1 leading-snug">
                    Warm Timber &amp; Tailored Living Spaces
                  </p>
                </div>
              </div>

              {/* Clean Mobile Caption Strip below photo on <640px */}
              <div className="sm:hidden pt-3 pb-1 px-2 flex items-center justify-between gap-3">
                <p className="font-serif text-base text-[#30271F]">
                  Warm Timber &amp; Tailored Living Spaces
                </p>
                <span className="text-[10px] uppercase tracking-[0.18em] text-[#76563E] shrink-0">
                  Atelier Edition
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
