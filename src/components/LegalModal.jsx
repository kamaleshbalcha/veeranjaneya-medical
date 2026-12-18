import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Shield, FileText } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

/**
 * Accessible Modal Dialog for Privacy Policy & Website / Medical Disclaimer.
 */
export function LegalModal({ type, onClose }) {
  useEffect(() => {
    if (!type) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [type, onClose]);

  const isPrivacy = type === 'privacy';
  const title = isPrivacy ? 'Privacy Policy' : 'Medical & Website Disclaimer';
  const Icon = isPrivacy ? Shield : FileText;

  return (
    <AnimatePresence>
      {type && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 z-50 bg-ink/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-xl w-full shadow-elevated border border-borderc overflow-hidden"
          >
            <div className="px-6 py-5 bg-surface-off border-b border-borderc flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary-light text-primary flex items-center justify-center">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 id="legal-modal-title" className="font-heading text-lg font-bold text-ink">
                    {title}
                  </h2>
                  <p className="text-xs text-ink-secondary">{BUSINESS_INFO.name}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={`Close ${title}`}
                className="w-9 h-9 rounded-xl border border-borderc bg-white hover:bg-surface-off text-ink flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-sm text-ink-secondary leading-relaxed max-h-[65vh] overflow-y-auto">
              {isPrivacy ? (
                <>
                  <ul className="space-y-3 list-disc pl-5">
                    {BUSINESS_INFO.disclaimers.privacy.map((paragraph, i) => (
                      <li key={i}>{paragraph}</li>
                    ))}
                  </ul>
                  <p className="pt-2 text-xs text-ink-secondary">
                    For privacy-related questions, you may contact us at{' '}
                    <a
                      href={BUSINESS_INFO.contact.emailHref}
                      className="text-primary font-semibold underline"
                    >
                      {BUSINESS_INFO.contact.email}
                    </a>{' '}
                    or call {BUSINESS_INFO.contact.phoneDisplay}.
                  </p>
                </>
              ) : (
                <>
                  <p>{BUSINESS_INFO.disclaimers.medical}</p>
                  <p>
                    Product categories, sample items, and illustrative images displayed on this
                    website are for informational reference only and do not guarantee real-time
                    in-store stock.
                  </p>
                </>
              )}
            </div>

            <div className="px-6 py-4 bg-surface-off border-t border-borderc flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-dark text-white text-sm font-semibold transition-colors"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
