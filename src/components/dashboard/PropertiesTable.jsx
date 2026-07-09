import { Link } from 'react-router-dom';
import { FiEdit2, FiTrash2 } from 'react-icons/fi';
import Badge from '../ui/Badge.jsx';
import { ROUTES } from '../../constants/routes.js';

function PropertiesTable({ properties, onDelete }) {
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
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {properties.map((property) => (
            <tr key={property.id}>
              <td>
                <div className="properties-table__property">
                  <img src={property.image} alt="" />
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
              <td>
                <div className="properties-table__actions">
                  <Link to={`${ROUTES.MANAGE_PROPERTIES}?edit=${property.id}`} aria-label={`Edit ${property.title}`}>
                    <FiEdit2 aria-hidden="true" />
                  </Link>
                  <button type="button" aria-label={`Delete ${property.title}`} onClick={() => onDelete(property)}>
                    <FiTrash2 aria-hidden="true" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PropertiesTable;
