import { useEffect, useState } from 'react';
import PropertyCard from './PropertyCard.jsx';
import LoadingSpinner from '../ui/LoadingSpinner.jsx';
import Reveal from '../ui/Reveal.jsx';
import { getSimilarProperties } from '../../services/propertyService.js';

function SimilarProperties({ propertyId }) {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getSimilarProperties(propertyId)
      .then(setProperties)
      .finally(() => setLoading(false));
  }, [propertyId]);

  if (loading) {
    return <LoadingSpinner label="Loading similar properties..." />;
  }

  if (!properties.length) return null;

  return (
    <Reveal as="section" className="similar-properties section-pad">
      <div className="container">
        <h2 id="similar-properties-title">Similar Properties</h2>
        <div className="properties__grid" aria-labelledby="similar-properties-title">
          {properties.map((property, index) => (
            <PropertyCard key={property.id} property={property} delay={index * 80} />
          ))}
        </div>
      </div>
    </Reveal>
  );
}

export default SimilarProperties;
