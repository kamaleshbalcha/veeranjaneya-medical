import React from 'react';
import { motion } from 'framer-motion';
import { Pill, Activity, Sparkles, Baby, Cross, MessageCircle, Check, Info } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../data/categories';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const ICON_MAP = {
  Pill,
  Activity,
  Sparkles,
  Baby,
  Cross,
};

/**
 * Section 7: Our Product Categories
 * Five main product categories with representative product examples,
 * illustrative visuals, compliance note, and category-specific WhatsApp enquiry buttons.
 */
export function ProductCategories() {
  return (
    <section id="products" className="section-padding bg-white">
      <div className="section-container">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14 space-y-3">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary bg-primary-light px-3 py-1 rounded-full">
            Our Product Categories
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-ink tracking-tight">
            Comprehensive Healthcare &amp; Daily Care Categories
          </h2>
          <p className="text-ink-secondary text-base sm:text-lg leading-relaxed">
            Explore our five primary product categories. Items listed below are illustrative examples;
            please contact our store directly to confirm current product availability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {PRODUCT_CATEGORIES.map((cat, idx) => {
            const Icon = ICON_MAP[cat.iconName] || Pill;
            return (
              <motion.article
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="group flex flex-col bg-white rounded-3xl border border-borderc shadow-soft hover:shadow-card transition-all duration-300 overflow-hidden"
              >
                {/* Category Image */}
                <div className="relative h-52 overflow-hidden bg-surface-off border-b border-borderc">
                  <img
                    src={cat.image}
                    alt={cat.imageAlt}
                    loading="lazy"
                    width={600}
                    height={450}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/95 backdrop-blur-sm shadow-sm border border-borderc/60">
                    <Icon className="w-4 h-4 text-primary" aria-hidden="true" />
                    <span className="text-xs font-bold text-ink">{cat.shortName}</span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-heading text-xl font-bold text-ink mb-2">
                    {cat.name}
                  </h3>
                  <p className="text-sm text-ink-secondary leading-relaxed mb-4">
                    {cat.description}
                  </p>

                  {/* Illustrative Product List */}
                  <ul className="space-y-2 mb-5 flex-1">
                    {cat.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-sm text-ink"
                      >
                        <span className="w-5 h-5 rounded-full bg-primary-light text-primary flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3" aria-hidden="true" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Compliance / Availability Note */}
                  <div className="flex items-start gap-2 p-3 rounded-xl bg-surface-off border border-borderc text-xs text-ink-secondary mb-5">
                    <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{cat.complianceNote}</span>
                  </div>

                  {/* WhatsApp Enquire Now CTA */}
                  <a
                    href={buildWhatsAppUrl(cat.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl bg-primary hover:bg-primary-dark text-white font-semibold text-sm transition-colors shadow-sm"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Enquire Now</span>
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
