import { useId, useState } from 'react';
import OptimizedImage from '../common/OptimizedImage.jsx';

const MAIN_WIDTHS = [480, 768, 1024, 1200];
const MAIN_SIZES = '(max-width: 768px) 100vw, 66vw';

function PropertyGallery({ images, title }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const galleryId = useId();
  const gallery = images?.length ? images : [];

  if (!gallery.length) return null;

  return (
    <div className="property-gallery">
      <div className="property-gallery__main" id={`${galleryId}-main`}>
        <OptimizedImage
          src={gallery[activeIndex]}
          alt={`${title} - image ${activeIndex + 1} of ${gallery.length}`}
          widths={MAIN_WIDTHS}
          sizes={MAIN_SIZES}
          loading="eager"
          fetchPriority="high"
        />
      </div>
      {gallery.length > 1 && (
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
                aria-label={`View image ${index + 1} of ${gallery.length}`}
                tabIndex={index === activeIndex ? 0 : -1}
                className={index === activeIndex ? 'is-active' : ''}
                onClick={() => setActiveIndex(index)}
              >
                <OptimizedImage src={src} alt="" width={120} loading="lazy" />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default PropertyGallery;
