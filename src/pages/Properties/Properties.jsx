import { FiSearch } from 'react-icons/fi';
import PageHero from '../../components/ui/PageHero.jsx';
import PageSection from '../../components/ui/PageSection.jsx';
import PropertyCard from '../../components/property/PropertyCard.jsx';
import PropertyFilters from '../../components/property/PropertyFilters.jsx';
import Pagination from '../../components/ui/Pagination.jsx';
import LoadingSpinner from '../../components/ui/LoadingSpinner.jsx';
import EmptyState from '../../components/ui/EmptyState.jsx';
import Reveal from '../../components/ui/Reveal.jsx';
import { IMAGES } from '../../data/images.js';
import usePropertySearch from '../../hooks/usePropertySearch.js';

function Properties() {
  const { filters, setFilters, page, setPage, result, loading, handleSubmit, handleReset } = usePropertySearch();

  return (
    <>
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
