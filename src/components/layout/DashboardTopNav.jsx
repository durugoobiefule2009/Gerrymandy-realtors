import { useAuth } from '../../context/AuthContext.jsx';
import { IMAGES } from '../../data/images.js';

function DashboardTopNav() {
  const { user } = useAuth();

  return (
    <header className="dashboard-topnav">
      <div>
        <p className="dashboard-topnav__eyebrow">Admin Dashboard</p>
        <h1>Welcome back, {user?.name || 'Admin'}</h1>
      </div>
      <div className="dashboard-topnav__avatar">
        <img src={IMAGES.adminAvatar} alt={`${user?.name || 'Admin'} profile`} />
      </div>
    </header>
  );
}

export default DashboardTopNav;
