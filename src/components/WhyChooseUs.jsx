import { Gem, Ruler, Award, BadgePercent } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { LUXURY_EASE, SectionHeader } from './MotionPrimitives';
import { WHY_CHOOSE_US } from '../data/furnitureData';

const ADVANTAGE_ICONS = {
  materials: Gem,
  custom: Ruler,
  craftsmanship: Award,
  pricing: BadgePercent,
};

export function WhyChooseUs() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="why-choose-us" className="py-20 sm:py-24 lg:py-32 bg-[#F5F1E9]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 min-w-0 lg:sticky lg:top-28">
            <SectionHeader
              eyebrow="The Woodcraft Standard"
              title="Why Choose Us"
              description="We unite architectural design sensibility with in-house timber manufacturing—delivering lasting furniture without retail markups or compromises on joinery."
            />
            <div className="mt-8 pt-8 border-t border-[#30271F]/12 flex items-center gap-6">
              <div>
                <p className="font-serif text-2xl font-medium text-[#30271F]">
                  Residential &amp; Commercial
                </p>
                <p className="text-xs uppercase tracking-[0.18em] text-[#76563E] mt-1">
                  Built for Longevity &amp; Proportion
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 min-w-0 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {WHY_CHOOSE_US.map((item, index) => {
              const Icon = ADVANTAGE_ICONS[item.iconKey] || Gem;

              return (
                <motion.div
                  key={item.id}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.6,
                    delay: prefersReducedMotion ? 0 : index * 0.08,
                    ease: LUXURY_EASE,
                  }}
                  className="h-full bg-white border border-[#30271F]/10 p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:border-[#76563E]/35 hover:shadow-[0_18px_40px_-24px_rgba(48,39,31,0.22)]"
                >
                  <div>
                    <div className="w-11 h-11 rounded-sm bg-[#E8DFD1]/85 text-[#353B25] flex items-center justify-center mb-6">
                      <Icon className="w-5 h-5" strokeWidth={1.5} />
                    </div>
                    <h3 className="font-serif text-2xl font-medium text-[#30271F] mb-3">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#30271F]/78">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
