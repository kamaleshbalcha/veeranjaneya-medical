import React from 'react';
import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { buildWhatsAppUrl } from '../utils/whatsapp';

/**
 * Section 8 (Spec): Floating Action Buttons
 * - Recognizable WhatsApp button fixed at bottom-right with default enquiry message
 * - Mobile-friendly floating Call button fixed at bottom-left on mobile/small viewports
 */
export function FloatingButtons() {
  return (
    <>
      {/* Mobile-friendly Floating Call Button */}
      <motion.a
        href={BUSINESS_INFO.contact.phoneHref}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.25 }}
        aria-label={`Call ${BUSINESS_INFO.name} at ${BUSINESS_INFO.contact.phoneDisplay}`}
        className="fixed bottom-4 left-4 z-30 lg:hidden inline-flex items-center gap-2 px-4 py-3 rounded-full bg-primary-dark hover:bg-primary text-white text-sm font-semibold shadow-elevated border border-white/15 transition-colors"
      >
        <Phone className="w-4 h-4 text-primary-emerald" aria-hidden="true" />
        <span>Call Store</span>
      </motion.a>

      {/* Fixed Bottom-Right WhatsApp Button */}
      <motion.a
        href={buildWhatsAppUrl(BUSINESS_INFO.whatsappMessages.default)}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: 0.3 }}
        aria-label="Enquire on WhatsApp"
        title="Enquire on WhatsApp"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 inline-flex items-center gap-2.5 px-4 py-3 sm:px-5 sm:py-3.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-semibold text-sm shadow-elevated transition-all hover:scale-105"
      >
        {/* Recognizable WhatsApp SVG Icon */}
        <svg
          viewBox="0 0 32 32"
          className="w-5 h-5 sm:w-6 sm:h-6 fill-current shrink-0"
          aria-hidden="true"
        >
          <path d="M16.01 2.67C8.65 2.67 2.67 8.64 2.67 16c0 2.35.61 4.64 1.78 6.67L2.55 29.33l6.82-1.79A13.28 13.28 0 0 0 16 29.33c7.36 0 13.34-5.97 13.34-13.33 0-3.56-1.39-6.91-3.91-9.42a13.24 13.24 0 0 0-9.42-3.91zm0 24.44c-2.06 0-4.08-.55-5.84-1.6l-.42-.25-4.05 1.06 1.08-3.95-.27-.44a11.07 11.07 0 0 1-1.69-5.93c0-6.13 4.99-11.11 11.19-11.11 2.97 0 5.76 1.16 7.86 3.26a11.05 11.05 0 0 1 3.25 7.85c0 6.13-4.99 11.11-11.11 11.11zm6.1-8.32c-.33-.17-1.97-.97-2.28-1.08-.31-.11-.53-.17-.75.17-.22.33-.86 1.08-1.06 1.3-.19.22-.39.25-.72.08-.33-.17-1.41-.52-2.69-1.66-.99-.89-1.66-1.98-1.86-2.32-.19-.33-.02-.51.15-.68.15-.15.33-.39.5-.58.17-.19.22-.33.33-.56.11-.22.06-.42-.03-.58-.08-.17-.75-1.81-1.03-2.48-.27-.65-.55-.56-.75-.57h-.64c-.22 0-.58.08-.89.42-.31.33-1.17 1.14-1.17 2.78 0 1.64 1.19 3.23 1.36 3.45.17.22 2.35 3.59 5.69 5.03.79.34 1.41.55 1.9.7.8.25 1.52.22 2.09.13.64-.1 1.97-.81 2.25-1.59.28-.78.28-1.45.19-1.59-.08-.14-.3-.22-.63-.39z" />
        </svg>
        <span className="hidden sm:inline">WhatsApp Enquiry</span>
      </motion.a>
    </>
  );
}
