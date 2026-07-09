import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FiPlus } from 'react-icons/fi';
import PropertiesTable from '../../components/dashboard/PropertiesTable.jsx';
import PropertyForm, { emptyProperty } from '../../components/forms/PropertyForm.jsx';
import Button from '../../components/ui/Button.jsx';
import LoadingSpinner from '../../components/ui/LoadingSpinner.jsx';
import Modal, { ConfirmModal } from '../../components/ui/Modal.jsx';
import Reveal from '../../components/ui/Reveal.jsx';
import {
  createProperty,
  deleteProperty,
  getAllPropertiesAdmin,
  updateProperty,
} from '../../services/propertyService.js';

function ManageProperties() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [formData, setFormData] = useState(emptyProperty);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();

  const loadProperties = () => {
    setLoading(true);
    getAllPropertiesAdmin()
      .then(setProperties)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadProperties();
  }, []);

  useEffect(() => {
    const editId = searchParams.get('edit');
    if (editId && properties.length) {
      const property = properties.find((p) => p.id === Number(editId));
      if (property) {
        setFormData(property);
        setEditingId(property.id);
        setFormOpen(true);
      }
    }
  }, [searchParams, properties]);

  const openCreate = () => {
    setFormData(emptyProperty);
    setEditingId(null);
    setFormOpen(true);
    setSearchParams({});
  };

  const closeForm = () => {
    setFormOpen(false);
    setFormData(emptyProperty);
    setEditingId(null);
    setSearchParams({});
  };

  const handleSave = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...formData,
        priceValue: Number(formData.priceValue) || 0,
        bedrooms: Number(formData.bedrooms),
        bathrooms: Number(formData.bathrooms),
        garage: Number(formData.garage),
        sold: formData.sold,
        availability: formData.sold ? 'sold' : 'available',
        images: formData.image ? [formData.image] : [],
      };
      if (editingId) {
        await updateProperty(editingId, payload);
      } else {
        await createProperty(payload);
      }
      closeForm();
      loadProperties();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteProperty(deleteTarget.id);
      setDeleteTarget(null);
      loadProperties();
    } finally {
      setDeleting(false);
    }
  };

  if (loading) return <LoadingSpinner label="Loading properties..." />;

  return (
    <div className="dashboard-page">
      <Reveal className="dashboard-page__header">
        <h2>Property Management</h2>
        <Button variant="primary" onClick={openCreate}>
          <FiPlus aria-hidden="true" />
          Add Property
        </Button>
      </Reveal>

      <Reveal as="section" className="dashboard-panel">
        <PropertiesTable properties={properties} onDelete={setDeleteTarget} />
      </Reveal>

      <Modal isOpen={formOpen} onClose={closeForm} title={editingId ? 'Edit Property' : 'Add Property'}>
        <PropertyForm
          data={formData}
          onChange={setFormData}
          onSubmit={handleSave}
          loading={saving}
          submitLabel={editingId ? 'Update Property' : 'Create Property'}
        />
      </Modal>

      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        loading={deleting}
        title="Delete Property"
        message={`Are you sure you want to delete "${deleteTarget?.title}"? This action cannot be undone.`}
        confirmLabel="Delete"
      />
    </div>
  );
}

export default ManageProperties;
