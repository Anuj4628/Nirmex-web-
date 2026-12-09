import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import nirmexLogo from '@/assets/logos/nirmex-logo.png';
import { SITE_CONFIG } from '@/config/site.config';
import './Footer.css';

/**
 * Corporate Footer Component - NIRMEX METAL INDUSTRIES
 * Minimal, balanced three-column industrial B2B footer.
 */
export const Footer = () => {
  const navigate = useNavigate();
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const catalogueContent = document.querySelector('.nirmex-catalogue-content');
    if (catalogueContent) {
      catalogueContent.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleLinkClick = (e, href) => {
    if (href.startsWith('/#')) {
      e.preventDefault();
      const hash = href.replace('/#', '#');
      if (window.location.pathname === '/') {
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      } else {
        navigate('/');
        setTimeout(() => {
          const el = document.querySelector(hash);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      }
    } else if (href.startsWith('/')) {
      e.preventDefault();
      navigate(href);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer id="contact" className="nirmex-footer" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">Nirmex Metal Industries Corporate Footer</h2>

      <div className="nirmex-footer__container">
        {/* =================================================================
            3-COLUMN CORPORATE FOOTER GRID
            ================================================================= */}
        <div className="nirmex-footer__grid">

          {/* COLUMN 1: COMPANY BRANDING */}
          <div className="nirmex-footer__col nirmex-footer__col--brand">
            <a href="/" className="nirmex-footer__logo-wrap" aria-label="Nirmex Metal Industries Home">
              <img
                src={nirmexLogo}
                alt="Nirmex Metal Industries Logo"
                className="nirmex-footer__logo"
                width="290"
                height="60"
              />
            </a>

            <p className="nirmex-footer__about">
              Leading manufacturer and global exporter of stainless steel, carbon steel, and alloy pipe fittings, forged flanges, fasteners, and industrial piping solutions engineered for critical industrial applications.
            </p>

            <div className="nirmex-footer__standards">
              <p className="nirmex-footer__standard-line">ISO 9001:2015 Certified</p>
              <p className="nirmex-footer__standard-line">ASME &amp; DIN Compliance</p>
            </div>
          </div>

          {/* COLUMN 2: QUICK LINKS */}
          <div className="nirmex-footer__col nirmex-footer__col--links">
            <h3 className="nirmex-footer__col-title">Quick Links</h3>
            <ul className="nirmex-footer__nav-list">
              {SITE_CONFIG.quickLinks.map((link) => (
                <li key={link.label} className="nirmex-footer__nav-item">
                  <Link
                    to={link.href}
                    className="nirmex-footer__nav-link"
                    onClick={(e) => handleLinkClick(e, link.href)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3: CONTACT INFORMATION */}
          <div className="nirmex-footer__col nirmex-footer__col--contact">
            <h3 className="nirmex-footer__col-title">Contact Information</h3>

            <div className="footer-contact-sections">
              <div className="footer-contact-column">
                {/* Head Office */}
                <div className="footer-contact-block">
                  <h4 className="footer-contact-subheading">Head Office</h4>
                  <p className="footer-contact-company">{SITE_CONFIG.headOffice.company}</p>
                  <address className="footer-address">
                    <span>{SITE_CONFIG.headOffice.addressLine1}</span>
                    <span>{SITE_CONFIG.headOffice.addressLine2}</span>
                    <span>{SITE_CONFIG.headOffice.addressLine3}</span>
                  </address>
                  <p className="footer-contact-person">
                    Contact Person: {SITE_CONFIG.contactPerson.name}
                  </p>
                  <div className="footer-link-stack">
                    <a href={SITE_CONFIG.contactPerson.telUrl} className="footer-contact-link">
                      <svg className="footer-item-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                      <span>{SITE_CONFIG.contactPerson.mobile}</span>
                    </a>
                    <a href={SITE_CONFIG.telephone.telUrl} className="footer-contact-link">
                      <svg className="footer-item-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                      <span>{SITE_CONFIG.telephone.display}</span>
                    </a>
                  </div>
                </div>

                {/* Manufacturing Unit */}
                <div className="footer-contact-block">
                  <h4 className="footer-contact-subheading">{SITE_CONFIG.manufacturingUnit.title}</h4>
                  <address className="footer-address">
                    <span>{SITE_CONFIG.manufacturingUnit.locationLine1}</span>
                    <span>{SITE_CONFIG.manufacturingUnit.locationLine2}</span>
                  </address>
                  <a href={SITE_CONFIG.manufacturingUnit.telUrl} className="footer-contact-link">
                    <svg className="footer-item-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                    <span>{SITE_CONFIG.manufacturingUnit.mobile}</span>
                  </a>
                </div>
              </div>

              {/* Sales & Enquiries Emails */}
              <div className="footer-contact-block footer-contact-block--emails">
                <h4 className="footer-contact-subheading">Sales &amp; Enquiries</h4>
                <div className="footer-email-list">
                  <div className="footer-email-item">
                    <span className="footer-email-label">Domestic Sales</span>
                    <a href={SITE_CONFIG.emails.domesticSales.mailtoUrl} className="footer-email-link">
                      <svg className="footer-item-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect width="20" height="16" x="2" y="4" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                      </svg>
                      <span>{SITE_CONFIG.emails.domesticSales.email}</span>
                    </a>
                  </div>

                  <div className="footer-email-item">
                    <span className="footer-email-label">Global Exports</span>
                    <a href={SITE_CONFIG.emails.exports.mailtoUrl} className="footer-email-link">
                      <svg className="footer-item-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect width="20" height="16" x="2" y="4" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                      </svg>
                      <span>{SITE_CONFIG.emails.exports.email}</span>
                    </a>
                  </div>

                  <div className="footer-email-item">
                    <span className="footer-email-label">General Enquiry</span>
                    <a href={SITE_CONFIG.emails.enquiry.mailtoUrl} className="footer-email-link">
                      <svg className="footer-item-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect width="20" height="16" x="2" y="4" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                      </svg>
                      <span>{SITE_CONFIG.emails.enquiry.email}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* =================================================================
            BOTTOM COPYRIGHT ROW
            ================================================================= */}
        <div className="nirmex-footer__bottom">
          <p className="nirmex-footer__copyright">
            &copy; {currentYear} Nirmex Metal Industries. All rights reserved.
          </p>

          <p className="nirmex-footer__credit">
            Design &amp; SEO by{' '}
            <a
              href="https://sunmargindia.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="nirmex-footer__credit-link"
            >
              SUNMARG INDIA
            </a>
          </p>

          <div className="nirmex-footer__bottom-right">
            <a href="#privacy" className="nirmex-footer__legal-link">Privacy Policy</a>
            <span className="nirmex-footer__legal-sep" aria-hidden="true">|</span>
            <a href="#terms" className="nirmex-footer__legal-link">Terms &amp; Conditions</a>
            <span className="nirmex-footer__legal-sep" aria-hidden="true">|</span>
            <a href="#quality" className="nirmex-footer__legal-link">Quality Policy</a>
            <span className="nirmex-footer__legal-sep" aria-hidden="true">|</span>
            <button
              type="button"
              className="nirmex-footer__back-top"
              onClick={handleScrollToTop}
              aria-label="Back to top of page"
            >
              Back to Top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
