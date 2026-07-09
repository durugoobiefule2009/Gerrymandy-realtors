import { Link } from 'react-router-dom';
import { FiCalendar, FiHome, FiStar, FiTag, FiUsers } from 'react-icons/fi';
import StatCard from '../../components/dashboard/StatCard.jsx';
import PropertiesTable from '../../components/dashboard/PropertiesTable.jsx';
import Button from '../../components/ui/Button.jsx';
import LoadingSpinner from '../../components/ui/LoadingSpinner.jsx';
import Reveal from '../../components/ui/Reveal.jsx';
import { ROUTES } from '../../constants/routes.js';
import { getAllPropertiesAdmin, getDashboardStats } from '../../services/propertyService.js';
import { getAllLeads, getLeadStats } from '../../services/leadService.js';
import { useEffect, useState } from 'react';

function formatActivityDate(value) {
  if (!value) return 'Seed data';
  return new Intl.DateTimeFormat('en-NG', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value));
}

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [leadStats, setLeadStats] = useState(null);
  const [properties, setProperties] = useState([]);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getDashboardStats(), getAllPropertiesAdmin(), getLeadStats(), getAllLeads()])
      .then(([statsData, props, leadsData, leads]) => {
        setStats(statsData);
        setLeadStats(leadsData);
        setProperties(props.slice(0, 5));
        setActivities(
          [
            ...leads.slice(0, 4).map((lead) => ({
              id: `lead-${lead.id}`,
              title: lead.inspectionRequest ? 'Inspection request received' : 'Contact form submitted',
              description: `${lead.customerName} ${lead.propertyInterestedIn ? `- ${lead.propertyInterestedIn}` : ''}`,
              date: lead.createdAt,
            })),
            ...props.slice(0, 4).map((property) => ({
              id: `property-${property.id}`,
              title: property.sold ? 'Property marked sold' : 'Property listing available',
              description: `${property.title} - ${property.location}`,
              date: property.updatedAt || property.createdAt,
            })),
          ]
            .sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0))
            .slice(0, 6),
        );
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner label="Loading dashboard..." />;

  const statItems = [
    { label: 'Total Properties', value: stats.total, icon: FiHome, to: ROUTES.MANAGE_PROPERTIES },
    { label: 'Featured', value: stats.featured, icon: FiStar, to: ROUTES.MANAGE_PROPERTIES },
    { label: 'Sold', value: stats.sold, icon: FiTag, to: ROUTES.MANAGE_PROPERTIES },
    { label: 'Leads', value: leadStats.total, icon: FiUsers, to: ROUTES.MANAGE_LEADS },
    { label: 'Pending Inspections', value: leadStats.pendingInspections, icon: FiCalendar, to: ROUTES.MANAGE_LEADS },
  ];

  const quickLinks = [
    { label: 'Manage Properties', to: ROUTES.MANAGE_PROPERTIES },
    { label: 'Add Property', to: ROUTES.CREATE_PROPERTY },
    { label: 'Manage Leads', to: ROUTES.MANAGE_LEADS },
    { label: 'Analytics', to: ROUTES.ANALYTICS },
    { label: 'Settings', to: ROUTES.COMPANY_SETTINGS },
  ];

  return (
    <div className="dashboard-page">
      <div className="dashboard-stats">
        {statItems.map((item, index) => (
          <StatCard key={item.label} {...item} delay={index * 80} />
        ))}
      </div>

      <Reveal as="nav" className="dashboard-quick-links" aria-label="Quick navigation">
        {quickLinks.map((link) => (
          <Link key={link.to} className="dashboard-quick-links__item" to={link.to}>
            {link.label}
          </Link>
        ))}
      </Reveal>

      <Reveal as="section" className="dashboard-panel">
        <div className="dashboard-panel__header">
          <h2>Recent Properties</h2>
          <Button to={ROUTES.MANAGE_PROPERTIES} variant="outline" size="small">
            View All
          </Button>
        </div>
        <PropertiesTable properties={properties} />
      </Reveal>

      <Reveal as="section" className="dashboard-panel dashboard-panel--activity">
        <div className="dashboard-panel__header">
          <h2>Recent Activity</h2>
          <Button to={ROUTES.MANAGE_LEADS} variant="outline" size="small">
            View Leads
          </Button>
        </div>
        <ul className="activity-list">
          {activities.map((activity) => (
            <li key={activity.id}>
              <span aria-hidden="true" />
              <div>
                <strong>{activity.title}</strong>
                <p>{activity.description}</p>
                <small>{formatActivityDate(activity.date)}</small>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}

export default Dashboard;
