import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiHome, FiMapPin, FiSearch } from 'react-icons/fi';
import { LiaBedSolid } from 'react-icons/lia';
import { MdOutlinePayments } from 'react-icons/md';
import Button from '../ui/Button.jsx';
import Reveal from '../ui/Reveal.jsx';
import SearchSelectField from '../ui/SearchSelectField.jsx';
import { ROUTES } from '../../constants/routes.js';
import { locations, priceRanges, propertyTypes } from '../../data/properties.js';

const bedroomOptions = [
  { value: '3', label: '3+ Bedrooms' },
  { value: '4', label: '4+ Bedrooms' },
  { value: '5', label: '5+ Bedrooms' },
  { value: '6', label: '6+ Bedrooms' },
];

function SearchBar() {
  const navigate = useNavigate();
  const [filters, setFilters] = useState({
    location: '',
    type: '',
    priceRange: '',
    bedrooms: '',
  });

  const handleChange = (field) => (event) => {
    setFilters((current) => ({ ...current, [field]: event.target.value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    navigate(ROUTES.PROPERTIES, { state: { filters } });
  };

  return (
    <section className="search-section" aria-label="Property search">
      <div className="container">
        <Reveal as="form" className="search-bar" onSubmit={handleSubmit}>
          <SearchSelectField id="location" label="Location" icon={FiMapPin}>
            <select id="location" value={filters.location} onChange={handleChange('location')}>
              <option value="">Select location</option>
              {locations.map((location) => (
                <option key={location} value={location}>
                  {location}
                </option>
              ))}
            </select>
          </SearchSelectField>

          <SearchSelectField id="property-type" label="Property Type" icon={FiHome}>
            <select id="property-type" value={filters.type} onChange={handleChange('type')}>
              <option value="">All Types</option>
              {propertyTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </SearchSelectField>

          <SearchSelectField id="price-range" label="Price Range" icon={MdOutlinePayments}>
            <select id="price-range" value={filters.priceRange} onChange={handleChange('priceRange')}>
              <option value="">Any Price</option>
              {priceRanges.map((range) => (
                <option key={range.label} value={range.label}>
                  {range.label}
                </option>
              ))}
            </select>
          </SearchSelectField>

          <SearchSelectField id="bedrooms" label="Bedrooms" icon={LiaBedSolid}>
            <select id="bedrooms" value={filters.bedrooms} onChange={handleChange('bedrooms')}>
              <option value="">Any</option>
              {bedroomOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </SearchSelectField>

          <Button type="submit" variant="primary" className="search-bar__button">
            <FiSearch aria-hidden="true" />
            Search Properties
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

export default SearchBar;
