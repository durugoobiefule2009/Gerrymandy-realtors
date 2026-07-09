import { useCallback, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { defaultFilters } from '../components/property/PropertyFilters.jsx';
import { getProperties } from '../services/propertyService.js';
import { buildApiFilters } from '../utils/propertyFilters.js';

function resolveInitialFilters(location) {
  if (!location.state?.filters) return defaultFilters;
  return { ...defaultFilters, ...location.state.filters };
}

export default function usePropertySearch() {
  const location = useLocation();
  const [filters, setFilters] = useState(() => resolveInitialFilters(location));
  const [appliedFilters, setAppliedFilters] = useState(() => resolveInitialFilters(location));
  const [page, setPage] = useState(1);
  const [result, setResult] = useState({ data: [], total: 0, totalPages: 1 });
  const [loading, setLoading] = useState(true);

  const fetchProperties = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getProperties(buildApiFilters(appliedFilters, page));
      setResult(data);
    } finally {
      setLoading(false);
    }
  }, [appliedFilters, page]);

  useEffect(() => {
    fetchProperties();
  }, [fetchProperties]);

  useEffect(() => {
    if (!location.state?.filters) return;
    const nextFilters = resolveInitialFilters(location);
    setFilters(nextFilters);
    setAppliedFilters(nextFilters);
    setPage(1);
  }, [location.state]);

  const handleSubmit = (event) => {
    event.preventDefault();
    setPage(1);
    setAppliedFilters(filters);
  };

  const handleReset = () => {
    setFilters(defaultFilters);
    setAppliedFilters(defaultFilters);
    setPage(1);
  };

  return {
    filters,
    setFilters,
    page,
    setPage,
    result,
    loading,
    handleSubmit,
    handleReset,
  };
}
