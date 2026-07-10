import Input from '../ui/Input.jsx';
import Select from '../ui/Select.jsx';
import Textarea from '../ui/Textarea.jsx';
import ImageUpload from '../common/ImageUpload.jsx';
import { propertyTypes } from '../../data/properties.js';
import { emptyPropertyForm } from '../../models/property.js';

function PropertyForm({ data, onChange, onSubmit, submitLabel = 'Save Property', loading }) {
  const formData = data ?? emptyPropertyForm();
  const handleChange = (field) => (event) => {
    const value = event.target.type === 'checkbox' ? event.target.checked : event.target.value;
    const nextData = { ...formData, [field]: value };
    if (field === 'status') {
      nextData.sold = value === 'Sold';
      nextData.availability = value === 'Sold' ? 'sold' : 'available';
    }
    if (field === 'sold') {
      nextData.status = value ? 'Sold' : formData.status === 'Sold' ? 'For Sale' : formData.status;
      nextData.availability = value ? 'sold' : 'available';
    }
    onChange(nextData);
  };

  const handleSpecificationChange = (field) => (event) => {
    onChange({
      ...formData,
      specifications: {
        ...(formData.specifications || {}),
        [field]: event.target.value,
      },
    });
  };

  const handleImagesChange = (images) => {
    onChange({
      ...formData,
      images,
      image: images[0] || '',
    });
  };

  const images = formData.images?.length ? formData.images : formData.image ? [formData.image] : [];
  const amenitiesValue = Array.isArray(formData.amenities) ? formData.amenities.join(', ') : formData.amenities || '';
  const specs = formData.specifications || {};

  return (
    <form className="property-form" onSubmit={onSubmit}>
      <div className="property-form__grid">
        <Input id="pf-reference" label="Reference Number" value={formData.referenceNumber || ''} onChange={handleChange('referenceNumber')} placeholder="GR-PH-013" />
        <Input id="pf-title" label="Title" required value={formData.title} onChange={handleChange('title')} />
        <Input id="pf-price" label="Display Price" required value={formData.price} onChange={handleChange('price')} placeholder="₦220,000,000" />
        <Input id="pf-priceValue" label="Price Value (number)" type="number" value={formData.priceValue} onChange={handleChange('priceValue')} />
        <Select id="pf-type" label="Property Type" value={formData.type} onChange={handleChange('type')} options={propertyTypes} />
        <Select id="pf-city" label="City" value={formData.city} onChange={handleChange('city')} options={['Port Harcourt', 'Lagos']} />
        <Input id="pf-location" label="Location" required value={formData.location} onChange={handleChange('location')} />
        <Input id="pf-bedrooms" label="Bedrooms" type="number" value={formData.bedrooms} onChange={handleChange('bedrooms')} />
        <Input id="pf-bathrooms" label="Bathrooms" type="number" value={formData.bathrooms} onChange={handleChange('bathrooms')} />
        <Input id="pf-garage" label="Garage" type="number" value={formData.garage} onChange={handleChange('garage')} />
        <Input id="pf-area" label="Area" value={formData.area} onChange={handleChange('area')} placeholder="350 sqm" />
        <Input id="pf-image" label="Main Image URL" value={formData.image} onChange={handleChange('image')} />
        <Select id="pf-status" label="Status" value={formData.status} onChange={handleChange('status')} options={['For Sale', 'Sold', 'Reserved']} />
      </div>
      <Textarea id="pf-description" label="Description" rows={4} value={formData.description} onChange={handleChange('description')} />
      <Textarea
        id="pf-amenities"
        label="Amenities"
        rows={3}
        value={amenitiesValue}
        onChange={handleChange('amenities')}
        placeholder="Swimming Pool, CCTV, Fitted Kitchen"
      />
      <div className="property-form__toggles">
        <label className="form-checkbox">
          <input type="checkbox" checked={formData.featured} onChange={handleChange('featured')} />
          Featured Listing
        </label>
        <label className="form-checkbox">
          <input type="checkbox" checked={formData.sold} onChange={handleChange('sold')} />
          Mark as Sold
        </label>
      </div>
      <ImageUpload value={images} onChange={handleImagesChange} />
      <Textarea
        id="pf-image-urls"
        label="Additional Image URLs"
        rows={3}
        value={formData.imageUrls || ''}
        onChange={handleChange('imageUrls')}
        placeholder="One image URL per line"
      />
      <h3 className="property-form__section-title">Specifications</h3>
      <div className="property-form__grid">
        <Input id="pf-year-built" label="Year Built" type="number" value={specs.yearBuilt || ''} onChange={handleSpecificationChange('yearBuilt')} />
        <Input id="pf-floors" label="Floors" type="number" value={specs.floors || ''} onChange={handleSpecificationChange('floors')} />
        <Input id="pf-parking" label="Parking Spaces" type="number" value={specs.parking || ''} onChange={handleSpecificationChange('parking')} />
        <Input id="pf-furnishing" label="Furnishing" value={specs.furnishing || ''} onChange={handleSpecificationChange('furnishing')} placeholder="Semi-Furnished" />
        <Input id="pf-title-document" label="Title Document" value={specs.titleDocument || ''} onChange={handleSpecificationChange('titleDocument')} placeholder="C of O" />
      </div>
      <button className="btn btn--primary" type="submit" disabled={loading}>
        {loading ? 'Saving...' : submitLabel}
      </button>
    </form>
  );
}

export default PropertyForm;
