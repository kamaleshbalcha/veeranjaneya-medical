import React from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Phone,
  MessageCircle,
  Mail,
  Clock,
  Navigation,
  User,
  ExternalLink,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { buildWhatsAppUrl } from '../utils/whatsapp';

/**
 * Section 14: Contact Us and Store Location
 * Two-column layout with verified contact info, action buttons (Call, WhatsApp,
 * Directions, Email), and Google Maps embed configured from exact Plus Code & address.
 */
export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="section-padding bg-white">
      <div className="section-container">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary bg-primary-light px-3 py-1 rounded-full">
            Contact &amp; Location
          </span>
          <h2
            id="contact-heading"
            className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-ink tracking-tight"
          >
            Visit Veeranjaneya Medical &amp; Fancy
          </h2>
          <p className="text-ink-secondary text-base sm:text-lg leading-relaxed">
            Find our store on Kurnool Road, opposite Mourya Inn in Ongole, or get in touch by
            phone, WhatsApp, or email.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Business Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 bg-surface-off rounded-3xl border border-borderc p-6 sm:p-8 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-5">
              <div>
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-ink">
                  {BUSINESS_INFO.name}
                </h3>
                <p className="text-sm text-primary font-semibold mt-1">
                  {BUSINESS_INFO.businessType} &bull; {BUSINESS_INFO.experienceBadge}
                </p>
              </div>

              <div className="space-y-4 text-sm sm:text-base">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-primary-light text-primary flex items-center justify-center shrink-0">
                    <User className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                      Owner
                    </p>
                    <p className="font-semibold text-ink">{BUSINESS_INFO.ownerName}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-primary-light text-primary flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                      Store Address
                    </p>
                    <p className="text-ink leading-relaxed">{BUSINESS_INFO.address.full}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-primary-light text-primary flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                      Phone &amp; WhatsApp
                    </p>
                    <a
                      href={BUSINESS_INFO.contact.phoneHref}
                      className="font-semibold text-ink hover:text-primary transition-colors"
                    >
                      {BUSINESS_INFO.contact.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-primary-light text-primary flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                      Email Address
                    </p>
                    <a
                      href={BUSINESS_INFO.contact.emailHref}
                      className="font-semibold text-ink hover:text-primary transition-colors break-all"
                    >
                      {BUSINESS_INFO.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-primary-light text-primary flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                      Opening Hours
                    </p>
                    <p className="text-ink font-medium">{BUSINESS_INFO.hours.shortSummary}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <a
                href={BUSINESS_INFO.contact.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-primary hover:bg-primary-dark text-white text-sm font-semibold transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call Now</span>
              </a>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-primary-emerald hover:bg-primary text-white text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </a>

              <a
                href={BUSINESS_INFO.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white hover:bg-primary-light text-ink border border-borderc text-sm font-semibold transition-colors"
              >
                <Navigation className="w-4 h-4 text-primary" aria-hidden="true" />
                <span>Get Directions</span>
              </a>

              <a
                href={BUSINESS_INFO.contact.emailHref}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white hover:bg-primary-light text-ink border border-borderc text-sm font-semibold transition-colors"
              >
                <Mail className="w-4 h-4 text-primary" aria-hidden="true" />
                <span>Send Email</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Google Maps Embed + Fallback Directions Link */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 flex flex-col rounded-3xl overflow-hidden border border-borderc shadow-card bg-surface-off"
          >
            <div className="relative flex-1 min-h-[340px] sm:min-h-[420px]">
              <iframe
                title={`Google Map location for ${BUSINESS_INFO.name}`}
                src={BUSINESS_INFO.maps.embedUrl}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                className="w-full h-full min-h-[340px] sm:min-h-[420px] border-0"
                allowFullScreen
              />
            </div>

            <div className="p-4 sm:p-5 bg-white border-t border-borderc flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs sm:text-sm text-ink-secondary">
                <strong className="text-ink">Plus Code:</strong> {BUSINESS_INFO.address.plusCode} &bull;{' '}
                Ongole, AP 523001
              </div>
              <a
                href={BUSINESS_INFO.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary-light hover:bg-primary text-primary-dark hover:text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
