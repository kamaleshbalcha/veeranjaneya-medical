import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Target, HandHeart, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

const ABOUT_SHOWCASE_PICS = [
  {
    src: '/images/products/tablets.jpg',
    alt: 'Allopathic medicines and tablets',
    label: 'Medicines',
  },
  {
    src: '/images/products/bp-monitor.jpg',
    alt: 'Home medical equipment and monitors',
    label: 'Medical Equipment',
  },
  {
    src: '/images/products/skin-creams.jpg',
    alt: 'Personal skin care essentials',
    label: 'Skin Care',
  },
  {
    src: '/images/products/first-aid-kit.jpg',
    alt: 'First aid supplies and kits',
    label: 'First Aid & Baby Care',
  },
];

/**
 * Section 4: About Our Medical Shop
 * Clean two-column layout with a 2x2 healthcare product showcase grid,
 * 33+ years badge, exact shop description, and Mission & Commitment cards.
 */
export function About() {
  return (
    <section id="about" className="section-padding bg-white">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left 2x2 Product Pics Grid */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 relative"
          >
            <div className="grid grid-cols-2 gap-3.5 sm:gap-4 p-3.5 sm:p-4 rounded-3xl bg-surface-off border border-borderc shadow-card">
              {ABOUT_SHOWCASE_PICS.map((pic) => (
                <div
                  key={pic.label}
                  className="group rounded-2xl overflow-hidden bg-white border border-borderc shadow-soft"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-surface-off">
                    <img
                      src={pic.src}
                      alt={pic.alt}
                      loading="lazy"
                      width={360}
                      height={270}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="px-3 py-2 text-xs font-semibold text-ink text-center bg-white border-t border-borderc">
                    {pic.label}
                  </div>
                </div>
              ))}
            </div>

            {/* 33+ Years Floating Experience Badge */}
            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:-right-4 bg-primary-dark text-white rounded-2xl px-5 py-4 shadow-elevated border border-white/10 inline-flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-primary-emerald/20 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6 text-primary-emerald" aria-hidden="true" />
              </div>
              <div>
                <p className="font-heading text-xl font-extrabold leading-none">33+ Years</p>
                <p className="text-xs text-emerald-100 mt-1">Community Experience</p>
              </div>
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6"
          >
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary bg-primary-light px-3 py-1 rounded-full mb-3">
                About Our Medical Shop
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-ink tracking-tight leading-tight">
                More Than 33 Years of Care and Commitment
              </h2>
            </div>

            <div className="space-y-4 text-ink-secondary text-base leading-relaxed">
              <p>
                <strong className="text-ink font-semibold">{BUSINESS_INFO.name}</strong> is an
                established medical and healthcare store located on Kurnool Road, opposite Mourya
                Inn, Ongole, Andhra Pradesh.
              </p>
              <p>
                With more than 33 years of experience, our shop is dedicated to serving the
                everyday healthcare needs of individuals and families.
              </p>
              <p>
                We provide a range of medicines, medical equipment, skincare products, baby care
                essentials and first aid products. Our focus is on customer service, accessibility
                and helping our community find the healthcare products they need.
              </p>
            </div>

            {/* Mission & Commitment Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="rounded-2xl p-5 bg-surface-off border border-borderc">
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="w-9 h-9 rounded-lg bg-primary-light text-primary flex items-center justify-center">
                    <Target className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading font-bold text-base text-ink">Our Mission</h3>
                </div>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  To make everyday medicines, healthcare essentials, and personal care items
                  conveniently accessible to families across Ongole.
                </p>
              </div>

              <div className="rounded-2xl p-5 bg-surface-off border border-borderc">
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="w-9 h-9 rounded-lg bg-primary-light text-primary flex items-center justify-center">
                    <HandHeart className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading font-bold text-base text-ink">Our Commitment</h3>
                </div>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  Providing courteous, reliable customer assistance and maintaining a well-stocked,
                  easy-to-visit store open every day.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-sm text-ink-secondary pt-1">
              <MapPin className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
              <span>{BUSINESS_INFO.address.full}</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
