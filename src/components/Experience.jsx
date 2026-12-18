import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Sprout, Users, Layers, Award, HeartPulse } from 'lucide-react';

const JOURNEY_THEMES = [
  {
    icon: Sprout,
    title: 'Our Beginning',
    description:
      'Started with a clear purpose: to be an approachable, dependable neighbourhood store for everyday medicines and healthcare essentials.',
  },
  {
    icon: Users,
    title: 'Growing with Our Community',
    description:
      'Building lasting familiarity with families in Ongole through courteous guidance and consistent daily availability.',
  },
  {
    icon: Layers,
    title: 'Expanding Our Product Range',
    description:
      'Thoughtfully adding medical equipment, personal skincare, baby care items, and first aid supplies alongside medicines.',
  },
  {
    icon: Award,
    title: 'More Than 33 Years of Service',
    description:
      'Standing by the community for over 33 years on Kurnool Road with steady values of care and accessibility.',
  },
  {
    icon: HeartPulse,
    title: 'Continuing Our Commitment',
    description:
      'Making it even simpler for customers to enquire about products, check store hours, and visit our physical store.',
  },
];

function AnimatedExperienceCounter() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReducedMotion = useReducedMotion();
  const [count, setCount] = useState(prefersReducedMotion ? 33 : 0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setCount(33);
      return;
    }
    if (!isInView) return;

    let frameId;
    const durationMs = 1100;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * 33));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, prefersReducedMotion]);

  return (
    <div
      ref={ref}
      className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-3xl p-6 sm:p-8 text-center lg:text-left"
    >
      <p className="text-xs font-semibold uppercase tracking-widest text-emerald-200 mb-2">
        Serving Ongole for Over 33 Years
      </p>
      <div className="flex items-baseline justify-center lg:justify-start gap-2">
        <span className="font-heading text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white tabular-nums">
          {count}+
        </span>
        <span className="font-heading text-xl sm:text-2xl font-bold text-primary-emerald">
          Years
        </span>
      </div>
      <p className="text-sm sm:text-base text-emerald-100/90 mt-3 leading-relaxed">
        Over 33 years of experience serving individuals and families with healthcare essentials
        and dependable customer care.
      </p>
    </div>
  );
}

/**
 * Section 6: Our Experience and Journey
 * Dark green premium section featuring an animated 20+ years counter and broad business themes.
 */
export function Experience() {
  return (
    <section
      id="experience"
      className="section-padding bg-primary-dark text-white relative overflow-hidden"
    >
      {/* Subtle decorative accents */}
      <div
        className="pointer-events-none absolute -top-28 -right-28 w-96 h-96 rounded-full bg-primary-emerald/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-primary/30 blur-3xl"
        aria-hidden="true"
      />

      <div className="section-container relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Summary & Counter */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-emerald-200 bg-white/10 px-3.5 py-1.5 rounded-full mb-3">
                Our Experience &amp; Journey
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-tight">
                A Journey of Trust, Care and Dedication
              </h2>
            </div>

            <p className="text-emerald-100/85 text-base leading-relaxed">
              Our story is built around consistent everyday service rather than flashy claims—being
              here when families in Ongole need medicines, healthcare devices, and daily care
              essentials.
            </p>

            <AnimatedExperienceCounter />
          </div>

          {/* Right Broad Business Themes Timeline */}
          <div className="lg:col-span-7 space-y-4">
            {JOURNEY_THEMES.map((theme, idx) => {
              const Icon = theme.icon;
              return (
                <motion.div
                  key={theme.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.07 }}
                  className="flex items-start gap-4 sm:gap-5 p-5 sm:p-6 rounded-2xl bg-white/[0.06] hover:bg-white/[0.1] border border-white/10 transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary-emerald/20 text-primary-emerald flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-white">{theme.title}</h3>
                    <p className="text-sm sm:text-base text-emerald-100/85 mt-1.5 leading-relaxed">
                      {theme.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
