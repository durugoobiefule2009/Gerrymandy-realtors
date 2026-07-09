import { FiArrowRight } from 'react-icons/fi';
import { ROUTES } from '../../constants/routes.js';
import { companyInfo } from '../../data/company.js';
import { IMAGES } from '../../data/images.js';
import AboutHighlights from '../common/AboutHighlights.jsx';
import OptimizedImage from '../common/OptimizedImage.jsx';
import Button from '../ui/Button.jsx';
import Reveal from '../ui/Reveal.jsx';

function AboutPreview() {
  return (
    <section className="about-preview" id="about" aria-labelledby="about-title">
      <div className="about-preview__grid">
        <Reveal className="about-preview__content">
          <p className="section-title__eyebrow">About Us</p>
          <h2 id="about-title">About Gerrymandy Realtors</h2>
          <p>{companyInfo.description}</p>
          <AboutHighlights />
          <Button to={ROUTES.ABOUT} variant="outline">
            Learn More About Us
            <FiArrowRight aria-hidden="true" />
          </Button>
        </Reveal>

        <Reveal className="about-preview__image">
          <OptimizedImage
            src={IMAGES.aboutOffice}
            alt="Gerrymandy Realtors premium office reception"
            widths={[480, 720, 960]}
            sizes="(max-width: 768px) 100vw, 45vw"
            loading="lazy"
          />
          <div className="about-preview__note">
            <strong>Gerrymandy</strong>
            <span>Realtors</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default AboutPreview;
