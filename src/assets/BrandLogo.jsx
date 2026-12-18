import React from 'react';
import { BUSINESS_INFO } from '../data/business';

/**
 * Brand Logo Component for Veeranjaneya Medical & Fancy.
 * Renders the store's official horizontal logo image on light backgrounds
 * and wraps it in a clean white pill container on dark backgrounds (such as the footer).
 */
export function BrandLogo({ variant = 'full', theme = 'light', className = '' }) {
  if (variant === 'compact') {
    return (
      <img
        src="/favicon.svg"
        alt={BUSINESS_INFO.name}
        className={`h-10 w-10 shrink-0 ${className}`}
      />
    );
  }

  if (theme === 'dark') {
    return (
      <div
        className={`inline-flex items-center bg-white rounded-2xl px-3.5 py-2 shadow-sm ${className}`}
      >
        <img
          src="/images/logo.jpg"
          alt={`${BUSINESS_INFO.name} - 20+ Years of Care & Trust`}
          className="h-11 sm:h-12 w-auto object-contain"
        />
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center select-none ${className}`}>
      <img
        src="/images/logo.jpg"
        alt={`${BUSINESS_INFO.name} - 20+ Years of Care & Trust`}
        className="h-[52px] sm:h-14 lg:h-12 w-auto max-w-[235px] sm:max-w-none object-contain"
      />
    </div>
  );
}
