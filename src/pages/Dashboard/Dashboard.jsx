import { FiEye, FiHome, FiStar, FiTag } from 'react-icons/fi';
import StatCard from '../../components/dashboard/StatCard.jsx';
import PropertiesTable from '../../components/dashboard/PropertiesTable.jsx';
import LoadingSpinner from '../../components/ui/LoadingSpinner.jsx';
import Reveal from '../../components/ui/Reveal.jsx';
import { getAllPropertiesAdmin, getDashboardStats } from '../../services/propertyService.js';
import { useEffect, useState } from 'react';

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getDashboardStats(), getAllPropertiesAdmin()])
      .then(([statsData, props]) => {
        setStats(statsData);
        setProperties(props.slice(0, 5));
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner label="Loading dashboard..." />;

  const statItems = [
    { label: 'Total Properties', value: stats.total, icon: FiHome },
    { label: 'For Sale', value: stats.forSale, icon: FiTag },
    { label: 'Sold', value: stats.sold, icon: FiStar },
    { label: 'Page Views', value: stats.views, icon: FiEye },
  ];

  return (
    <div className="dashboard-page">
      <div className="dashboard-stats">
        {statItems.map((item, index) => (
          <StatCard key={item.label} {...item} delay={index * 80} />
        ))}
      </div>

      <Reveal as="section" className="dashboard-panel">
        <h2>Recent Properties</h2>
        <PropertiesTable properties={properties} onDelete={() => {}} />
      </Reveal>
    </div>
  );
}

export default Dashboard;
