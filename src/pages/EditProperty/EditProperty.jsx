import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import PropertyForm from '../../components/forms/PropertyForm.jsx';
import { emptyPropertyForm } from '../../models/property.js';
import Button from '../../components/ui/Button.jsx';
import FormStatus from '../../components/ui/FormStatus.jsx';
import LoadingSpinner from '../../components/ui/LoadingSpinner.jsx';
import Reveal from '../../components/ui/Reveal.jsx';
import { ROUTES } from '../../constants/routes.js';
import { getPropertyById, updateProperty } from '../../services/propertyService.js';

function EditProperty() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState(emptyPropertyForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  useEffect(() => {
    setLoading(true);
    getPropertyById(id)
      .then((property) => setFormData({ ...emptyPropertyForm(), ...property, imageUrls: '' }))
      .catch(() => setStatus({ type: 'error', message: 'Property not found.' }))
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setStatus({ type: '', message: '' });

    try {
      await updateProperty(id, formData);
      navigate(ROUTES.MANAGE_PROPERTIES, { replace: true });
    } catch {
      setStatus({ type: 'error', message: 'Unable to update property. Please try again.' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner label="Loading property..." />;

  return (
    <div className="dashboard-page">
      <Reveal className="dashboard-page__header">
        <div>
          <Button to={ROUTES.MANAGE_PROPERTIES} variant="outline" size="small">
            <FiArrowLeft aria-hidden="true" />
            Properties
          </Button>
          <h2>Edit Property</h2>
        </div>
      </Reveal>

      <Reveal as="section" className="dashboard-panel">
        <FormStatus status={status} />
        {status.type === 'error' && status.message === 'Property not found.' ? (
          <Button to={ROUTES.MANAGE_PROPERTIES} variant="primary">Back to Properties</Button>
        ) : (
          <PropertyForm
            data={formData}
            onChange={setFormData}
            onSubmit={handleSubmit}
            submitLabel="Update Property"
            loading={saving}
          />
        )}
      </Reveal>
    </div>
  );
}

export default EditProperty;
