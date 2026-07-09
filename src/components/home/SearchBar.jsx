import { FiHome, FiMapPin, FiSearch } from 'react-icons/fi';
import { LiaBedSolid } from 'react-icons/lia';
import { MdOutlinePayments } from 'react-icons/md';
import Button from '../ui/Button.jsx';
import Reveal from '../ui/Reveal.jsx';
import SearchSelectField from '../ui/SearchSelectField.jsx';

const searchFields = [
  {
    id: 'location',
    label: 'Location',
    icon: FiMapPin,
    options: ['Port Harcourt', 'Lagos', 'Old GRA', 'Ikoyi', 'Banana Island'],
    placeholder: 'Select location',
  },
  {
    id: 'property-type',
    label: 'Property Type',
    icon: FiHome,
    options: ['Luxury Villa', 'Penthouse', 'Detached Duplex', 'Waterfront Estate'],
    placeholder: 'All Types',
  },
  {
    id: 'price-range',
    label: 'Price Range',
    icon: MdOutlinePayments,
    options: ['₦250M - ₦500M', '₦500M - ₦1B', '₦1B - ₦2B', '₦2B+'],
    placeholder: 'Any Price',
  },
  {
    id: 'bedrooms',
    label: 'Bedrooms',
    icon: LiaBedSolid,
    options: ['3+ Bedrooms', '4+ Bedrooms', '5+ Bedrooms', '6+ Bedrooms'],
    placeholder: 'Any',
  },
];

function SearchBar() {
  return (
    <section className="search-section" aria-label="Property search">
      <div className="container">
        <Reveal as="form" className="search-bar" onSubmit={(event) => event.preventDefault()}>
          {searchFields.map(({ id, label, icon: Icon, options, placeholder }) => (
            <SearchSelectField id={id} key={id} label={label} icon={Icon}>
              <select id={id} defaultValue="">
                <option value="" disabled>
                  {placeholder}
                </option>
                {options.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </SearchSelectField>
          ))}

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
