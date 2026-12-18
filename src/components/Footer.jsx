import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, ArrowUp } from 'lucide-react';
import { BrandLogo } from '../assets/BrandLogo';
import { BUSINESS_INFO, NAV_LINKS } from '../data/business';
import { PRODUCT_CATEGORIES } from '../data/categories';
import { LegalModal } from './LegalModal';

/**
 * Section 15: Professional Dark Green Footer
 * Includes brand logo, description, quick links, product category links,
 * contact details, opening hours, Privacy Policy & Disclaimer, dynamic copyright year,
 * and Scroll to Top button. Strictly no fictional social media accounts or icons.
 */
export function Footer() {
  const [modalType, setModalType] = useState(null);
  const currentYear = new Date().getFullYear();

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="bg-primary-dark text-white pt-16 pb-24 lg:pb-12 border-t border-white/10">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            {/* Brand & Description */}
            <div className="lg:col-span-4 space-y-4">
              <BrandLogo variant="full" theme="dark" />
              <p className="text-sm text-emerald-100/85 leading-relaxed max-w-sm">
                Serving the Ongole community for over 33 years with everyday medicines, medical
                equipment, skincare, baby care essentials, and first aid products.
              </p>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-emerald-200 text-xs font-semibold">
                <Clock className="w-3.5 h-3.5 text-primary-emerald" aria-hidden="true" />
                <span>Open Daily: {BUSINESS_INFO.hours.summary}</span>
              </div>
            </div>

            {/* Quick Navigation */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-emerald-200">
                Quick Links
              </h3>
              <ul className="space-y-2.5 text-sm">
                {NAV_LINKS.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      className="text-emerald-100/80 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Product Categories */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-emerald-200">
                Product Categories
              </h3>
              <ul className="space-y-2.5 text-sm">
                {PRODUCT_CATEGORIES.map((cat) => (
                  <li key={cat.id}>
                    <a
                      href="#products"
                      className="text-emerald-100/80 hover:text-white transition-colors"
                    >
                      {cat.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Information */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-emerald-200">
                Store Contact
              </h3>
              <ul className="space-y-3 text-sm text-emerald-100/85">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-primary-emerald shrink-0 mt-1" aria-hidden="true" />
                  <span>{BUSINESS_INFO.address.full}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-primary-emerald shrink-0" aria-hidden="true" />
                  <a
                    href={BUSINESS_INFO.contact.phoneHref}
                    className="hover:text-white transition-colors"
                  >
                    {BUSINESS_INFO.contact.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-primary-emerald shrink-0" aria-hidden="true" />
                  <a
                    href={BUSINESS_INFO.contact.emailHref}
                    className="hover:text-white transition-colors break-all"
                  >
                    {BUSINESS_INFO.contact.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Required Website & Medical Disclaimer Box */}
          <div className="py-6 border-b border-white/10">
            <p className="text-xs text-emerald-100/75 leading-relaxed">
              <strong className="text-emerald-200 font-semibold">Website Disclaimer:</strong>{' '}
              {BUSINESS_INFO.disclaimers.medical}
            </p>
          </div>

          {/* Bottom Legal, Copyright & Scroll to Top */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-emerald-100/80">
            <p className="text-center sm:text-left">
              &copy; {currentYear} {BUSINESS_INFO.name}. All Rights Reserved.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => setModalType('privacy')}
                className="hover:text-white underline underline-offset-4 transition-colors"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setModalType('disclaimer')}
                className="hover:text-white underline underline-offset-4 transition-colors"
              >
                Disclaimer
              </button>
              <button
                type="button"
                onClick={handleScrollTop}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold transition-colors"
              >
                <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Scroll to Top</span>
              </button>
            </div>
          </div>
        </div>
      </footer>

      <LegalModal type={modalType} onClose={() => setModalType(null)} />
    </>
  );
}
