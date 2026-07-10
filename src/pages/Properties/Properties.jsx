import { FiSearch } from 'react-icons/fi';
import PageHero from '../../components/ui/PageHero.jsx';
import PageSection from '../../components/ui/PageSection.jsx';
import PropertyCard from '../../components/property/PropertyCard.jsx';
import PropertyFilters from '../../components/property/PropertyFilters.jsx';
import Pagination from '../../components/ui/Pagination.jsx';
import LoadingSpinner from '../../components/ui/LoadingSpinner.jsx';
import EmptyState from '../../components/ui/EmptyState.jsx';
import Reveal from '../../components/ui/Reveal.jsx';
import SEO from '../../components/seo/SEO.jsx';
import { breadcrumbSchema, propertyListSchema } from '../../utils/jsonLd.js';
import { ROUTES } from '../../constants/routes.js';
import { IMAGES } from '../../data/images.js';
import usePropertySearch from '../../hooks/usePropertySearch.js';

function Properties() {
  const { filters, setFilters, page, setPage, result, loading, handleSubmit, handleReset } = usePropertySearch();

  return (
    <>
      <SEO
        title="Properties for Sale"
        description="Browse verified luxury homes, duplexes, mansions, apartments and land for sale across Port Harcourt and Lagos."
        path={ROUTES.PROPERTIES}
        keywords={['properties for sale Nigeria', 'houses Port Harcourt', 'houses Lagos', 'luxury homes for sale']}
        jsonLd={[
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Properties', path: ROUTES.PROPERTIES },
          ]),
          propertyListSchema(result.data),
        ]}
      />
      <PageHero
        eyebrow="Properties"
        title="Explore Verified Luxury Listings"
        description="Browse premium homes, duplexes, and investment properties across Port Harcourt and Lagos."
        image={IMAGES.propertiesHero}
      />

      <PageSection>
        <PropertyFilters
          filters={filters}
          onChange={setFilters}
          onSubmit={handleSubmit}
          onReset={handleReset}
        />

        {loading ? (
          <LoadingSpinner label="Loading properties..." />
        ) : result.data.length === 0 ? (
          <EmptyState
            icon={FiSearch}
            title="No properties found"
            description="Try adjusting your filters or search keywords."
            actionLabel="Reset Filters"
            onAction={handleReset}
          />
        ) : (
          <>
            <Reveal as="p" className="results-count">{result.total} properties found</Reveal>
            <div className="properties__grid">
              {result.data.map((property, index) => (
                <PropertyCard key={property.id} property={property} delay={index * 80} />
              ))}
            </div>
            <Pagination currentPage={page} totalPages={result.totalPages} onPageChange={setPage} />
          </>
        )}
      </PageSection>
    </>
  );
}

export default Properties;
