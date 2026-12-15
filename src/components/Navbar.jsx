import { useEffect, useState } from 'react';
import { Search, Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { BrandMark } from './BrandMark';
import { LUXURY_EASE } from './MotionPrimitives';
import { NAV_LINKS } from '../data/furnitureData';

export function Navbar({ onOpenSearch }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const sectionIds = NAV_LINKS.map((item) => item.href.slice(1));
      const scrollPos = window.scrollY + 140;
      for (let i = sectionIds.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(`#${sectionIds[i]}`);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileOpen]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(href);
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#F5F1E9]/94 backdrop-blur-md border-b border-[#30271F]/10 shadow-[0_8px_30px_-20px_rgba(48,39,31,0.2)]'
          : 'bg-[#F5F1E9]/85 backdrop-blur-xs border-b border-[#30271F]/6'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-3 sm:gap-4"
      >
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="shrink-0 focus-visible:outline-2"
          aria-label="WOODCRAFT LIVING Home"
        >
          <BrandMark compact />
        </a>

        {/* Desktop Nav Links (proportioned cleanly at 1024px and 1440px) */}
        <ul className="hidden lg:flex items-center gap-3.5 xl:gap-7">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`relative py-1 whitespace-nowrap text-[10.5px] xl:text-xs uppercase tracking-[0.12em] xl:tracking-[0.18em] font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-[#353B25]'
                      : 'text-[#30271F]/80 hover:text-[#30271F]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ duration: 0.28, ease: LUXURY_EASE }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#353B25]"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5 xl:gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search collections and products"
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#30271F]/15 bg-white/70 hover:bg-white text-[#30271F] flex items-center justify-center transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4" strokeWidth={1.6} />
          </button>

          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 xl:px-5 py-2.5 bg-[#353B25] hover:bg-[#272C1B] text-white text-[10.5px] xl:text-xs uppercase tracking-[0.12em] xl:tracking-[0.16em] font-medium transition-colors whitespace-nowrap"
          >
            <span>Contact Us</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden w-9 h-9 sm:w-10 sm:h-10 rounded-sm border border-[#30271F]/15 bg-white/70 text-[#30271F] flex items-center justify-center cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile & Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: LUXURY_EASE }}
            className="lg:hidden overflow-hidden bg-[#F5F1E9] border-t border-[#30271F]/10 shadow-lg"
          >
            <div className="px-5 sm:px-8 py-6 space-y-5">
              <ul className="space-y-1">
                {NAV_LINKS.map((link) => {
                  const isActive = activeSection === link.href;
                  return (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={(e) => handleNavClick(e, link.href)}
                        className={`flex items-center justify-between py-3 px-2 border-b border-[#30271F]/8 text-sm uppercase tracking-[0.16em] font-medium ${
                          isActive ? 'text-[#353B25]' : 'text-[#30271F]'
                        }`}
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="w-4 h-4 text-[#76563E]" />
                      </a>
                    </li>
                  );
                })}
              </ul>

              <div className="pt-2">
                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, '#contact')}
                  className="block w-full py-3.5 bg-[#353B25] hover:bg-[#272C1B] text-white text-center text-xs uppercase tracking-[0.18em] font-medium transition-colors"
                >
                  Request Consultation
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
