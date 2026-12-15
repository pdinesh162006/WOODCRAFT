import { ArrowRight, Layers, Shield, Compass } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { LUXURY_EASE, RevealSection } from './MotionPrimitives';
import { OptimizedImage } from './OptimizedImage';
import { ABOUT_DATA } from '../data/furnitureData';

const PILLAR_ICONS = [Layers, Compass, Shield];

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  const handleScrollToContact = () => {
    const el = document.querySelector('#contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="about"
      className="py-20 sm:py-24 lg:py-32 bg-[#F5F1E9] border-t border-[#30271F]/8 overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-center">
          {/* Split Left: Craftsmanship Photography */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.8, ease: LUXURY_EASE }}
            className="lg:col-span-6 relative sm:pb-6"
          >
            <div className="relative aspect-[4/3] sm:aspect-[5/4] overflow-hidden bg-white border border-[#30271F]/12 p-2.5 sm:p-4">
              <div className="w-full h-full overflow-hidden">
                <OptimizedImage
                  src={ABOUT_DATA.image}
                  alt={ABOUT_DATA.imageAlt}
                  sizes="(max-width: 1023px) 100vw, 48vw"
                  className="transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </div>

            <div className="mt-4 sm:mt-0 sm:absolute sm:bottom-0 sm:right-6 bg-[#30271F] text-[#F5F1E9] px-6 py-5 sm:max-w-xs shadow-lg">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#E8DFD1]/75">
                Woodcraft Atelier
              </p>
              <p className="font-serif text-xl font-medium mt-1">
                {ABOUT_DATA.badgeTitle}
              </p>
            </div>
          </motion.div>

          {/* Split Right: Company Introduction */}
          <RevealSection delay={0.1} className="lg:col-span-6 space-y-7">
            <div>
              <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.24em] text-[#76563E] mb-3">
                About Woodcraft Living
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.12] text-[#30271F]">
                {ABOUT_DATA.heading}
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-base leading-[1.7] text-[#30271F]/82">
              {ABOUT_DATA.paragraphs.map((para) => (
                <p key={para.slice(0, 24)}>{para}</p>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-5 border-t border-[#30271F]/12">
              {ABOUT_DATA.pillars.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                return (
                  <div key={pillar.title} className="space-y-1.5">
                    <Icon className="w-4 h-4 text-[#353B25]" strokeWidth={1.6} />
                    <h3 className="font-serif text-lg font-medium text-[#30271F]">
                      {pillar.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#30271F]/75">
                      {pillar.detail}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={handleScrollToContact}
                className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-7 py-3.5 bg-[#353B25] hover:bg-[#272C1B] text-white text-xs uppercase tracking-[0.18em] font-medium transition-colors cursor-pointer"
              >
                <span>Discuss Interior Solutions</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </RevealSection>
        </div>
      </div>
    </section>
  );
}
