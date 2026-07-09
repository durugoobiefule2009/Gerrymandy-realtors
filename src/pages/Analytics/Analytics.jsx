import { useEffect, useMemo, useState } from 'react';
import { FiBarChart2, FiEye, FiHome, FiMessageCircle, FiUsers } from 'react-icons/fi';
import StatCard from '../../components/dashboard/StatCard.jsx';
import LoadingSpinner from '../../components/ui/LoadingSpinner.jsx';
import Reveal from '../../components/ui/Reveal.jsx';
import { getAnalyticsEvents, getPropertyViewCount } from '../../services/analyticsService.js';
import { getLeadStats } from '../../services/leadService.js';
import { getDashboardStats } from '../../services/propertyService.js';

function AnalyticsBar({ label, value, max }) {
  const width = max > 0 ? Math.max((value / max) * 100, value > 0 ? 8 : 0) : 0;

  return (
    <div className="analytics-bar">
      <div className="analytics-bar__label">
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
      <div className="analytics-bar__track" aria-hidden="true">
        <span style={{ width: `${width}%` }} />
      </div>
    </div>
  );
}

function Analytics() {
  const [propertyStats, setPropertyStats] = useState(null);
  const [leadStats, setLeadStats] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [propertyViews, setPropertyViews] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getDashboardStats(), getLeadStats(), getAnalyticsEvents(), getPropertyViewCount()])
      .then(([properties, leads, events, views]) => {
        setPropertyStats(properties);
        setLeadStats(leads);
        setAnalytics(events);
        setPropertyViews(views);
      })
      .finally(() => setLoading(false));
  }, []);

  const whatsappClicks = analytics?.whatsappClicks?.length || 0;

  const propertyRows = useMemo(
    () => [
      { label: 'Available Properties', value: propertyStats?.forSale || 0 },
      { label: 'Featured Properties', value: propertyStats?.featured || 0 },
      { label: 'Sold Properties', value: propertyStats?.sold || 0 },
    ],
    [propertyStats],
  );

  const activityRows = useMemo(
    () => [
      { label: 'Leads', value: leadStats?.total || 0 },
      { label: 'Inspection Requests', value: leadStats?.inspections || 0 },
      { label: 'Property Views', value: propertyViews },
      { label: 'WhatsApp Clicks', value: whatsappClicks },
    ],
    [leadStats, propertyViews, whatsappClicks],
  );

  if (loading) return <LoadingSpinner label="Loading analytics..." />;

  const statItems = [
    { label: 'Properties', value: propertyStats.total, icon: FiHome },
    { label: 'Leads', value: leadStats.total, icon: FiUsers },
    { label: 'Property Views', value: propertyViews, icon: FiEye },
    { label: 'WhatsApp Clicks', value: whatsappClicks, icon: FiMessageCircle },
    { label: 'Inspections', value: leadStats.inspections, icon: FiBarChart2 },
  ];
  const maxProperty = Math.max(...propertyRows.map((row) => row.value), 1);
  const maxActivity = Math.max(...activityRows.map((row) => row.value), 1);

  return (
    <div className="dashboard-page">
      <Reveal className="dashboard-page__header">
        <h2>Analytics</h2>
      </Reveal>

      <div className="dashboard-stats">
        {statItems.map((item, index) => (
          <StatCard key={item.label} {...item} delay={index * 80} />
        ))}
      </div>

      <div className="analytics-grid">
        <Reveal as="section" className="dashboard-panel">
          <h2>Property Counts</h2>
          <div className="analytics-bars">
            {propertyRows.map((row) => (
              <AnalyticsBar key={row.label} {...row} max={maxProperty} />
            ))}
          </div>
        </Reveal>

        <Reveal as="section" className="dashboard-panel">
          <h2>Lead Activity</h2>
          <div className="analytics-bars">
            {activityRows.map((row) => (
              <AnalyticsBar key={row.label} {...row} max={maxActivity} />
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  );
}

export default Analytics;
