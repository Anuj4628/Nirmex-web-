import React, { useEffect, useMemo } from 'react';
import {
  OFFICIAL_ENQUIRY_EMAIL,
  buildGmailComposeUrl,
  buildWhatsAppEnquiryUrl,
} from '@/utils/enquiryChannels';
import { SITE_CONFIG } from '@/config/site.config';
import './EnquiryChannelModal.css';

/**
 * EnquiryChannelModal Component
 *
 * Dual-channel dispatch popup shown AFTER validating an enquiry or Get Quote form.
 * Lets the visitor choose between opening a pre-filled Gmail compose window or a
 * pre-filled WhatsApp chat — never sends messages automatically and preserves all
 * entered form data when closed.
 */
export const EnquiryChannelModal = ({
  isOpen,
  onClose,
  enquiry,
  editButtonLabel = 'Edit Enquiry Details',
}) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose?.();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const gmailUrl = useMemo(() => buildGmailComposeUrl(enquiry || {}), [enquiry]);
  const whatsappUrl = useMemo(() => buildWhatsAppEnquiryUrl(enquiry || {}), [enquiry]);

  if (!isOpen || !enquiry) return null;

  const whatsappDisplay = SITE_CONFIG.contactPerson?.mobile || '+91 9930395528';

  return (
    <div
      className="nirmex-channel-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="nirmex-channel-modal-title"
      onClick={onClose}
    >
      <div
        className="nirmex-channel-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="nirmex-channel-modal__close"
          onClick={onClose}
          aria-label="Close enquiry channel popup"
          title="Close"
        >
          ×
        </button>

        <div className="nirmex-channel-modal__header">
          <div className="nirmex-channel-modal__badge">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
            <span>VALIDATED &amp; PRE-FILLED</span>
          </div>

          <h3 id="nirmex-channel-modal-title" className="nirmex-channel-modal__title">
            Your Enquiry Is Ready!
          </h3>
          <p className="nirmex-channel-modal__subtitle">
            Choose your preferred method to send your enquiry to our team.
          </p>
        </div>

        <div className="nirmex-channel-options" role="group" aria-label="Choose sending channel">
          {/* Option 1: Gmail (Red / White Theme) */}
          <a
            href={gmailUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="nirmex-channel-card nirmex-channel-card--gmail"
            aria-label={`Send via Gmail to ${OFFICIAL_ENQUIRY_EMAIL}`}
          >
            <span className="nirmex-channel-card__icon nirmex-channel-card__icon--gmail" aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                <rect
                  x="2.25"
                  y="4.25"
                  width="19.5"
                  height="15.5"
                  rx="2.5"
                  fill="#FFFFFF"
                  stroke="#D93025"
                  strokeWidth="1.8"
                />
                <path
                  d="M3.5 6.2L12 13L20.5 6.2"
                  stroke="#D93025"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>

            <span className="nirmex-channel-card__content">
              <span className="nirmex-channel-card__label">Send via Gmail</span>
              <span className="nirmex-channel-card__subtext">Continue to Gmail</span>
            </span>

            <span className="nirmex-channel-card__arrow" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </span>
          </a>

          <div className="nirmex-channel-divider" aria-hidden="true">
            <span>OR</span>
          </div>

          {/* Option 2: WhatsApp (Green / White Theme) */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="nirmex-channel-card nirmex-channel-card--whatsapp"
            aria-label={`Send via WhatsApp to ${whatsappDisplay}`}
          >
            <span className="nirmex-channel-card__icon nirmex-channel-card__icon--whatsapp" aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-.984-.328-1.703-.641-3.016-1.297-4.969-4.328-5.125-4.531-.141-.203-1.219-1.625-1.219-3.094s.766-2.188 1.047-2.484c.266-.297.594-.375.797-.375h.578c.188 0 .438-.078.688.531.25.609.859 2.094.938 2.25.078.156.125.328.031.531-.094.203-.141.328-.297.5-.156.172-.313.391-.453.516-.156.156-.313.328-.141.625.172.297.781 1.281 1.672 2.078 1.156 1.031 2.125 1.344 2.422 1.5.297.156.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.156.266.094 1.734.813 2.031.969.297.156.484.219.563.344.078.125.078.734-.172 1.438z" />
              </svg>
            </span>

            <span className="nirmex-channel-card__content">
              <span className="nirmex-channel-card__label">Send via WhatsApp</span>
              <span className="nirmex-channel-card__subtext">Continue to WhatsApp</span>
            </span>

            <span className="nirmex-channel-card__arrow" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </span>
          </a>
        </div>

        <p className="nirmex-channel-modal__note">
          Your enquiry opens pre-filled in your chosen app — review and press <strong>Send</strong> to complete dispatch.
        </p>

        <div className="nirmex-channel-modal__footer">
          <button
            type="button"
            className="nirmex-channel-modal__edit-btn"
            onClick={onClose}
          >
            {editButtonLabel}
          </button>
        </div>
      </div>
    </div>
  );
};

export default EnquiryChannelModal;
