import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Sparkles, Activity, Baby, Cross, Pill } from 'lucide-react';

const ESSENTIALS_EDITORIAL = [
  {
    id: 'everyday-medical',
    title: 'Everyday Medical Needs',
    subtitle: 'Allopathic Medicines',
    description:
      'Accessible everyday over-the-counter and prescription medicines dispensed responsibly with clear guidance.',
    image: '/images/products/allopathic-medicines.jpg',
    icon: Pill,
    featured: true,
  },
  {
    id: 'skincare-essentials',
    title: 'Personal Skincare Essentials',
    subtitle: 'Skin Care Products',
    description:
      'Moisturizers, sunscreens, gentle face washes, and daily skin protection products for every family member.',
    image: '/images/products/skin-care.jpg',
    icon: Sparkles,
  },
  {
    id: 'baby-care-items',
    title: 'Baby Care Products',
    subtitle: 'Gentle Hygiene & Care',
    description:
      'Baby lotions, mild soaps, shampoos, diapers, and wipes selected for delicate everyday infant care.',
    image: '/images/products/baby-care.jpg',
    icon: Baby,
  },
  {
    id: 'medical-devices',
    title: 'Medical Equipment',
    subtitle: 'Home Monitoring Devices',
    description:
      'Digital blood pressure monitors, thermometers, glucometers, and nebulizers for routine home monitoring.',
    image: '/images/products/medical-equipment.jpg',
    icon: Activity,
  },
  {
    id: 'first-aid-kits',
    title: 'First Aid Supplies',
    subtitle: 'Wound & Emergency Care',
    description:
      'Bandages, sterile gauze, cotton, medical tape, and antiseptic essentials for preparedness at home or travel.',
    image: '/images/products/first-aid.jpg',
    icon: Cross,
  },
];

/**
 * Section 9: Healthcare Essentials
 * Editorial showcase highlighting the five confirmed product categories.
 */
export function HealthcareEssentials() {
  const [featuredItem, ...gridItems] = ESSENTIALS_EDITORIAL;
  const FeaturedIcon = featuredItem.icon;

  return (
    <section aria-labelledby="essentials-heading" className="section-padding bg-white">
      <div className="section-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl space-y-3">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary bg-primary-light px-3 py-1 rounded-full">
              Family Healthcare Showcase
            </span>
            <h2
              id="essentials-heading"
              className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-ink tracking-tight"
            >
              Healthcare Essentials for Every Family
            </h2>
            <p className="text-ink-secondary text-base sm:text-lg leading-relaxed">
              From routine household healthcare essentials to personal care and baby hygiene, find
              dependable everyday categories in one convenient Ongole location.
            </p>
          </div>

          <a
            href="#products"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primary hover:bg-primary-dark text-white font-semibold text-sm shadow-sm transition-colors self-start md:self-auto shrink-0"
          >
            <span>Explore Products</span>
            <ArrowDown className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Large Featured Editorial Card */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 group relative rounded-3xl overflow-hidden border border-borderc shadow-card bg-surface-off min-h-[380px] lg:min-h-[500px] flex flex-col justify-end"
          >
            <img
              src={featuredItem.image}
              alt={`Illustrative ${featuredItem.title}`}
              loading="lazy"
              width={720}
              height={540}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-primary-dark/95 via-primary-dark/55 to-transparent"
              aria-hidden="true"
            />
            <div className="relative p-6 sm:p-8 text-white space-y-2.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm text-emerald-200 text-xs font-semibold">
                <FeaturedIcon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{featuredItem.subtitle}</span>
              </div>
              <h3 className="font-heading text-2xl sm:text-3xl font-bold">
                {featuredItem.title}
              </h3>
              <p className="text-sm sm:text-base text-emerald-100/90 max-w-lg leading-relaxed">
                {featuredItem.description}
              </p>
            </div>
          </motion.article>

          {/* Four Editorial Category Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {gridItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.07 }}
                  className="group rounded-2xl overflow-hidden border border-borderc bg-white shadow-soft hover:shadow-card transition-all duration-300 flex flex-col"
                >
                  <div className="h-40 overflow-hidden bg-surface-off border-b border-borderc">
                    <img
                      src={item.image}
                      alt={`Illustrative ${item.title}`}
                      loading="lazy"
                      width={480}
                      height={360}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-center gap-2 text-xs font-semibold text-primary mb-1.5">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                      <span>{item.subtitle}</span>
                    </div>
                    <h3 className="font-heading text-lg font-bold text-ink mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-ink-secondary leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
