import React from 'react';
import { SITE_CONFIG } from '@/config/site.config';
import './FloatingContactButtons.css';

/**
 * Global Floating Phone & Official WhatsApp Contact Buttons
 * Fixed to the bottom-right viewport corner across every page.
 * Connected directly to Mr. Naresh Lodha's contact number.
 */
export const FloatingContactButtons = () => {
  const { mobile, telUrl, whatsappUrl, name } = SITE_CONFIG.contactPerson;

  return (
    <div className="nirmex-floating-actions" aria-label="Quick Contact Actions">
      {/* 1. Direct Phone Dialer Button */}
      <a
        href={telUrl}
        className="nirmex-floating-btn nirmex-floating-btn--phone"
        aria-label={`Call ${name} at ${mobile}`}
        title={`Call ${name} (${mobile})`}
      >
        <svg
          width="21"
          height="21"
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
      </a>

      {/* 2. Official WhatsApp Brand Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="nirmex-floating-btn nirmex-floating-btn--whatsapp"
        aria-label={`Message ${name} on WhatsApp (${mobile})`}
        title={`WhatsApp ${name} (${mobile})`}
      >
        <svg
          width="25"
          height="25"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-.984-.328-1.703-.641-3.016-1.297-4.969-4.328-5.125-4.531-.141-.203-1.219-1.625-1.219-3.094s.766-2.188 1.047-2.484c.266-.297.594-.375.797-.375h.578c.188 0 .438-.078.688.531.25.609.859 2.094.938 2.25.078.156.125.328.031.531-.094.203-.141.328-.297.5-.156.172-.313.391-.453.516-.156.156-.313.328-.141.625.172.297.781 1.281 1.672 2.078 1.156 1.031 2.125 1.344 2.422 1.5.297.156.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.156.266.094 1.734.813 2.031.969.297.156.484.219.563.344.078.125.078.734-.172 1.438z" />
        </svg>
      </a>
    </div>
  );
};

export default FloatingContactButtons;
