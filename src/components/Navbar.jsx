import React, { useState, useEffect } from 'react';
import { Menu, X, MapPin, Phone, MessageCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrandLogo } from '../assets/BrandLogo';
import { BUSINESS_INFO, NAV_LINKS } from '../data/business';
import { useActiveSection } from '../hooks/useActiveSection';
import { useScrollPosition } from '../hooks/useScrollPosition';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const SECTION_IDS = NAV_LINKS.map((link) => link.id);

/**
 * Section 1 (Part B): Sticky Main Navigation Header
 * Logo on left, navigation links centered, Visit Our Store CTA on right,
 * active section highlighting, subtle scroll shadow, and mobile menu.
 */
export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);
  const scrollY = useScrollPosition();
  const isScrolled = scrollY > 18;

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 bg-white/95 backdrop-blur-md border-b ${
        isScrolled
          ? 'border-borderc shadow-soft'
          : 'border-transparent'
      }`}
    >
      <nav
        className="section-container h-[76px] sm:h-[82px] lg:h-[76px] flex items-center justify-between gap-4"
        aria-label="Primary Navigation"
      >
        {/* Business Logo */}
        <a
          href="#home"
          className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-emerald shrink-0"
          aria-label={`${BUSINESS_INFO.name} - Home`}
        >
          <BrandLogo variant="full" theme="light" />
        </a>

        {/* Centered Desktop Navigation */}
        <ul className="hidden lg:flex items-center gap-1 xl:gap-2">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'text-primary bg-primary-light/70 font-semibold'
                      : 'text-ink-secondary hover:text-primary hover:bg-surface-off'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right CTA & Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5">
          <a
            href={BUSINESS_INFO.maps.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-dark text-white text-sm font-semibold shadow-sm hover:shadow transition-all whitespace-nowrap"
          >
            <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Visit Our Store</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-12 h-12 rounded-2xl border border-borderc bg-white text-ink hover:bg-surface-off transition-colors shadow-sm"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden border-t border-borderc bg-white shadow-card"
          >
            <div className="section-container py-5 space-y-2">
              {NAV_LINKS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={handleLinkClick}
                    className={`block px-4 py-3.5 rounded-2xl text-[17px] font-medium transition-colors ${
                      isActive
                        ? 'bg-primary-light text-primary-dark font-semibold'
                        : 'text-ink hover:bg-surface-off'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}

              <div className="pt-4 mt-4 border-t border-borderc grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={BUSINESS_INFO.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleLinkClick}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-primary hover:bg-primary-dark text-white text-base font-semibold shadow-sm transition-colors"
                >
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                  <span>Visit Our Store</span>
                </a>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-primary-light hover:bg-primary/15 text-primary-dark text-base font-semibold transition-colors"
                >
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </a>
              </div>

              <a
                href={BUSINESS_INFO.contact.phoneHref}
                className="flex items-center justify-center gap-2.5 py-3.5 px-4 mt-1 rounded-2xl bg-surface-off border border-borderc text-base text-ink hover:text-primary font-semibold transition-colors"
              >
                <Phone className="w-4 h-4 text-primary" aria-hidden="true" />
                <span>Call {BUSINESS_INFO.contact.phoneDisplay}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
