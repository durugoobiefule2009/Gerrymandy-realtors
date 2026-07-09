import { FiCompass, FiFileText, FiShield } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa6';
import Reveal from '../ui/Reveal.jsx';
import SectionTitle from '../ui/SectionTitle.jsx';

const features = [
  {
    title: 'Verified Listings',
    description: 'Every property displayed represents an actual available listing.',
    icon: FiShield,
  },
  {
    title: 'Transparent Process',
    description: 'Clear property information and direct communication every step of the way.',
    icon: FiFileText,
  },
  {
    title: 'Premium Locations',
    description: 'Carefully selected properties in prime areas of Port Harcourt and Lagos.',
    icon: FiCompass,
  },
  {
    title: 'Direct Access',
    description: 'Speak directly with our property consultants on WhatsApp.',
    icon: FaWhatsapp,
  },
];

function WhyChooseUs() {
  return (
    <section className="why section-pad" id="why-us" aria-labelledby="why-title">
      <div className="container">
        <SectionTitle
          eyebrow="Why investors choose Gerrymandy"
          title="Trusted. Transparent. Professional."
          titleId="why-title"
        />

        <div className="feature-grid">
          {features.map(({ title, description, icon: Icon }, index) => (
            <Reveal as="article" className="feature-card" delay={index * 90} key={title}>
              <span className="feature-card__icon">
                <Icon aria-hidden="true" />
              </span>
              <h3>{title}</h3>
              <p>{description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
