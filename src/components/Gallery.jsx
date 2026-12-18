import React, { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Expand, X, ChevronLeft, ChevronRight, Camera } from 'lucide-react';
import { GALLERY_IMAGES } from '../data/gallery';

/**
 * Section 11: Medical Shop Gallery
 * Responsive grid of replaceable store image placeholders with lightbox,
 * next/previous controls, keyboard navigation, and clear illustrative labeling.
 */
export function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const total = GALLERY_IMAGES.length;

  const openLightbox = (idx) => setSelectedIndex(idx);
  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev - 1 + total) % total));
  }, [total]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % total));
  }, [total]);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const activeItem = selectedIndex !== null ? GALLERY_IMAGES[selectedIndex] : null;

  return (
    <section id="gallery" aria-labelledby="gallery-heading" className="section-padding bg-white">
      <div className="section-container">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary bg-primary-light px-3 py-1 rounded-full">
            Store Gallery
          </span>
          <h2
            id="gallery-heading"
            className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-ink tracking-tight"
          >
            A Look Inside Our Store
          </h2>
          <p className="text-ink-secondary text-base sm:text-lg leading-relaxed">
            Preview the layout areas of a medical store. The visuals below are illustrative
            placeholders and will be replaced with actual photographs of Veeranjaneya Medical
            &amp; Fancy.
          </p>
        </div>

        {/* Responsive Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_IMAGES.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="group relative rounded-2xl overflow-hidden border border-borderc bg-surface-off shadow-soft hover:shadow-card transition-all duration-300"
            >
              <button
                type="button"
                onClick={() => openLightbox(idx)}
                className="block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                aria-label={`Open ${item.title} in full-screen lightbox`}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-surface-off">
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    width={640}
                    height={480}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Illustrative Placeholder Badge */}
                  {item.isPlaceholder && (
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-ink/75 backdrop-blur-sm text-white text-[11px] font-medium">
                      <Camera className="w-3 h-3 text-primary-emerald" aria-hidden="true" />
                      <span>Illustrative Placeholder</span>
                    </span>
                  )}

                  {/* Hover Zoom Indicator */}
                  <span className="absolute top-3 right-3 w-9 h-9 rounded-xl bg-white/90 text-ink flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                    <Expand className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>

                <div className="p-4 sm:p-5 bg-white border-t border-borderc">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-heading text-base font-bold text-ink">
                      {item.title}
                    </h3>
                    <span className="text-xs font-semibold text-primary bg-primary-light px-2.5 py-0.5 rounded-full">
                      {item.category}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-ink-secondary mt-1.5">
                    {item.caption}
                  </p>
                </div>
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Accessible Full-Screen Lightbox */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${activeItem.title} image preview`}
            className="fixed inset-0 z-50 bg-ink/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            onClick={closeLightbox}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-elevated"
            >
              {/* Close button */}
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close gallery lightbox"
                className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-ink/75 hover:bg-ink text-white flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Image stage */}
              <div className="relative bg-surface-off aspect-[4/3] max-h-[72vh] w-full flex items-center justify-center">
                <img
                  src={activeItem.src}
                  alt={activeItem.alt}
                  className="w-full h-full object-contain bg-slate-950"
                />

                {/* Previous Button */}
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-ink shadow-md flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                {/* Next Button */}
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-ink shadow-md flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Caption bar */}
              <div className="p-4 sm:p-5 bg-white border-t border-borderc flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-heading font-bold text-base sm:text-lg text-ink">
                    {activeItem.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-secondary">{activeItem.caption}</p>
                </div>
                <span className="text-xs font-semibold text-ink-secondary tabular-nums">
                  {selectedIndex + 1} / {total}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
