import { Trees, Compass, Hammer, ShieldCheck } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { LUXURY_EASE, SectionHeader } from './MotionPrimitives';
import { PROCESS_STEPS } from '../data/furnitureData';

const STEP_ICONS = {
  material: Trees,
  design: Compass,
  craft: Hammer,
  inspection: ShieldCheck,
};

export function ManufacturingProcess() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="process"
      className="py-20 sm:py-24 lg:py-32 bg-[#E8DFD1]/65 border-y border-[#30271F]/8"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14 lg:mb-20">
          <SectionHeader
            eyebrow="Atelier Methodology"
            title="Our Manufacturing Process"
            description="Every WOODCRAFT LIVING piece advances through four disciplined stages—combining seasoned timber selection, precision architectural detailing, and hand-finished joinery."
          />
          <p className="text-xs uppercase tracking-[0.2em] text-[#76563E] font-medium shrink-0">
            Four Stages of Craft
          </p>
        </div>

        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {/* Subtle connecting baseline on desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-12 right-12 h-px bg-[#76563E]/20"
          />

          {PROCESS_STEPS.map((step, index) => {
            const Icon = STEP_ICONS[step.iconKey] || Trees;

            return (
              <motion.article
                key={step.number}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.65,
                  delay: prefersReducedMotion ? 0 : index * 0.1,
                  ease: LUXURY_EASE,
                }}
                className="relative bg-[#F5F1E9] border border-[#30271F]/10 p-7 sm:p-8 flex flex-col justify-between transition-colors duration-300 hover:border-[#76563E]/40"
              >
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#E8DFD1] text-[#353B25] border border-[#30271F]/10">
                      <Icon className="w-5 h-5" strokeWidth={1.5} />
                    </span>
                    <span className="font-serif text-3xl font-medium text-[#76563E]/65 tracking-tight">
                      {step.number}
                    </span>
                  </div>

                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#76563E] font-medium mb-2">
                    Step {index + 1}
                  </p>
                  <h3 className="font-serif text-2xl font-medium text-[#30271F] mb-3">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#30271F]/75">
                    {step.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-[#30271F]/10 flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#76563E]">
                  <span>{step.standard}</span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
