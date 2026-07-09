import { FiMapPin } from 'react-icons/fi';

function PropertyLocation({ location, className = '' }) {
  return (
    <p className={`property-location ${className}`.trim()}>
      <FiMapPin aria-hidden="true" />
      {location}
    </p>
  );
}

export default PropertyLocation;
