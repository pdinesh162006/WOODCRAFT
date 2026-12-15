import { motion, useReducedMotion } from 'framer-motion';

export const LUXURY_EASE = [0.22, 1, 0.36, 1];

/**
 * Subtle scroll-triggered editorial reveal wrapper.
 * Automatically disables transform offsets when prefers-reduced-motion is active.
 */
export function RevealSection({
  children,
  className = '',
  delay = 0,
  yOffset = 24,
  as = 'div',
}) {
  const prefersReducedMotion = useReducedMotion();
  const Component = motion[as] || motion.div;

  return (
    <Component
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.72,
        delay: prefersReducedMotion ? 0 : delay,
        ease: LUXURY_EASE,
      }}
      className={className}
    >
      {children}
    </Component>
  );
}

/**
 * Editorial section header used across all major bands for typographic consistency.
 */
export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
}) {
  const centered = align === 'center';

  return (
    <RevealSection
      className={`${centered ? 'mx-auto text-center max-w-2xl' : 'max-w-2xl'} ${className}`}
    >
      {eyebrow && (
        <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.24em] text-[#76563E] mb-3">
          {eyebrow}
        </p>
      )}
      <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-medium tracking-[-0.01em] leading-[1.12] text-[#30271F]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#30271F]/75">
          {description}
        </p>
      )}
    </RevealSection>
  );
}
