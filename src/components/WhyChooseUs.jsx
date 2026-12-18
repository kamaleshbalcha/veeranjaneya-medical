import React from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  MapPin,
  Boxes,
  HeartHandshake,
  Clock,
  PhoneCall,
} from 'lucide-react';

const REASONS = [
  {
    icon: Award,
    title: 'Over 33 Years of Experience',
    description:
      'More than 33 years of steady community presence and practical familiarity with everyday family healthcare needs.',
  },
  {
    icon: MapPin,
    title: 'Convenient Store Location',
    description:
      'Easy-to-reach storefront on Kurnool Road, opposite Mourya Inn in Ongole, Andhra Pradesh.',
  },
  {
    icon: Boxes,
    title: 'Wide Range of Healthcare Products',
    description:
      'Medicines, home medical equipment, personal skincare, baby care items, and first aid essentials under one roof.',
  },
  {
    icon: HeartHandshake,
    title: 'Customer-Focused Service',
    description:
      'Courteous, attentive counter assistance dedicated to helping every customer find what they are looking for.',
  },
  {
    icon: Clock,
    title: 'Convenient Daily Opening Hours',
    description:
      'Open Monday through Sunday from 9:00 AM to 11:00 PM so families can visit at a time that suits them.',
  },
  {
    icon: PhoneCall,
    title: 'Easy Phone and WhatsApp Enquiries',
    description:
      'Quickly call or message our store on WhatsApp to confirm product availability before making a visit.',
  },
];

/**
 * Section 10: Why Choose Us
 * Six factual, trustworthy feature cards without unverified claims.
 */
export function WhyChooseUs() {
  return (
    <section
      aria-labelledby="why-choose-heading"
      className="section-padding bg-surface-off border-y border-borderc"
    >
      <div className="section-container">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary bg-primary-light px-3 py-1 rounded-full">
            Why Visit Us
          </span>
          <h2
            id="why-choose-heading"
            className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-ink tracking-tight"
          >
            Why Choose Veeranjaneya Medical &amp; Fancy?
          </h2>
          <p className="text-ink-secondary text-base sm:text-lg leading-relaxed">
            Built on everyday dependability, approachable service, and convenient access for the
            Ongole community.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {REASONS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="group bg-white rounded-2xl p-6 sm:p-7 border border-borderc shadow-soft hover:shadow-card hover:border-primary/30 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-primary-light text-primary flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="font-heading text-lg font-bold text-ink mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
