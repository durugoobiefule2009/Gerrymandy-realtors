import { useEffect, useState } from 'react';
import ContactForm from '../../components/forms/ContactForm.jsx';
import InspectionRequestForm from '../../components/forms/InspectionRequestForm.jsx';
import ContactInfo from '../../components/common/ContactInfo.jsx';
import MapsEmbed from '../../components/common/MapsEmbed.jsx';
import PageHero from '../../components/ui/PageHero.jsx';
import PageSection from '../../components/ui/PageSection.jsx';
import Reveal from '../../components/ui/Reveal.jsx';
import SEO from '../../components/seo/SEO.jsx';
import { breadcrumbSchema } from '../../utils/jsonLd.js';
import { ROUTES } from '../../constants/routes.js';
import { DEFAULT_COORDINATES, IMAGES } from '../../data/images.js';
import { getAllPropertiesAdmin } from '../../services/propertyService.js';

function Contact() {
  const [availableProperties, setAvailableProperties] = useState([]);

  useEffect(() => {
    getAllPropertiesAdmin().then((items) => setAvailableProperties(items.filter((property) => !property.sold)));
  }, []);

  return (
    <>
      <SEO
        title="Contact Us"
        description="Reach the Gerrymandy Realtors team for property inquiries, inspections, and investment advisory in Port Harcourt and Lagos."
        path={ROUTES.CONTACT}
        keywords={['contact Gerrymandy Realtors', 'real estate contact Port Harcourt', 'schedule property inspection']}
        jsonLd={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: ROUTES.CONTACT },
        ])}
      />
      <PageHero
        eyebrow="Contact Us"
        title="Get in Touch"
        description="Reach our team for property inquiries, inspections, and investment advisory."
        image={IMAGES.contactHero}
      />

      <PageSection>
        <div className="contact-page__grid">
          <Reveal className="contact-page__info">
            <h2 id="contact-info-title">Contact Information</h2>
            <ContactInfo />
            <MapsEmbed
              title="Gerrymandy Realtors office location"
              lat={DEFAULT_COORDINATES.lat}
              lng={DEFAULT_COORDINATES.lng}
              className="contact-page__map"
            />
          </Reveal>
          <Reveal>
            <h2 id="contact-form-title">Send a Message</h2>
            <ContactForm />
          </Reveal>
        </div>
      </PageSection>

      <PageSection alt>
        <div className="contact-page__inspect">
          <Reveal>
            <h2 id="inspection-title">Schedule an Inspection</h2>
            <p>Book a property viewing at your convenience. Our team will confirm via WhatsApp.</p>
          </Reveal>
          <InspectionRequestForm properties={availableProperties} />
        </div>
      </PageSection>
    </>
  );
}

export default Contact;
