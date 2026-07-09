import { LiaBedSolid } from 'react-icons/lia';
import { MdOutlineBathtub } from 'react-icons/md';
import { FiMaximize2, FiTruck } from 'react-icons/fi';

const metaFields = [
  { key: 'bedrooms', label: 'Bedrooms', icon: LiaBedSolid },
  { key: 'bathrooms', label: 'Bathrooms', icon: MdOutlineBathtub },
  { key: 'garage', label: 'Garage', icon: FiTruck },
  { key: 'area', label: 'Land Area', icon: FiMaximize2, valueKey: 'area' },
];

function PropertyMeta({ property, className = 'property-card__meta' }) {
  if (!property.bedrooms) return null;

  return (
    <dl className={className}>
      {metaFields.map(({ key, label, icon: Icon, valueKey }) => (
        <div key={key}>
          <dt>{label}</dt>
          <dd>
            <Icon aria-hidden="true" />
            {property[valueKey || key]}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export default PropertyMeta;
