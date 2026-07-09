import { FaWhatsapp } from 'react-icons/fa6';
import Button from '../ui/Button.jsx';
import Reveal from '../ui/Reveal.jsx';
import { recordWhatsAppClick } from '../../services/analyticsService.js';
import { buildWhatsAppUrl } from '../../utils/whatsapp.js';

function CTA() {
  return (
    <section className="cta section-pad" aria-labelledby="cta-title">
      <div className="container">
        <Reveal className="cta__banner">
          <span className="cta__icon" aria-hidden="true">
            <FaWhatsapp />
          </span>
          <div>
            <h2 id="cta-title">Ready to Schedule an Inspection?</h2>
            <p>
              Speak directly with our property consultants on WhatsApp to learn more about any listing or arrange a
              property visit.
            </p>
          </div>
          <Button
            href={buildWhatsAppUrl('Hello Gerrymandy Realtors, I would like to schedule a property inspection.')}
            variant="dark"
            size="large"
            target="_blank"
            rel="noreferrer"
            aria-label="Schedule an inspection on WhatsApp"
            onClick={() => recordWhatsAppClick('home_cta')}
          >
            <FaWhatsapp aria-hidden="true" />
            Chat on WhatsApp
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

export default CTA;
