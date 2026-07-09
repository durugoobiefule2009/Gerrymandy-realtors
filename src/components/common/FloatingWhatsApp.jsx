import { FaWhatsapp } from 'react-icons/fa6';
import { buildWhatsAppUrl } from '../../utils/whatsapp.js';

function FloatingWhatsApp() {
  return (
    <a
      className="floating-whatsapp"
      href={buildWhatsAppUrl('Hello Gerrymandy Realtors, I would like to inquire about your properties.')}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Gerrymandy Realtors on WhatsApp"
    >
      <FaWhatsapp aria-hidden="true" />
    </a>
  );
}

export default FloatingWhatsApp;
