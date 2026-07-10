import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import PropertyForm from '../../components/forms/PropertyForm.jsx';
import { emptyPropertyForm } from '../../models/property.js';
import Button from '../../components/ui/Button.jsx';
import FormStatus from '../../components/ui/FormStatus.jsx';
import Reveal from '../../components/ui/Reveal.jsx';
import { ROUTES } from '../../constants/routes.js';
import { createProperty } from '../../services/propertyService.js';

function CreateProperty() {
  const [formData, setFormData] = useState(emptyPropertyForm);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setStatus({ type: '', message: '' });

    try {
      await createProperty(formData);
      navigate(ROUTES.MANAGE_PROPERTIES, { replace: true });
    } catch {
      setStatus({ type: 'error', message: 'Unable to create property. Please review the details and try again.' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="dashboard-page">
      <Reveal className="dashboard-page__header">
        <div>
          <Button to={ROUTES.MANAGE_PROPERTIES} variant="outline" size="small">
            <FiArrowLeft aria-hidden="true" />
            Properties
          </Button>
          <h2>Add Property</h2>
        </div>
      </Reveal>

      <Reveal as="section" className="dashboard-panel">
        <FormStatus status={status} />
        <PropertyForm
          data={formData}
          onChange={setFormData}
          onSubmit={handleSubmit}
          submitLabel="Create Property"
          loading={saving}
        />
      </Reveal>
    </div>
  );
}

export default CreateProperty;
