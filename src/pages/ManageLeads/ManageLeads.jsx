import { useEffect, useState } from 'react';
import { FiCheckCircle, FiSearch, FiTrash2, FiUsers } from 'react-icons/fi';
import Badge from '../../components/ui/Badge.jsx';
import Button from '../../components/ui/Button.jsx';
import EmptyState from '../../components/ui/EmptyState.jsx';
import FormStatus from '../../components/ui/FormStatus.jsx';
import Input from '../../components/ui/Input.jsx';
import LoadingSpinner from '../../components/ui/LoadingSpinner.jsx';
import { ConfirmModal } from '../../components/ui/Modal.jsx';
import Reveal from '../../components/ui/Reveal.jsx';
import Select from '../../components/ui/Select.jsx';
import { deleteLead, getLeads, markLeadAsContacted } from '../../services/leadService.js';

const typeOptions = [
  { value: 'contact', label: 'Contact Forms' },
  { value: 'inspection', label: 'Inspections' },
];

const statusOptions = [
  { value: 'pending', label: 'Pending' },
  { value: 'contacted', label: 'Contacted' },
];

function formatDate(value) {
  if (!value) return 'Not set';
  return new Intl.DateTimeFormat('en-NG', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value));
}

function ManageLeads() {
  const [leads, setLeads] = useState([]);
  const [filters, setFilters] = useState({ search: '', type: '', status: '' });
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadLeads = () => {
    setLoading(true);
    getLeads(filters)
      .then(setLeads)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadLeads();
  }, [filters]);

  const handleFilterChange = (field) => (event) => {
    setFilters((current) => ({ ...current, [field]: event.target.value }));
  };

  const handleReset = () => {
    setFilters({ search: '', type: '', status: '' });
  };

  const handleMarkContacted = async (lead) => {
    setStatus({ type: '', message: '' });
    try {
      await markLeadAsContacted(lead.id);
      loadLeads();
      setStatus({ type: 'success', message: 'Lead marked as contacted.' });
    } catch {
      setStatus({ type: 'error', message: 'Unable to update lead.' });
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    setStatus({ type: '', message: '' });
    try {
      await deleteLead(deleteTarget.id);
      setDeleteTarget(null);
      loadLeads();
      setStatus({ type: 'success', message: 'Lead deleted successfully.' });
    } catch {
      setStatus({ type: 'error', message: 'Unable to delete lead.' });
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="dashboard-page">
      <Reveal className="dashboard-page__header">
        <h2>Lead Management</h2>
      </Reveal>

      <Reveal as="section" className="dashboard-panel dashboard-panel--spaced">
        <div className="dashboard-filters">
          <Input
            id="lead-search"
            label="Search Leads"
            type="search"
            value={filters.search}
            onChange={handleFilterChange('search')}
            placeholder="Name, phone, email, property"
          />
          <Select
            id="lead-type"
            label="Type"
            value={filters.type}
            onChange={handleFilterChange('type')}
            options={typeOptions}
            placeholder="All Types"
          />
          <Select
            id="lead-status"
            label="Status"
            value={filters.status}
            onChange={handleFilterChange('status')}
            options={statusOptions}
            placeholder="All Statuses"
          />
          <Button type="button" variant="outline" onClick={handleReset}>
            <FiSearch aria-hidden="true" />
            Reset
          </Button>
        </div>
      </Reveal>

      <FormStatus status={status} />

      <Reveal as="section" className="dashboard-panel">
        {loading ? (
          <LoadingSpinner label="Loading leads..." />
        ) : leads.length === 0 ? (
          <EmptyState
            icon={FiUsers}
            title="No leads found"
            description="Contact form and inspection requests will appear here."
            actionLabel="Reset Filters"
            onAction={handleReset}
          />
        ) : (
          <div className="properties-table-wrap">
            <table className="properties-table leads-table">
              <thead>
                <tr>
                  <th>Lead</th>
                  <th>Interest</th>
                  <th>Type</th>
                  <th>Received</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {leads.map((lead) => (
                  <tr key={lead.id}>
                    <td>
                      <div className="lead-cell">
                        <strong>{lead.customerName}</strong>
                        <small>{lead.phone || lead.email || 'No contact detail'}</small>
                      </div>
                    </td>
                    <td>
                      <div className="lead-cell">
                        <span>{lead.propertyInterestedIn || lead.subject || 'General inquiry'}</span>
                        {lead.preferredDate && <small>Preferred: {lead.preferredDate}</small>}
                      </div>
                    </td>
                    <td>{lead.inspectionRequest ? <Badge>Inspection</Badge> : <Badge tone="dark">Contact</Badge>}</td>
                    <td>{formatDate(lead.createdAt)}</td>
                    <td>
                      {lead.status === 'contacted' ? <Badge tone="dark">Contacted</Badge> : <Badge>Pending</Badge>}
                    </td>
                    <td>
                      <div className="properties-table__actions">
                        {lead.status !== 'contacted' && (
                          <button
                            type="button"
                            aria-label={`Mark ${lead.customerName} as contacted`}
                            title="Mark contacted"
                            onClick={() => handleMarkContacted(lead)}
                          >
                            <FiCheckCircle aria-hidden="true" />
                          </button>
                        )}
                        <button
                          type="button"
                          aria-label={`Delete lead from ${lead.customerName}`}
                          title="Delete lead"
                          onClick={() => setDeleteTarget(lead)}
                        >
                          <FiTrash2 aria-hidden="true" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Reveal>

      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        loading={deleting}
        title="Delete Lead"
        message={`Delete lead from "${deleteTarget?.customerName}"?`}
        confirmLabel="Delete"
      />
    </div>
  );
}

export default ManageLeads;
