import { useEffect, useState } from 'react';
import { FiHome, FiPlus } from 'react-icons/fi';
import PropertiesTable from '../../components/dashboard/PropertiesTable.jsx';
import Button from '../../components/ui/Button.jsx';
import EmptyState from '../../components/ui/EmptyState.jsx';
import FormStatus from '../../components/ui/FormStatus.jsx';
import LoadingSpinner from '../../components/ui/LoadingSpinner.jsx';
import { ConfirmModal } from '../../components/ui/Modal.jsx';
import Reveal from '../../components/ui/Reveal.jsx';
import {
  deleteProperty,
  getAllPropertiesAdmin,
  toggleFeatured,
  toggleSold,
} from '../../services/propertyService.js';
import { ROUTES } from '../../constants/routes.js';

function ManageProperties() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  const loadProperties = () => {
    setLoading(true);
    getAllPropertiesAdmin()
      .then(setProperties)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadProperties();
  }, []);

  const handleToggleFeatured = async (property) => {
    setStatus({ type: '', message: '' });
    try {
      await toggleFeatured(property.id);
      loadProperties();
    } catch {
      setStatus({ type: 'error', message: 'Unable to update featured status.' });
    }
  };

  const handleToggleSold = async (property) => {
    setStatus({ type: '', message: '' });
    try {
      await toggleSold(property.id);
      loadProperties();
    } catch {
      setStatus({ type: 'error', message: 'Unable to update sold status.' });
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteProperty(deleteTarget.id);
      setDeleteTarget(null);
      loadProperties();
      setStatus({ type: 'success', message: 'Property deleted successfully.' });
    } finally {
      setDeleting(false);
    }
  };

  if (loading) return <LoadingSpinner label="Loading properties..." />;

  return (
    <div className="dashboard-page">
      <Reveal className="dashboard-page__header">
        <h2>Property Management</h2>
        <Button to={ROUTES.CREATE_PROPERTY} variant="primary">
          <FiPlus aria-hidden="true" />
          Add Property
        </Button>
      </Reveal>

      <FormStatus status={status} />

      <Reveal as="section" className="dashboard-panel">
        {properties.length > 0 ? (
          <PropertiesTable
            properties={properties}
            onDelete={setDeleteTarget}
            onToggleFeatured={handleToggleFeatured}
            onToggleSold={handleToggleSold}
          />
        ) : (
          <EmptyState
            icon={FiHome}
            title="No properties yet"
            description="Create the first property listing for the public website."
            actionLabel="Add Property"
            actionTo={ROUTES.CREATE_PROPERTY}
          />
        )}
      </Reveal>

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
