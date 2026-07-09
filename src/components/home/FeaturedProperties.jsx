import { Link } from 'react-router-dom';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import { featuredProperties } from '../../data/properties.js';
import { ROUTES } from '../../constants/routes.js';
import PropertyCard from '../property/PropertyCard.jsx';
import Reveal from '../ui/Reveal.jsx';

function FeaturedProperties() {
  return (
    <section className="properties section-pad" id="properties" aria-labelledby="properties-title">
      <div className="container">
        <Reveal className="properties__header">
          <div>
            <p className="section-title__eyebrow">Featured Properties</p>
            <h2 id="properties-title">Explore Our Premium Listings</h2>
          </div>
          <Link className="properties__view-all" to={ROUTES.PROPERTIES}>
            View All Properties
            <FiArrowRight aria-hidden="true" />
          </Link>
        </Reveal>

        <div className="properties__slider">
          <button className="properties__nav properties__nav--prev" type="button" aria-label="Previous properties">
            <FiArrowLeft aria-hidden="true" />
          </button>
          <button className="properties__nav properties__nav--next" type="button" aria-label="Next properties">
            <FiArrowRight aria-hidden="true" />
          </button>
        </div>

        <div className="properties__grid" aria-live="polite">
          {featuredProperties.map((property, index) => (
            <PropertyCard key={property.id} property={property} delay={index * 100} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedProperties;
