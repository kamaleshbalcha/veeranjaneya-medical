import React from 'react';
import { Phone, Clock, MapPin, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { buildWhatsAppUrl } from '../utils/whatsapp';

/**
 * Section 1 (Part A): Top Information Bar
 * Displays phone number, opening hours, shop location, and WhatsApp enquiry link.
 */
export function TopBar() {
  return (
    <div className="bg-primary-dark text-white text-[13px] border-b border-white/10">
      <div className="section-container py-2.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <a
            href={BUSINESS_INFO.contact.phoneHref}
            className="inline-flex items-center gap-1.5 text-emerald-100 hover:text-white transition-colors"
            aria-label={`Call ${BUSINESS_INFO.name} at ${BUSINESS_INFO.contact.phoneDisplay}`}
          >
            <Phone className="w-3.5 h-3.5 text-primary-emerald shrink-0" aria-hidden="true" />
            <span className="font-medium">{BUSINESS_INFO.contact.phoneDisplay}</span>
          </a>

          <span className="hidden md:inline-flex items-center gap-1.5 text-emerald-100/90">
            <Clock className="w-3.5 h-3.5 text-primary-emerald shrink-0" aria-hidden="true" />
            <span>Open Daily: {BUSINESS_INFO.hours.summary}</span>
          </span>

          <a
            href="#contact"
            className="hidden lg:inline-flex items-center gap-1.5 text-emerald-100/90 hover:text-white transition-colors"
          >
            <MapPin className="w-3.5 h-3.5 text-primary-emerald shrink-0" aria-hidden="true" />
            <span>{BUSINESS_INFO.address.short}</span>
          </a>
        </div>

        <a
          href={buildWhatsAppUrl(BUSINESS_INFO.whatsappMessages.headerEnquiry)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-medium text-emerald-200 hover:text-white transition-colors ml-auto"
        >
          <MessageCircle className="w-3.5 h-3.5 text-primary-emerald shrink-0" aria-hidden="true" />
          <span>WhatsApp Enquiry</span>
        </a>
      </div>
    </div>
  );
}
