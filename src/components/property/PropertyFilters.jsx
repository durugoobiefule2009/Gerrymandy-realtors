import { FiHome, FiMapPin, FiMaximize2, FiSearch, FiSliders } from 'react-icons/fi';
import { LiaBedSolid } from 'react-icons/lia';
import { MdOutlineBathtub, MdOutlinePayments } from 'react-icons/md';
import Button from '../ui/Button.jsx';
import Reveal from '../ui/Reveal.jsx';
import SearchSelectField from '../ui/SearchSelectField.jsx';
import { landSizeRanges, locations, priceRanges, propertyTypes } from '../../data/properties.js';

export const defaultFilters = {
  keyword: '',
  location: '',
  type: '',
  bedrooms: '',
  bathrooms: '',
  landSize: '',
  availability: '',
  priceRange: '',
  sort: 'newest',
};

export const sortOptions = [
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Lowest Price' },
  { value: 'price-desc', label: 'Highest Price' },
  { value: 'featured', label: 'Featured' },
];

function PropertyFilters({ filters, onChange, onSubmit, onReset }) {
  const handleChange = (field) => (event) => {
    onChange({ ...filters, [field]: event.target.value });
  };

  return (
    <Reveal as="form" className="search-bar property-filters" onSubmit={onSubmit}>
      <SearchSelectField id="filter-keyword" label="Keyword" icon={FiSearch}>
        <input
          id="filter-keyword"
          type="search"
          placeholder="Search by title, location, ref..."
          value={filters.keyword}
          onChange={handleChange('keyword')}
        />
      </SearchSelectField>

      <SearchSelectField id="filter-location" label="Location" icon={FiMapPin}>
        <select id="filter-location" value={filters.location} onChange={handleChange('location')}>
          <option value="">All Locations</option>
          {locations.map((loc) => (
            <option key={loc} value={loc}>{loc}</option>
          ))}
        </select>
      </SearchSelectField>

      <SearchSelectField id="filter-type" label="Property Type" icon={FiHome}>
        <select id="filter-type" value={filters.type} onChange={handleChange('type')}>
          <option value="">All Types</option>
          {propertyTypes.map((type) => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
      </SearchSelectField>

      <SearchSelectField id="filter-price" label="Price Range" icon={MdOutlinePayments}>
        <select id="filter-price" value={filters.priceRange} onChange={handleChange('priceRange')}>
          <option value="">Any Price</option>
          {priceRanges.map((range) => (
            <option key={range.label} value={range.label}>{range.label}</option>
          ))}
        </select>
      </SearchSelectField>

      <SearchSelectField id="filter-bedrooms" label="Bedrooms" icon={LiaBedSolid}>
        <select id="filter-bedrooms" value={filters.bedrooms} onChange={handleChange('bedrooms')}>
          <option value="">Any</option>
          <option value="2">2+</option>
          <option value="3">3+</option>
          <option value="4">4+</option>
          <option value="5">5+</option>
        </select>
      </SearchSelectField>

      <SearchSelectField id="filter-bathrooms" label="Bathrooms" icon={MdOutlineBathtub}>
        <select id="filter-bathrooms" value={filters.bathrooms} onChange={handleChange('bathrooms')}>
          <option value="">Any</option>
          <option value="2">2+</option>
          <option value="3">3+</option>
          <option value="4">4+</option>
          <option value="5">5+</option>
        </select>
      </SearchSelectField>

      <SearchSelectField id="filter-landsize" label="Land Size" icon={FiMaximize2}>
        <select id="filter-landsize" value={filters.landSize} onChange={handleChange('landSize')}>
          <option value="">Any Size</option>
          {landSizeRanges.map((range) => (
            <option key={range.label} value={range.label}>
              {range.label}
            </option>
          ))}
        </select>
      </SearchSelectField>

      <SearchSelectField id="filter-availability" label="Availability" icon={FiSearch}>
        <select id="filter-availability" value={filters.availability} onChange={handleChange('availability')}>
          <option value="">All</option>
          <option value="available">Available</option>
          <option value="sold">Sold</option>
        </select>
      </SearchSelectField>

      <SearchSelectField id="filter-sort" label="Sort By" icon={FiSliders}>
        <select id="filter-sort" value={filters.sort} onChange={handleChange('sort')}>
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </SearchSelectField>

      <div className="property-filters__actions">
        <Button type="submit" variant="primary" className="search-bar__button">
          <FiSearch aria-hidden="true" />
          Search
        </Button>
        <Button type="button" variant="outline" onClick={onReset}>
          Reset
        </Button>
      </div>
    </Reveal>
  );
}

export default PropertyFilters;
