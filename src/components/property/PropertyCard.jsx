import { Link } from 'react-router-dom';
import Badge from '../ui/Badge.jsx';
import Reveal from '../ui/Reveal.jsx';
import { ROUTES } from '../../constants/routes.js';
import PropertyMeta from './PropertyMeta.jsx';
import StatusBadge from './StatusBadge.jsx';

function PropertyCard({ property, delay }) {
  return (
    <Reveal as="article" className="property-card" delay={delay}>
      <Link to={`${ROUTES.PROPERTIES}/${property.id}`} className="property-card__link">
        <div className="property-card__media">
          <img src={property.image} alt={`${property.title} in ${property.location}`} loading="lazy" />
          <div className="property-card__badges">
            {property.featured && <Badge>Featured</Badge>}
            <StatusBadge status={property.status} sold={property.sold} />
          </div>
        </div>

        <div className="property-card__body">
          <p className="property-card__location">{property.location}</p>
          <div className="property-card__title-row">
            <h3>{property.title}</h3>
            <strong className="property-card__price">{property.price}</strong>
          </div>
          <PropertyMeta property={property} />
        </div>
      </Link>
    </Reveal>
  );
}

export default PropertyCard;
