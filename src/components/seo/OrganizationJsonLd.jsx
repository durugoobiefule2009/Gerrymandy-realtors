import {
  organizationSchema,
  realEstateAgentSchema,
  websiteSchema,
} from '../../utils/jsonLd.js';

/**
 * Site-wide structured data rendered once at the app root: Organization,
 * RealEstateAgent/LocalBusiness (with ContactPoint) and WebSite. React 19
 * hoists these <script> tags into <head>.
 */
function OrganizationJsonLd() {
  const blocks = [organizationSchema(), realEstateAgentSchema(), websiteSchema()];

  return (
    <>
      {blocks.map((block, index) => (
        <script
          // eslint-disable-next-line react/no-array-index-key
          key={index}
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(block) }}
        />
      ))}
    </>
  );
}

export default OrganizationJsonLd;
