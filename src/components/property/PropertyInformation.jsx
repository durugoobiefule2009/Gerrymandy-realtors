import ReferenceNumber from './ReferenceNumber.jsx';
import PropertyLocation from './PropertyLocation.jsx';
import PriceDisplay from './PriceDisplay.jsx';
import StatusBadge from './StatusBadge.jsx';
import PropertyMeta from './PropertyMeta.jsx';

function PropertyInformation({ property }) {
  return (
    <div className="property-info">
      <div className="property-info__header">
        <div>
          <ReferenceNumber reference={property.referenceNumber} />
          <h1 id="property-title">{property.title}</h1>
          <PropertyLocation location={property.location} />
        </div>
        <div className="property-info__pricing">
          <PriceDisplay price={property.price} />
          <StatusBadge status={property.status} sold={property.sold} />
        </div>
      </div>

      <PropertyMeta property={property} className="property-card__meta property-info__meta" />

      <div className="property-info__description">
        <h3>Description</h3>
        <p>{property.description}</p>
      </div>
    </div>
  );
}

export default PropertyInformation;
