import { Instagram, Linkedin, Globe, ArrowUpRight } from 'lucide-react';
import { BrandMark } from './BrandMark';
import {
  NAV_LINKS,
  FURNITURE_CATEGORIES,
  CONTACT_HIGHLIGHTS,
} from '../data/furnitureData';

export function Footer({ onSelectCategory }) {
  const scrollToSection = (href) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCategoryClick = (category) => {
    if (onSelectCategory) {
      onSelectCategory(category);
    }
    scrollToSection('#products');
  };

  return (
    <footer className="bg-[#30271F] text-[#F5F1E9]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10 pb-14 border-b border-[#E8DFD1]/15">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <BrandMark light />
            <p className="font-serif italic text-xl text-[#E8DFD1]">
              Crafted for Comfort. Designed for Life.
            </p>
            <p className="text-sm leading-relaxed text-[#E8DFD1]/70 max-w-sm">
              Architectural solid wood, modular cabinetry, executive workspaces, and bespoke interior solutions crafted with quiet precision.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#contact');
                }}
                aria-label="Woodcraft Living on Instagram (Demonstration)"
                className="w-10 h-10 rounded-full border border-[#E8DFD1]/20 flex items-center justify-center text-[#E8DFD1]/80 hover:text-white hover:border-[#E8DFD1]/60 transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#contact');
                }}
                aria-label="Woodcraft Living on LinkedIn (Demonstration)"
                className="w-10 h-10 rounded-full border border-[#E8DFD1]/20 flex items-center justify-center text-[#E8DFD1]/80 hover:text-white hover:border-[#E8DFD1]/60 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#home');
                }}
                aria-label="Woodcraft Living Portfolio Showcase"
                className="w-10 h-10 rounded-full border border-[#E8DFD1]/20 flex items-center justify-center text-[#E8DFD1]/80 hover:text-white hover:border-[#E8DFD1]/60 transition-colors"
              >
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.22em] text-[#E8DFD1]/60 font-medium">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-[#F5F1E9]/85 hover:text-white transition-colors inline-flex items-center gap-1"
                  >
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Categories */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.22em] text-[#E8DFD1]/60 font-medium">
              Product Categories
            </h3>
            <ul className="space-y-2.5 text-sm">
              {FURNITURE_CATEGORIES.map((category) => (
                <li key={category}>
                  <button
                    type="button"
                    onClick={() => handleCategoryClick(category)}
                    className="text-[#F5F1E9]/85 hover:text-white transition-colors inline-flex items-center gap-1.5 cursor-pointer text-left"
                  >
                    <span>{category}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-55" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information (Non-invented Frontend Demo Labels) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.22em] text-[#E8DFD1]/60 font-medium">
              Contact Information
            </h3>
            <div className="space-y-3 text-sm text-[#F5F1E9]/80 leading-relaxed">
              <div>
                <p className="text-[#E8DFD1] font-medium">
                  {CONTACT_HIGHLIGHTS.showroom.label}
                </p>
                <p className="text-xs text-[#E8DFD1]/65 mt-0.5">
                  {CONTACT_HIGHLIGHTS.showroom.note}
                </p>
              </div>
              <div>
                <p>{CONTACT_HIGHLIGHTS.contact.emailLabel}</p>
                <p className="text-xs text-[#E8DFD1]/65 mt-0.5">
                  {CONTACT_HIGHLIGHTS.contact.phoneLabel}
                </p>
              </div>
              <p className="text-xs text-[#E8DFD1]/60">
                {CONTACT_HIGHLIGHTS.contact.hoursLabel}
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E8DFD1]/60">
          <p>© {new Date().getFullYear()} WOODCRAFT LIVING. All rights reserved.</p>
          <p>Furniture Manufacturing &amp; Interior Solutions — Showcase Edition</p>
        </div>
      </div>
    </footer>
  );
}
