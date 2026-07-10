import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import PropertyGallery from '../../components/property/PropertyGallery.jsx';
import PropertyInformation from '../../components/property/PropertyInformation.jsx';
import PropertyActions from '../../components/property/PropertyActions.jsx';
import Amenities from '../../components/property/Amenities.jsx';
import Specifications from '../../components/property/Specifications.jsx';
import PropertyMap from '../../components/maps/PropertyMap.jsx';
import SimilarProperties from '../../components/property/SimilarProperties.jsx';
import InspectionRequestForm from '../../components/forms/InspectionRequestForm.jsx';
import Modal from '../../components/ui/Modal.jsx';
import LoadingSpinner from '../../components/ui/LoadingSpinner.jsx';
import Button from '../../components/ui/Button.jsx';
import Reveal from '../../components/ui/Reveal.jsx';
import SEO from '../../components/seo/SEO.jsx';
import { absoluteAssetUrl } from '../../utils/images.js';
import { breadcrumbSchema, propertySchema } from '../../utils/jsonLd.js';
import { ROUTES } from '../../constants/routes.js';
import { recordPropertyView } from '../../services/analyticsService.js';
import { getPropertyById } from '../../services/propertyService.js';

function PropertyDetails() {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [inspectOpen, setInspectOpen] = useState(false);

  useEffect(() => {
    setLoading(true);
    getPropertyById(id)
      .then((data) => {
        setProperty(data);
        recordPropertyView(data.id);
      })
      .catch(() => setError('Property not found'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <>
        <SEO title="Loading Property" robots="noindex, nofollow" />
        <div className="page-loading">
          <LoadingSpinner label="Loading property..." />
        </div>
      </>
    );
  }

  if (error || !property) {
    return (
      <>
        <SEO
          title="Property Not Found"
          description="The property you are looking for may have been sold or removed."
          path={`/properties/${id}`}
          robots="noindex, follow"
        />
        <section className="section-pad page-section">
          <div className="container not-found-inline">
            <h1>Property Not Found</h1>
            <p>The property you are looking for may have been sold or removed.</p>
            <Button to={ROUTES.PROPERTIES} variant="primary">Back to Properties</Button>
          </div>
        </section>
      </>
    );
  }

  const metaDescription =
    property.description ||
    `${property.title} for sale in ${property.location}. ${property.bedrooms} bed, ${property.bathrooms} bath.`;

  return (
    <>
      <SEO
        title={`${property.title} — ${property.location}`}
        description={metaDescription.slice(0, 160)}
        path={`/properties/${property.id}`}
        image={property.image ? absoluteAssetUrl(property.image) : undefined}
        type="article"
        keywords={[property.type, property.city, property.title, 'property for sale']}
        jsonLd={[
          propertySchema(property),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Properties', path: ROUTES.PROPERTIES },
            { name: property.title, path: `/properties/${property.id}` },
          ]),
        ]}
      />
      <section className="property-details section-pad" aria-labelledby="property-title">
        <div className="container">
          <Reveal>
            <Link className="back-link" to={ROUTES.PROPERTIES}>
              <FiArrowLeft aria-hidden="true" />
              Back to Properties
            </Link>
          </Reveal>

          <div className="property-details__grid">
            <Reveal className="property-details__gallery">
              <PropertyGallery
                images={property.images}
                title={property.title}
                imageWidth={property.imageWidth || 1200}
                imageHeight={property.imageHeight || 800}
              />
            </Reveal>
            <Reveal className="property-details__sidebar">
              <PropertyInformation property={property} />
              <PropertyActions property={property} onInspect={() => setInspectOpen(true)} />
            </Reveal>
          </div>

          <div className="property-details__extras">
            <Reveal><Amenities items={property.amenities} /></Reveal>
            <Reveal><Specifications specs={property.specifications} /></Reveal>
            <Reveal>
              <PropertyMap coordinates={property.coordinates} location={property.location} />
            </Reveal>
          </div>
        </div>
      </section>

      <Modal isOpen={inspectOpen} onClose={() => setInspectOpen(false)} title="Request Inspection">
        <InspectionRequestForm propertyTitle={property.title} />
      </Modal>

      <SimilarProperties propertyId={property.id} />
    </>
  );
}

export default PropertyDetails;
