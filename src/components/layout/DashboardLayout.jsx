import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { FiActivity, FiBarChart2, FiGrid, FiHome, FiLogOut, FiPlusSquare, FiSettings } from 'react-icons/fi';
import { ROUTES } from '../../constants/routes.js';
import { useAuth } from '../../context/AuthContext.jsx';
import BrandLogo from '../common/BrandLogo.jsx';
import DashboardTopNav from './DashboardTopNav.jsx';
import SEO from '../seo/SEO.jsx';

const sidebarLinks = [
  { to: ROUTES.DASHBOARD, label: 'Dashboard', icon: FiGrid },
  { to: ROUTES.MANAGE_PROPERTIES, label: 'Properties', icon: FiHome },
  { to: ROUTES.CREATE_PROPERTY, label: 'Add Property', icon: FiPlusSquare },
  { to: ROUTES.MANAGE_LEADS, label: 'Leads', icon: FiActivity },
  { to: ROUTES.ANALYTICS, label: 'Analytics', icon: FiBarChart2 },
  { to: ROUTES.COMPANY_SETTINGS, label: 'Settings', icon: FiSettings },
];

function DashboardLayout() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate(ROUTES.LOGIN, { replace: true });
  };

  return (
    <div className="dashboard-layout">
      {/* Admin area is never indexed. */}
      <SEO title="Admin Dashboard" robots="noindex, nofollow" />
      <aside className="dashboard-sidebar" aria-label="Admin navigation">
        <Link className="dashboard-sidebar__brand" to={ROUTES.DASHBOARD}>
          <BrandLogo />
          <strong>Gerrymandy Admin</strong>
        </Link>
        <nav aria-label="Dashboard sections">
          <ul className="dashboard-sidebar__links">
            {sidebarLinks.map(({ to, label, icon: Icon }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  className={({ isActive }) => `dashboard-sidebar__link ${isActive ? 'is-active' : ''}`}
                >
                  <Icon aria-hidden="true" />
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <button className="dashboard-sidebar__logout" type="button" onClick={handleLogout}>
          <FiLogOut aria-hidden="true" />
          Logout
        </button>
      </aside>
      <div className="dashboard-main">
        <DashboardTopNav />
        <div className="dashboard-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default DashboardLayout;
