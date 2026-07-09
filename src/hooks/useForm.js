import { useCallback, useState } from 'react';

export default function useForm(initialState) {
  const [form, setForm] = useState(initialState);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = useCallback(
    (field) => (event) => {
      const { type, checked, value } = event.target;
      setForm((prev) => ({
        ...prev,
        [field]: type === 'checkbox' ? checked : value,
      }));
    },
    [],
  );

  const reset = useCallback(() => {
    setForm(initialState);
    setStatus({ type: '', message: '' });
  }, [initialState]);

  return {
    form,
    setForm,
    status,
    setStatus,
    loading,
    setLoading,
    handleChange,
    reset,
  };
}
