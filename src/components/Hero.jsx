import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, ArrowRight, MapPin, Clock, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

/**
 * Section 2: Premium Hero Banner
 * Split-screen layout with main heading, supporting heading, 20+ years badge,
 * two informational CTAs (Explore Our Products, Visit Our Store), and illustrative pharmacy visual.
 */
export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-surface-off via-white to-white pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      {/* Subtle decorative backdrop */}
      <div
        className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[520px] rounded-full bg-primary-light/50 blur-3xl opacity-60"
        aria-hidden="true"
      />

      <div className="section-container relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="lg:col-span-6 space-y-6"
          >
            {/* Prominent 20+ Years Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-primary-light border border-primary/15 text-primary-dark text-sm font-semibold shadow-sm">
              <ShieldCheck className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
              <span>{BUSINESS_INFO.experienceBadge} &bull; Ongole, AP</span>
            </div>

            <div className="space-y-3">
              <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl xl:text-[54px] font-extrabold text-ink tracking-tight leading-[1.12]">
                Your Health.{' '}
                <span className="text-primary">Our Commitment.</span>
              </h1>
              <p className="font-heading text-lg sm:text-xl font-semibold text-primary-dark">
                Trusted Healthcare, Backed by 33+ Years of Experience.
              </p>
            </div>

            <p className="text-base sm:text-lg text-ink-secondary leading-relaxed max-w-xl">
              Veeranjaneya Medical &amp; Fancy has been serving the Ongole community for over 33
              years, providing access to medicines, healthcare essentials, personal care products
              and medical supplies with care and dedication.
            </p>

            {/* Two Informational CTAs (strictly no shopping/order/buy buttons) */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#products"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-primary hover:bg-primary-dark text-white font-semibold text-sm sm:text-base shadow-card hover:shadow-elevated transition-all"
              >
                <span>Explore Our Products</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={BUSINESS_INFO.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-primary-light/50 text-ink border border-borderc hover:border-primary/40 font-semibold text-sm sm:text-base shadow-sm transition-all"
              >
                <MapPin className="w-4 h-4 text-primary" aria-hidden="true" />
                <span>Visit Our Store</span>
              </a>
            </div>

            {/* Verified Quick Info Strip */}
            <div className="pt-4 border-t border-borderc grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div className="flex items-center gap-2.5 text-ink-secondary">
                <Clock className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                <span>
                  Open Daily:{' '}
                  <strong className="text-ink font-semibold">9:00 AM – 11:00 PM</strong>
                </span>
              </div>
              <div className="flex items-center gap-2.5 text-ink-secondary">
                <Phone className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                <span>
                  Enquiries:{' '}
                  <a
                    href={BUSINESS_INFO.contact.phoneHref}
                    className="text-ink font-semibold hover:text-primary transition-colors"
                  >
                    {BUSINESS_INFO.contact.phoneDisplay}
                  </a>
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Visual Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: 'easeOut', delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-elevated border border-borderc bg-surface-off">
              <img
                src="/images/hero/pharmacy-hero.jpg"
                alt="Illustrative clean modern pharmacy interior representing Veeranjaneya Medical & Fancy"
                width={960}
                height={600}
                className="w-full h-[300px] sm:h-[380px] lg:h-[460px] object-cover"
              />

              {/* Subtle bottom overlay card */}
              <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6 bg-white/95 backdrop-blur-md rounded-2xl p-4 sm:p-5 shadow-card border border-white/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary-light flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-heading font-bold text-sm text-ink">
                      Kurnool Road, Opposite Mourya Inn
                    </p>
                    <p className="text-xs text-ink-secondary">
                      Ongole, Andhra Pradesh – 523001 &bull; Illustrative Interior Visual
                    </p>
                  </div>
                </div>
                <a
                  href="#enquiry"
                  className="inline-flex items-center justify-center px-3.5 py-2 rounded-lg bg-primary-light text-primary-dark hover:bg-primary hover:text-white text-xs font-semibold transition-colors shrink-0"
                >
                  Enquire Now
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
