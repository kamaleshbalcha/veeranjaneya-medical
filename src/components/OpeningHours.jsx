import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Phone, MapPin, CalendarCheck, AlertCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { getStoreLiveStatus } from '../utils/openingHours';

/**
 * Section 13: Opening Hours
 * Displays Monday–Sunday 9:00 AM – 11:00 PM schedule, highlights the current day,
 * dynamically calculates Open Now / Closed in Asia/Kolkata timezone, and notes holiday variations.
 */
export function OpeningHours() {
  const [status, setStatus] = useState(() => getStoreLiveStatus());

  useEffect(() => {
    const interval = setInterval(() => {
      setStatus(getStoreLiveStatus());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hours"
      aria-labelledby="hours-heading"
      className="section-padding bg-surface-off border-b border-borderc"
    >
      <div className="section-container">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-3xl border border-borderc shadow-card p-6 sm:p-10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left Summary & Live Status */}
              <div className="lg:col-span-5 space-y-5">
                <div className="w-12 h-12 rounded-2xl bg-primary-light text-primary flex items-center justify-center">
                  <Clock className="w-6 h-6" aria-hidden="true" />
                </div>

                <div className="space-y-2">
                  <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary">
                    Store Hours
                  </span>
                  <h2
                    id="hours-heading"
                    className="font-heading text-2xl sm:text-3xl font-bold text-ink tracking-tight"
                  >
                    We&apos;re Here for You Every Day
                  </h2>
                </div>

                {/* Live Asia/Kolkata Status Pill */}
                <div className="p-4 rounded-2xl bg-surface-off border border-borderc space-y-2">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                      Current Status (IST)
                    </span>
                    <span
                      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold ${
                        status.isOpen
                          ? 'bg-primary-light text-primary-dark'
                          : 'bg-slate-200 text-ink'
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${
                          status.isOpen ? 'bg-primary-emerald' : 'bg-slate-500'
                        }`}
                        aria-hidden="true"
                      />
                      {status.statusLabel}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-ink">
                    {status.weekdayName} &bull; {status.istTimeString} IST
                  </p>
                  <p className="text-xs text-ink-secondary">{status.nextActionText}</p>
                </div>

                <div className="flex items-start gap-2.5 text-xs text-ink-secondary leading-relaxed">
                  <AlertCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <p>{BUSINESS_INFO.hours.holidayNote}</p>
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={BUSINESS_INFO.contact.phoneHref}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-primary hover:bg-primary-dark text-white text-sm font-semibold transition-colors"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>Phone Enquiry</span>
                  </a>
                  <a
                    href={BUSINESS_INFO.maps.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-surface-off hover:bg-primary-light text-ink border border-borderc text-sm font-semibold transition-colors"
                  >
                    <MapPin className="w-4 h-4 text-primary" aria-hidden="true" />
                    <span>Visit Our Store</span>
                  </a>
                </div>
              </div>

              {/* Right Weekly Schedule */}
              <div className="lg:col-span-7">
                <div className="rounded-2xl border border-borderc overflow-hidden">
                  <div className="px-5 py-3.5 bg-surface-off border-b border-borderc flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm font-bold text-ink">
                      <CalendarCheck className="w-4 h-4 text-primary" aria-hidden="true" />
                      <span>Weekly Opening Schedule</span>
                    </div>
                    <span className="text-xs font-medium text-ink-secondary">
                      {BUSINESS_INFO.hours.workingDays}
                    </span>
                  </div>

                  <ul className="divide-y divide-borderc">
                    {BUSINESS_INFO.hours.schedule.map((row) => {
                      const isToday = row.dayIndex === status.currentDayIndex;
                      return (
                        <li
                          key={row.day}
                          className={`px-5 py-3.5 flex items-center justify-between gap-4 text-sm sm:text-base transition-colors ${
                            isToday
                              ? 'bg-primary-light/65 font-semibold text-primary-dark'
                              : 'bg-white text-ink'
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <span>{row.day}</span>
                            {isToday && (
                              <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-primary text-white">
                                Today
                              </span>
                            )}
                          </div>
                          <span className="tabular-nums">{row.hours}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
