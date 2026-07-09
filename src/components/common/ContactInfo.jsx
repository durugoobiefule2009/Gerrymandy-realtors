import { FiClock, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import { companyInfo } from '../../data/company.js';

const contactItems = [
  { icon: FiMapPin, key: 'address' },
  { icon: FiPhone, key: 'phone' },
  { icon: FiMail, key: 'email' },
  { icon: FiClock, key: 'hours' },
];

function ContactInfo() {
  return (
    <ul className="contact-info-list">
      {contactItems.map(({ icon: Icon, key }) => (
        <li key={key}>
          <Icon aria-hidden="true" />
          <span>{companyInfo[key]}</span>
        </li>
      ))}
    </ul>
  );
}

export default ContactInfo;
