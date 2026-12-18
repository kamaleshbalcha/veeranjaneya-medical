import React from 'react';
import { motion } from 'framer-motion';
import { Award, PackageCheck, HeartHandshake, Clock } from 'lucide-react';

const HIGHLIGHTS = [
  {
    icon: Award,
    title: '25+ Years of Experience',
    description: 'Over 25 years of dedicated service to the community.',
  },
  {
    icon: PackageCheck,
    title: 'Wide Product Range',
    description: 'Medicines, healthcare essentials and medical equipment.',
  },
  {
    icon: HeartHandshake,
    title: 'Customer-Focused Service',
    description: 'Helping customers find the products they need.',
  },
  {
    icon: Clock,
    title: 'Open Every Day',
    description: 'Available daily from 9:00 AM to 11:00 PM.',
  },
];

/**
 * Section 3: Business Highlights
 * Four clean cards with icons, subtle hover elevations, and zero fabricated numbers.
 */
export function Highlights() {
  return (
    <section aria-label="Store Highlights" className="py-10 sm:py-12 bg-surface-off border-y border-borderc">
      <div className="section-container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="group bg-white rounded-2xl p-6 border border-borderc shadow-soft hover:shadow-card hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-primary-light text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <h2 className="font-heading text-lg font-bold text-ink mb-2">
                  {item.title}
                </h2>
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
