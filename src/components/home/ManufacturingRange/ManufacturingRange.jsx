import React, { useMemo, useRef, useState } from 'react';
import './ManufacturingRange.css';

// Automatically discover all product images inside src/assets/our mfg product (including subfolders)
const PRODUCT_IMAGE_MODULES = import.meta.glob(
  '../../../assets/our mfg product/**/*.{png,jpg,jpeg,webp,avif,svg}',
  { eager: true, import: 'default' }
);

const PRODUCT_NAME_OVERRIDES = {
  nptm: {
    name: 'SS 304 NPT Male Connector',
    category: 'Ferrule Fittings',
  },
  'ss 304 b.v': {
    name: 'SS 304 Ball Valve',
    category: 'Instrumentation Valves',
  },
  'ss 304 m.e': {
    name: 'SS 304 Male Elbow',
    category: 'Ferrule Fittings',
  },
  'ss 304 tee': {
    name: 'SS 304 Union Tee',
    category: 'Ferrule Fittings',
  },
  'ss 304 union 14mm': {
    name: 'SS 304 Union (14mm)',
    category: 'Ferrule Fittings',
  },
};

function formatFolderCategory(folderName) {
  if (!folderName) return 'Manufactured Component';
  return folderName
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

function formatFileTitle(fileName) {
  return fileName
    .replace(/\.[^.]+$/, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function buildProductItems() {
  const entries = Object.entries(PRODUCT_IMAGE_MODULES)
    .filter(([, src]) => Boolean(src))
    .sort(([a], [b]) => a.localeCompare(b));

  return entries.map(([filePath, src], index) => {
    const marker = '/our mfg product/';
    const markerIdx = filePath.toLowerCase().indexOf(marker);
    const relativePath =
      markerIdx >= 0 ? filePath.slice(markerIdx + marker.length) : filePath;
    const parts = relativePath.split('/').filter(Boolean);
    const fileName = parts[parts.length - 1] || `Product ${index + 1}`;
    const folderName = parts.length > 1 ? parts[parts.length - 2] : '';
    const baseKey = fileName.replace(/\.[^.]+$/, '').toLowerCase().trim();
    const override = PRODUCT_NAME_OVERRIDES[baseKey];

    return {
      id: `mfg-item-${index}-${baseKey}`,
      src,
      name: override?.name || formatFileTitle(fileName),
      category:
        override?.category ||
        (folderName ? formatFolderCategory(folderName) : 'SS 304 Precision'),
    };
  });
}

/**
 * ManufacturingRange Component
 * Horizontally auto-sliding product showcase placed immediately below HeroSlider.
 */
export const ManufacturingRange = () => {
  const items = useMemo(() => buildProductItems(), []);
  const trackRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);

  if (items.length === 0) return null;

  // Repeat items enough times for seamless infinite scrolling across wide viewports
  const repeatedItems = [...items, ...items, ...items, ...items];

  const handleManualStep = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    const step = 310;
    const currentTransform = window.getComputedStyle(track).transform;
    track.style.scrollBehavior = 'smooth';
    if (track.parentElement) {
      track.parentElement.scrollBy({
        left: direction * step,
        behavior: 'smooth',
      });
    }
    void currentTransform;
  };

  return (
    <section
      className="nirmex-mfg-range"
      aria-labelledby="nirmex-mfg-range-heading"
    >
      <div className="nirmex-mfg-range__container">
        <header className="nirmex-mfg-range__header">
          <div className="nirmex-mfg-range__eyebrow">
            <span className="nirmex-mfg-range__eyebrow-dot" aria-hidden="true" />
            <span>IN-HOUSE MANUFACTURING</span>
          </div>

          <h2 id="nirmex-mfg-range-heading" className="nirmex-mfg-range__title">
            OUR MANUFACTURING RANGE
          </h2>

          <p className="nirmex-mfg-range__subtitle">
            Explore our range of precision-engineered industrial products, manufactured with a commitment to quality, reliability and performance.
          </p>
        </header>
      </div>

      <div
        className={`nirmex-mfg-carousel ${isPaused ? 'nirmex-mfg-carousel--paused' : ''}`}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
      >
        <button
          type="button"
          className="nirmex-mfg-carousel__arrow nirmex-mfg-carousel__arrow--prev"
          onClick={() => handleManualStep(-1)}
          aria-label="Scroll previous manufactured products"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        <div className="nirmex-mfg-carousel__viewport">
          <div ref={trackRef} className="nirmex-mfg-carousel__track">
            {repeatedItems.map((item, idx) => (
              <article
                key={`${item.id}-${idx}`}
                className="nirmex-mfg-card"
                aria-hidden={idx >= items.length}
              >
                <div className="nirmex-mfg-card__media">
                  <img
                    src={item.src}
                    alt={item.name}
                    className="nirmex-mfg-card__img"
                    loading="lazy"
                    decoding="async"
                    onError={(e) => {
                      e.currentTarget.style.opacity = '0.25';
                    }}
                  />
                </div>
                <div className="nirmex-mfg-card__body">
                  <span className="nirmex-mfg-card__category">{item.category}</span>
                  <h3 className="nirmex-mfg-card__title">{item.name}</h3>
                </div>
              </article>
            ))}
          </div>
        </div>

        <button
          type="button"
          className="nirmex-mfg-carousel__arrow nirmex-mfg-carousel__arrow--next"
          onClick={() => handleManualStep(1)}
          aria-label="Scroll next manufactured products"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>
    </section>
  );
};

export default ManufacturingRange;
