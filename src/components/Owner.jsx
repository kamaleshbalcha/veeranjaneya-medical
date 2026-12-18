import React from 'react';
import { motion } from 'framer-motion';
import { UserCheck, HeartHandshake, ShieldCheck, Clock } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

const OWNER_VALUES = [
  {
    icon: HeartHandshake,
    title: 'Customer Satisfaction',
    text: 'Dedicated personal attention to help customers locate the right healthcare and everyday care essentials.',
  },
  {
    icon: ShieldCheck,
    title: 'Dependable Service',
    text: 'Over 33 years of consistent, trustworthy neighbourhood presence on Kurnool Road, Ongole.',
  },
  {
    icon: Clock,
    title: 'Daily Accessibility',
    text: 'Maintaining convenient daily store hours from 9:00 AM to 11:00 PM across all seven days.',
  },
];

/**
 * Section 5: Meet Our Owner
 * Displays G.V. Rajani with a clean studio medicine showcase image
 * and core business values.
 */
export function Owner() {
  return (
    <section aria-labelledby="owner-heading" className="section-padding bg-surface-off border-y border-borderc">
      <div className="section-container">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary bg-primary-light px-3 py-1 rounded-full mb-3">
              Store Leadership
            </span>
            <h2
              id="owner-heading"
              className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-ink tracking-tight"
            >
              Meet Our Owner
            </h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-3xl border border-borderc shadow-card p-6 sm:p-8 lg:p-10"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              {/* Medicine Showcase Image */}
              <div className="md:col-span-5">
                <div className="relative rounded-2xl overflow-hidden border border-borderc bg-surface-off shadow-soft">
                  <img
                    src="/images/products/allopathic-medicines.jpg"
                    alt="Medicines and healthcare essentials at Veeranjaneya Medical & Fancy"
                    loading="lazy"
                    width={600}
                    height={450}
                    className="w-full h-[280px] sm:h-[340px] md:h-[380px] object-cover"
                  />
                  <div className="px-4 py-3 bg-surface-off border-t border-borderc flex items-center justify-between text-xs">
                    <span className="font-semibold text-ink">{BUSINESS_INFO.name}</span>
                    <span className="text-primary font-semibold">33+ Years of Care</span>
                  </div>
                </div>
              </div>

              {/* Owner Details & Values */}
              <div className="md:col-span-7 space-y-6">
                <div className="space-y-2 border-l-4 border-primary pl-4">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-primary uppercase tracking-wider">
                    <UserCheck className="w-4 h-4" aria-hidden="true" />
                    <span>33+ Years in Business</span>
                  </div>
                  <h3 className="font-heading text-2xl sm:text-3xl font-bold text-ink">
                    {BUSINESS_INFO.ownerName}
                  </h3>
                  <p className="text-sm sm:text-base font-semibold text-primary-dark">
                    {BUSINESS_INFO.ownerDesignation}
                  </p>
                </div>

                <p className="text-ink-secondary text-base leading-relaxed">
                  Under the leadership of {BUSINESS_INFO.ownerName}, {BUSINESS_INFO.name} continues
                  its commitment to serving the healthcare needs of the Ongole community. With over
                  33 years of business experience, the store focuses on customer satisfaction,
                  dependable service and accessibility to healthcare essentials.
                </p>

                <div className="space-y-3 pt-2">
                  <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-ink">
                    Core Business Values
                  </h4>
                  <div className="grid grid-cols-1 gap-3">
                    {OWNER_VALUES.map((val) => {
                      const Icon = val.icon;
                      return (
                        <div
                          key={val.title}
                          className="flex items-start gap-3 p-3.5 rounded-xl bg-surface-off border border-borderc/80"
                        >
                          <div className="w-9 h-9 rounded-lg bg-primary-light text-primary flex items-center justify-center shrink-0 mt-0.5">
                            <Icon className="w-4 h-4" aria-hidden="true" />
                          </div>
                          <div>
                            <p className="font-heading font-semibold text-sm text-ink">
                              {val.title}
                            </p>
                            <p className="text-xs sm:text-sm text-ink-secondary mt-0.5">
                              {val.text}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
