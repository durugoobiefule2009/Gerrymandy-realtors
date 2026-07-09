import { FiArrowRight, FiCalendar } from 'react-icons/fi';
import Button from '../ui/Button.jsx';
import OptimizedImage from '../common/OptimizedImage.jsx';
import Reveal from '../ui/Reveal.jsx';
import Stats from './Stats.jsx';
import { IMAGES } from '../../data/images.js';

function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero__media" aria-hidden="true">
        <OptimizedImage
          src={IMAGES.hero}
          alt=""
          className="hero__media-image"
          widths={[640, 960, 1280, 1600]}
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
        />
      </div>
      <div className="hero__overlay" aria-hidden="true" />

      <div className="container hero__content">
        <Reveal className="hero__card">
          <p className="hero__eyebrow">CAC-registered real estate company</p>
          <h1 id="hero-title">
            Discover Verified Luxury Properties <span>Across Port Harcourt &amp; Lagos</span>
          </h1>
          <p className="hero__copy">
            Explore Gerrymandy Realtors' portfolio of verified residential and investment properties. Schedule
            inspections directly with our expert team.
          </p>
          <div className="hero__actions">
            <Button href="#properties" variant="primary">
              Browse Properties
              <FiArrowRight aria-hidden="true" />
            </Button>
            <Button href="#contact" variant="glass">
              <FiCalendar aria-hidden="true" />
              Schedule Inspection
            </Button>
          </div>
          <Stats />
        </Reveal>
      </div>
    </section>
  );
}

export default Hero;
