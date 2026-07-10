import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiGrid, FiLock, FiMenu, FiX } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa6';
import { NAV_LINKS, ROUTES } from '../../constants/routes.js';
import { useAuth } from '../../context/AuthContext.jsx';
import BrandLogo from '../common/BrandLogo.jsx';
import Button from '../ui/Button.jsx';

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { isAuthenticated } = useAuth();
  const isHome = location.pathname === ROUTES.HOME;
  const AdminIcon = isAuthenticated ? FiGrid : FiLock;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', isOpen);
    return () => document.body.classList.remove('menu-open');
  }, [isOpen]);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className={`navbar ${isScrolled || !isHome ? 'navbar--scrolled' : ''}`}>
      <nav className="navbar__inner" aria-label="Primary navigation">
        <Link className="navbar__brand" to={ROUTES.HOME} aria-label="Gerrymandy Realtors home" onClick={closeMenu}>
          <BrandLogo />
          <span>
            <strong>Gerrymandy</strong>
            <small>Realtors</small>
          </span>
        </Link>

        <button
          className="navbar__toggle"
          type="button"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-controls="primary-menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((current) => !current)}
        >
          {isOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
        </button>

        <div id="primary-menu" className={`navbar__menu ${isOpen ? 'navbar__menu--open' : ''}`}>
          <ul className="navbar__links">
            {NAV_LINKS.map((link) => {
              const isActive = location.pathname === link.to;
              return (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className={isActive ? 'is-active' : ''}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={closeMenu}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="navbar__actions">
            {!isAuthenticated && (
              <Button to={ROUTES.REGISTER} variant="outline" size="small" onClick={closeMenu}>
                Register
              </Button>
            )}
            <Button
              to={isAuthenticated ? ROUTES.DASHBOARD : ROUTES.LOGIN}
              variant="outline"
              size="small"
              onClick={closeMenu}
            >
              <AdminIcon aria-hidden="true" />
              {isAuthenticated ? 'Dashboard' : 'Login'}
            </Button>
            <Button to={ROUTES.CONTACT} variant="primary" size="small" onClick={closeMenu}>
              <FaWhatsapp aria-hidden="true" />
              Schedule Inspection
            </Button>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
