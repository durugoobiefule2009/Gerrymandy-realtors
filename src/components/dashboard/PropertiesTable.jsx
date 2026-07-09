import { Link } from 'react-router-dom';
import { FiCheckCircle, FiEdit2, FiRefreshCcw, FiStar, FiTrash2 } from 'react-icons/fi';
import Badge from '../ui/Badge.jsx';
import OptimizedImage from '../common/OptimizedImage.jsx';
import { ROUTES } from '../../constants/routes.js';

function PropertiesTable({ properties, onDelete, onToggleFeatured, onToggleSold }) {
  const hasActions = Boolean(onDelete || onToggleFeatured || onToggleSold);

  return (
    <div className="properties-table-wrap">
      <table className="properties-table">
        <thead>
          <tr>
            <th>Property</th>
            <th>Location</th>
            <th>Price</th>
            <th>Status</th>
            <th>Featured</th>
            {hasActions && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {properties.map((property) => (
            <tr key={property.id}>
              <td>
                <div className="properties-table__property">
                  <OptimizedImage
                    src={property.image || property.images?.[0]}
                    alt=""
                    width={72}
                    loading="lazy"
                  />
                  <div>
                    <strong>{property.title}</strong>
                    <small>{property.referenceNumber}</small>
                  </div>
                </div>
              </td>
              <td>{property.location}</td>
              <td>{property.price}</td>
              <td>
                {property.sold ? <Badge tone="dark">Sold</Badge> : <Badge>{property.status}</Badge>}
              </td>
              <td>{property.featured ? 'Yes' : 'No'}</td>
              {hasActions && (
                <td>
                  <div className="properties-table__actions">
                    <Link
                      to={ROUTES.EDIT_PROPERTY.replace(':id', String(property.id))}
                      aria-label={`Edit ${property.title}`}
                      title="Edit property"
                    >
                      <FiEdit2 aria-hidden="true" />
                    </Link>
                    {onToggleFeatured && (
                      <button
                        type="button"
                        className={property.featured ? 'is-active' : ''}
                        aria-label={`${property.featured ? 'Remove featured' : 'Mark featured'} ${property.title}`}
                        title={property.featured ? 'Remove featured' : 'Mark featured'}
                        onClick={() => onToggleFeatured(property)}
                      >
                        <FiStar aria-hidden="true" />
                      </button>
                    )}
                    {onToggleSold && (
                      <button
                        type="button"
                        className={property.sold ? 'is-active' : ''}
                        aria-label={`${property.sold ? 'Mark available' : 'Mark sold'} ${property.title}`}
                        title={property.sold ? 'Mark available' : 'Mark sold'}
                        onClick={() => onToggleSold(property)}
                      >
                        {property.sold ? <FiRefreshCcw aria-hidden="true" /> : <FiCheckCircle aria-hidden="true" />}
                      </button>
                    )}
                    {onDelete && (
                      <button
                        type="button"
                        aria-label={`Delete ${property.title}`}
                        title="Delete property"
                        onClick={() => onDelete(property)}
                      >
                        <FiTrash2 aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PropertiesTable;
