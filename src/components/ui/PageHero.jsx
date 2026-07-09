import Reveal from './Reveal.jsx';
import OptimizedImage from '../common/OptimizedImage.jsx';

function PageHero({ eyebrow, title, description, image, children }) {
  return (
    <section className="page-hero" aria-labelledby="page-hero-title">
      {image && (
        <div className="page-hero__media" aria-hidden="true">
          <OptimizedImage
            src={image}
            alt=""
            className="page-hero__media-image"
            widths={[640, 960, 1280, 1600]}
            sizes="100vw"
            loading="eager"
            fetchPriority="high"
          />
        </div>
      )}
      <div className="page-hero__overlay" aria-hidden="true" />
      <div className="container page-hero__content">
        <Reveal className="page-hero__text">
          {eyebrow && <p className="section-title__eyebrow">{eyebrow}</p>}
          <h1 id="page-hero-title">{title}</h1>
          {description && <p>{description}</p>}
          {children}
        </Reveal>
      </div>
    </section>
  );
}

export default PageHero;
