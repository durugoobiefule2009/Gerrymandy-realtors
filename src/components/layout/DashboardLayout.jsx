import { Link, NavLink, Outlet } from 'react-router-dom';
import { FiGrid, FiHome, FiLogOut, FiSettings } from 'react-icons/fi';
import { ROUTES } from '../../constants/routes.js';
import { useAuth } from '../../context/AuthContext.jsx';
import BrandLogo from '../common/BrandLogo.jsx';
import DashboardTopNav from './DashboardTopNav.jsx';

const sidebarLinks = [
  { to: ROUTES.DASHBOARD, label: 'Overview', icon: FiGrid },
  { to: ROUTES.MANAGE_PROPERTIES, label: 'Properties', icon: FiHome },
  { to: ROUTES.COMPANY_SETTINGS, label: 'Settings', icon: FiSettings },
];

function DashboardLayout() {
  const { logout } = useAuth();

  return (
    <div className="dashboard-layout">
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
        <button className="dashboard-sidebar__logout" type="button" onClick={logout}>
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
