import { FiMapPin, FiNavigation } from 'react-icons/fi';
import Button from '../ui/Button.jsx';
import MapsEmbed from '../common/MapsEmbed.jsx';
import { DEFAULT_COORDINATES } from '../../data/images.js';

function PropertyMap({ coordinates, location }) {
  const { lat, lng } = coordinates || DEFAULT_COORDINATES;
  const mapsUrl = `https://www.google.com/maps?q=${lat},${lng}`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;

  return (
    <div className="property-map">
      <h3>Location</h3>
      <p className="property-map__address">{location}</p>
      <MapsEmbed title={`Map of ${location}`} lat={lat} lng={lng} />
      <div className="property-map__actions">
        <Button href={mapsUrl} variant="outline" target="_blank" rel="noreferrer">
          <FiMapPin aria-hidden="true" />
          Open Google Maps
        </Button>
        <Button href={directionsUrl} variant="primary" target="_blank" rel="noreferrer">
          <FiNavigation aria-hidden="true" />
          Get Directions
        </Button>
      </div>
    </div>
  );
}

export default PropertyMap;
