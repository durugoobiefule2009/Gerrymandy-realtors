import { FaWhatsapp } from 'react-icons/fa6';
import Button from '../ui/Button.jsx';
import { recordWhatsAppClick } from '../../services/analyticsService.js';
import { buildPropertyWhatsAppMessage, buildWhatsAppUrl } from '../../utils/whatsapp.js';

function WhatsAppPropertyButton({ property, className = '' }) {
  const url = buildWhatsAppUrl(buildPropertyWhatsAppMessage(property));

  return (
    <Button
      href={url}
      variant="primary"
      className={`whatsapp-property-btn ${className}`.trim()}
      target="_blank"
      rel="noreferrer"
      onClick={() => recordWhatsAppClick(`property_${property.id}`)}
    >
      <FaWhatsapp aria-hidden="true" />
      Chat on WhatsApp
    </Button>
  );
}

export default WhatsAppPropertyButton;
