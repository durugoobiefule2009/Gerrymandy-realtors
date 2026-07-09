import Badge from '../ui/Badge.jsx';

function StatusBadge({ status, sold }) {
  if (sold) return <Badge tone="dark">Sold</Badge>;
  return <Badge tone={status === 'For Sale' ? 'gold' : 'dark'}>{status}</Badge>;
}

export default StatusBadge;
