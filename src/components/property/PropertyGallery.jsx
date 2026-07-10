import { useCallback, useEffect, useId, useState } from 'react';
import { FiChevronLeft, FiChevronRight, FiMaximize, FiX } from 'react-icons/fi';
import OptimizedImage from '../common/OptimizedImage.jsx';
import useSwipe from '../../hooks/useSwipe.js';

const MAIN_WIDTHS = [480, 768, 1024, 1200];
const MAIN_SIZES = '(max-width: 768px) 100vw, 66vw';
const FULL_WIDTHS = [768, 1024, 1440, 1920];

function PropertyGallery({ images, title, imageWidth = 1200, imageHeight = 800 }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const galleryId = useId();
  const gallery = images?.length ? images : [];
  const count = gallery.length;

  const goTo = useCallback((index) => setActiveIndex((index + count) % count), [count]);
  const next = useCallback(() => goTo(activeIndex + 1), [goTo, activeIndex]);
  const prev = useCallback(() => goTo(activeIndex - 1), [goTo, activeIndex]);

  const swipeHandlers = useSwipe({ onSwipeLeft: next, onSwipeRight: prev });

  // Keyboard navigation: arrows move, Escape closes the lightbox.
  useEffect(() => {
    if (count < 2 && !fullscreen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'ArrowRight') next();
      else if (event.key === 'ArrowLeft') prev();
      else if (event.key === 'Escape' && fullscreen) setFullscreen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [count, fullscreen, next, prev]);

  // Lock body scroll while the lightbox is open.
  useEffect(() => {
    if (!fullscreen) return undefined;
    document.body.classList.add('menu-open');
    return () => document.body.classList.remove('menu-open');
  }, [fullscreen]);

  if (!count) return null;

  const activeAlt = `${title} - image ${activeIndex + 1} of ${count}`;

  return (
    <div className="property-gallery">
      <div className="property-gallery__stage">
        <div className="property-gallery__main" id={`${galleryId}-main`} {...swipeHandlers}>
          <OptimizedImage
            src={gallery[activeIndex]}
            alt={activeAlt}
            widths={MAIN_WIDTHS}
            sizes={MAIN_SIZES}
            width={imageWidth}
            height={imageHeight}
            loading="eager"
            fetchPriority="high"
          />

          {count > 1 && (
            <>
              <button
                type="button"
                className="property-gallery__nav property-gallery__nav--prev"
                onClick={prev}
                aria-label="Previous image"
              >
                <FiChevronLeft aria-hidden="true" />
              </button>
              <button
                type="button"
                className="property-gallery__nav property-gallery__nav--next"
                onClick={next}
                aria-label="Next image"
              >
                <FiChevronRight aria-hidden="true" />
              </button>
            </>
          )}

          <button
            type="button"
            className="property-gallery__expand"
            onClick={() => setFullscreen(true)}
            aria-label="View image fullscreen"
          >
            <FiMaximize aria-hidden="true" />
          </button>

          {count > 1 && (
            <span className="property-gallery__counter" aria-hidden="true">
              {activeIndex + 1} / {count}
            </span>
          )}
        </div>
      </div>

      {count > 1 && (
        <div className="property-gallery__thumbs" role="tablist" aria-label={`${title} images`}>
          {gallery.map((src, index) => {
            const tabId = `${galleryId}-tab-${index}`;
            return (
              <button
                key={`${src}-${index}`}
                id={tabId}
                type="button"
                role="tab"
                aria-selected={index === activeIndex}
                aria-controls={`${galleryId}-main`}
                aria-label={`View image ${index + 1} of ${count}`}
                tabIndex={index === activeIndex ? 0 : -1}
                className={index === activeIndex ? 'is-active' : ''}
                onClick={() => setActiveIndex(index)}
              >
                <OptimizedImage src={src} alt="" width={120} height={80} loading="lazy" />
              </button>
            );
          })}
        </div>
      )}

      {fullscreen && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} image viewer`}
        >
          <button
            type="button"
            className="gallery-lightbox__close"
            onClick={() => setFullscreen(false)}
            aria-label="Close fullscreen viewer"
          >
            <FiX aria-hidden="true" />
          </button>

          <div className="gallery-lightbox__stage" {...swipeHandlers}>
            {count > 1 && (
              <button
                type="button"
                className="property-gallery__nav property-gallery__nav--prev"
                onClick={prev}
                aria-label="Previous image"
              >
                <FiChevronLeft aria-hidden="true" />
              </button>
            )}
            <OptimizedImage
              src={gallery[activeIndex]}
              alt={activeAlt}
              widths={FULL_WIDTHS}
              sizes="100vw"
              width={imageWidth}
              height={imageHeight}
              loading="eager"
              className="gallery-lightbox__image"
            />
            {count > 1 && (
              <button
                type="button"
                className="property-gallery__nav property-gallery__nav--next"
                onClick={next}
                aria-label="Next image"
              >
                <FiChevronRight aria-hidden="true" />
              </button>
            )}
          </div>

          {count > 1 && (
            <span className="gallery-lightbox__counter">
              {activeIndex + 1} / {count}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export default PropertyGallery;
