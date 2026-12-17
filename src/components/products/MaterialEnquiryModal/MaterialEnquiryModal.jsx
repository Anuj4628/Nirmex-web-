import React, { useState, useEffect } from 'react';
import EnquiryChannelModal from '@/components/common/EnquiryChannelModal/EnquiryChannelModal';
import { OFFICIAL_WHATSAPP_URL } from '@/utils/enquiryChannels';
import './MaterialEnquiryModal.css';

/**
 * MaterialEnquiryModal Component
 * 
 * Interactive Material Specification & Instant Enquiry Dialog:
 * - Prefills exact material name and product category
 * - Displays technical specifications, standard compliance, and certified grades
 * - Allows quick quote enquiry and direct WhatsApp/Email dispatch
 * - Accessible with ESC key handling and backdrop click
 */
export const MaterialEnquiryModal = ({
  isOpen,
  onClose,
  material,
  category,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    quantity: '',
    notes: '',
  });
  const [channelModalOpen, setChannelModalOpen] = useState(false);
  const [readyEnquiry, setReadyEnquiry] = useState(null);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    if (!isOpen) {
      setChannelModalOpen(false);
      setSubmitError('');
      return;
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && !channelModalOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, channelModalOpen]);

  if (!isOpen || !material) return null;

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (submitError) {
      setSubmitError('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (channelModalOpen) return;

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedPhone = formData.phone.trim();
    const trimmedNotes = formData.notes.trim();

    if (trimmedName.length < 2) {
      setSubmitError('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setSubmitError('Please enter a valid email address.');
      return;
    }
    if (trimmedPhone.replace(/\D/g, '').length < 6) {
      setSubmitError('Please enter a valid phone / WhatsApp number.');
      return;
    }

    setSubmitError('');
    setReadyEnquiry({
      name: trimmedName,
      email: trimmedEmail,
      phone: trimmedPhone,
      productCategory: category?.division || '',
      product: material.productName || category?.name || material.name,
      material: material.materialName || material.name,
      grade: material.gradeName || material.grades || '',
      standards: material.standards || '',
      message: trimmedNotes,
      sourcePage: `${category?.division ? `${category.division} – ` : ''}${material.name}`,
      sourceUrl: typeof window !== 'undefined' ? window.location.href : '',
    });
    setChannelModalOpen(true);
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Nirmex Metal Industries, I am inquiring about: ${material.name} (${category?.name || 'Material'}). Could you please provide quotation and stock availability?`
  );

  return (
    <div
      className="nirmex-material-modal__backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="material-modal-title"
    >
      <div
        className="nirmex-material-modal__card"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Close Button */}
        <button
          type="button"
          className="nirmex-material-modal__close-btn"
          onClick={onClose}
          aria-label="Close modal"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {/* Modal Header */}
        <header className="nirmex-material-modal__header">
          <div className="nirmex-material-modal__eyebrow-wrap">
            <span className="nirmex-material-modal__pill">{category?.division || 'Nirmex Industrial'}</span>
            <span className="nirmex-material-modal__pill-sep">•</span>
            <span className="nirmex-material-modal__category">{category?.name}</span>
          </div>
          <h2 id="material-modal-title" className="nirmex-material-modal__title">
            {material.name}
          </h2>
        </header>

        {/* Modal Content Grid */}
        <div className="nirmex-material-modal__body">
          {/* Left Column: Image & Technical Specification Highlights */}
          <div className="nirmex-material-modal__col-info">
            <div className="nirmex-material-modal__img-wrap">
              <img
                src={material.image}
                alt={material.name}
                className="nirmex-material-modal__img"
                loading="lazy"
              />
              <span className="nirmex-material-modal__img-badge">Certified Mill Stock</span>
            </div>

            <div className="nirmex-material-modal__specs">
              <h3 className="nirmex-material-modal__specs-title">Technical Specifications</h3>
              
              <div className="nirmex-material-modal__spec-row">
                <span className="nirmex-material-modal__spec-label">Common Grades:</span>
                <span className="nirmex-material-modal__spec-val">{material.grades || '304, 316L, Duplex, Inconel, Monel'}</span>
              </div>

              <div className="nirmex-material-modal__spec-row">
                <span className="nirmex-material-modal__spec-label">Standard Compliance:</span>
                <span className="nirmex-material-modal__spec-val">{material.standards || 'ASTM / ASME, DIN, EN 10204 3.1'}</span>
              </div>

              <div className="nirmex-material-modal__spec-row">
                <span className="nirmex-material-modal__spec-label">Inspection &amp; Test:</span>
                <span className="nirmex-material-modal__spec-val">100% PMI Tested, EN 10204 3.1 MTC</span>
              </div>
            </div>
          </div>

          {/* Right Column: Instant Quotation Enquiry Form */}
          <div className="nirmex-material-modal__col-form">
            <form className="nirmex-material-modal__form" onSubmit={handleSubmit} noValidate>
                <div className="nirmex-material-modal__form-header">
                  <h3 className="nirmex-material-modal__form-title">Request Quotation &amp; Stock Availability</h3>
                  <p className="nirmex-material-modal__form-sub">
                    Direct mill pricing with complete EN 10204 3.1 test certifications.
                  </p>
                </div>

                <div className="nirmex-material-modal__field">
                  <label htmlFor="modal-product" className="nirmex-material-modal__label">
                    Selected Product / Material
                  </label>
                  <input
                    id="modal-product"
                    type="text"
                    value={`${material.name} — ${category?.name || ''}`}
                    readOnly
                    className="nirmex-material-modal__input nirmex-material-modal__input--readonly"
                  />
                </div>

                <div className="nirmex-material-modal__row">
                  <div className="nirmex-material-modal__field">
                    <label htmlFor="modal-name" className="nirmex-material-modal__label">
                      Your Full Name <span className="nirmex-req">*</span>
                    </label>
                    <input
                      id="modal-name"
                      type="text"
                      required
                      placeholder="e.g. Rajesh Kumar"
                      value={formData.name}
                      onChange={(e) => updateField('name', e.target.value)}
                      className="nirmex-material-modal__input"
                    />
                  </div>

                  <div className="nirmex-material-modal__field">
                    <label htmlFor="modal-phone" className="nirmex-material-modal__label">
                      Phone / WhatsApp <span className="nirmex-req">*</span>
                    </label>
                    <input
                      id="modal-phone"
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      className="nirmex-material-modal__input"
                    />
                  </div>
                </div>

                <div className="nirmex-material-modal__field">
                  <label htmlFor="modal-email" className="nirmex-material-modal__label">
                    Corporate Email Address <span className="nirmex-req">*</span>
                  </label>
                  <input
                    id="modal-email"
                    type="email"
                    required
                    placeholder="purchase@company.com"
                    value={formData.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    className="nirmex-material-modal__input"
                  />
                </div>

                <div className="nirmex-material-modal__field">
                  <label htmlFor="modal-notes" className="nirmex-material-modal__label">
                    Required Quantity, Size &amp; Schedule
                  </label>
                  <textarea
                    id="modal-notes"
                    rows="3"
                    placeholder="Specify sizes, wall thickness, pressure ratings, or target delivery date..."
                    value={formData.notes}
                    onChange={(e) => updateField('notes', e.target.value)}
                    className="nirmex-material-modal__textarea"
                  />
                </div>

                {submitError && (
                  <div className="nirmex-material-modal__error" role="alert">
                    {submitError}
                  </div>
                )}

                <div className="nirmex-material-modal__form-actions">
                  <button
                    type="submit"
                    className="nirmex-material-modal__btn nirmex-material-modal__btn--submit"
                  >
                    <span>Submit Quotation Request</span>
                  </button>

                  <a
                    href={`${OFFICIAL_WHATSAPP_URL}?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nirmex-material-modal__btn nirmex-material-modal__btn--wa-small"
                    title="Direct WhatsApp enquiry"
                  >
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </form>
          </div>
        </div>
      </div>

      <EnquiryChannelModal
        isOpen={channelModalOpen}
        onClose={() => setChannelModalOpen(false)}
        enquiry={readyEnquiry}
      />
    </div>
  );
};

export default MaterialEnquiryModal;

