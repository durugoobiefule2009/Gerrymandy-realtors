import { useCallback, useEffect, useState } from 'react';
import { defaultFilters } from '../components/property/PropertyFilters.jsx';
import { getProperties } from '../services/propertyService.js';
import { buildApiFilters } from '../utils/propertyFilters.js';

export default function usePropertySearch() {
  const [filters, setFilters] = useState(defaultFilters);
  const [appliedFilters, setAppliedFilters] = useState(defaultFilters);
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
