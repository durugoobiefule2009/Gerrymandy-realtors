import { FiCheck } from 'react-icons/fi';

function Amenities({ items }) {
  if (!items?.length) return null;

  return (
    <div className="amenities">
      <h3>Amenities</h3>
      <ul className="amenities__list">
        {items.map((item) => (
          <li key={item}>
            <FiCheck aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Amenities;
