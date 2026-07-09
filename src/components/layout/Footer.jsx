import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter } from 'react-icons/fa6';
import { FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import { ROUTES } from '../../constants/routes.js';
import BrandLogo from '../common/BrandLogo.jsx';
import { companyInfo } from '../../data/company.js';

const quickLinks = [
  { label: 'Home', to: ROUTES.HOME },
  { label: 'Properties', to: ROUTES.PROPERTIES },
  { label: 'About', to: ROUTES.ABOUT },
  { label: 'Services', to: ROUTES.SERVICES },
  { label: 'Contact', to: ROUTES.CONTACT },
];

const propertyTypes = ['Duplexes', 'Terraces', 'Mansions', 'Apartments', 'Lands'];

const resources = [
  { label: 'Buying Guide', to: ROUTES.SERVICES },
  { label: 'FAQs', to: ROUTES.CONTACT },
  { label: 'Terms & Conditions', to: ROUTES.TERMS },
  { label: 'Privacy Policy', to: ROUTES.PRIVACY },
];

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Link className="footer__logo" to={ROUTES.HOME} aria-label="Gerrymandy Realtors home">
            <BrandLogo variant="footer" />
            <strong>Gerrymandy Realtors</strong>
          </Link>
          <p>{companyInfo.tagline}. Verified listings. Premium locations. Professional service.</p>
          <div className="footer__socials" aria-label="Social media links">
            <a href={companyInfo.social.facebook} aria-label="Facebook"><FaFacebookF aria-hidden="true" /></a>
            <a href={companyInfo.social.instagram} aria-label="Instagram"><FaInstagram aria-hidden="true" /></a>
            <a href={companyInfo.social.linkedin} aria-label="LinkedIn"><FaLinkedinIn aria-hidden="true" /></a>
            <a href={companyInfo.social.twitter} aria-label="X"><FaXTwitter aria-hidden="true" /></a>
          </div>
        </div>

        <div className="footer__column">
          <h3>Quick Links</h3>
          <ul>
            {quickLinks.map((item) => (
              <li key={item.label}><Link to={item.to}>{item.label}</Link></li>
            ))}
          </ul>
        </div>

        <div className="footer__column">
          <h3>Property Types</h3>
          <ul>
            {propertyTypes.map((item) => (
              <li key={item}><Link to={ROUTES.PROPERTIES}>{item}</Link></li>
            ))}
          </ul>
        </div>

        <div className="footer__column">
          <h3>Resources</h3>
          <ul>
            {resources.map((item) => (
              <li key={item.label}><Link to={item.to}>{item.label}</Link></li>
            ))}
          </ul>
        </div>

        <div className="footer__column footer__contact">
          <h3>Contact Information</h3>
          <ul>
            <li><FiMapPin aria-hidden="true" />{companyInfo.address}</li>
            <li><FiPhone aria-hidden="true" />{companyInfo.phone}</li>
            <li><FiMail aria-hidden="true" />{companyInfo.email}</li>
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>&copy; {new Date().getFullYear()} Gerrymandy Realtors. All rights reserved.</p>
        <Link to={ROUTES.HOME}>Back to top</Link>
      </div>
    </footer>
  );
}

export default Footer;
