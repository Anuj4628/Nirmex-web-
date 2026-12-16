import React from 'react';
import { SITE_CONFIG } from '@/config/site.config';
import './TopContactBar.css';

/**
 * Slim Corporate Top Contact Information Bar
 * Rendered globally above the main navigation bar.
 */
export const TopContactBar = () => {
  return (
    <div className="nirmex-topbar" role="region" aria-label="Direct Contact Information">
      <div className="nirmex-topbar__inner">
        <div className="nirmex-topbar__items">
          <a
            href={SITE_CONFIG.contactPerson.telUrl}
            className="nirmex-topbar__link"
            aria-label={`Call ${SITE_CONFIG.contactPerson.name} at ${SITE_CONFIG.contactPerson.mobile}`}
          >
            <svg
              className="nirmex-topbar__icon"
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            <span>{SITE_CONFIG.contactPerson.mobile}</span>
          </a>

          <span className="nirmex-topbar__divider" aria-hidden="true" />

          <a
            href={SITE_CONFIG.emails.domesticSales.mailtoUrl}
            className="nirmex-topbar__link"
            aria-label={`Email Nirmex Metal Industries at ${SITE_CONFIG.emails.domesticSales.email}`}
          >
            <svg
              className="nirmex-topbar__icon"
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
            <span>{SITE_CONFIG.emails.domesticSales.email}</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default TopContactBar;
