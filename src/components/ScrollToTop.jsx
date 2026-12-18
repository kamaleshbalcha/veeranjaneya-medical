import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useScrollPosition } from '../hooks/useScrollPosition';

/**
 * Separate Scroll to Top floating button that appears smoothly after scrolling.
 * Positioned neatly above the bottom-right WhatsApp button so nothing overlaps.
 */
export function ScrollToTop() {
  const scrollY = useScrollPosition();
  const isVisible = scrollY > 420;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          initial={{ opacity: 0, scale: 0.85, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 10 }}
          transition={{ duration: 0.2 }}
          aria-label="Scroll back to top"
          title="Scroll to Top"
          className="fixed bottom-20 right-4 sm:bottom-24 sm:right-6 z-30 w-11 h-11 rounded-full bg-white hover:bg-primary-light text-primary-dark border border-borderc shadow-card flex items-center justify-center transition-colors"
        >
          <ArrowUp className="w-5 h-5" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
