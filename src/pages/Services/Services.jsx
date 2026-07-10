import PageHero from '../../components/ui/PageHero.jsx';
import PageSection from '../../components/ui/PageSection.jsx';
import Reveal from '../../components/ui/Reveal.jsx';
import SectionTitle from '../../components/ui/SectionTitle.jsx';
import Button from '../../components/ui/Button.jsx';
import SEO from '../../components/seo/SEO.jsx';
import { breadcrumbSchema } from '../../utils/jsonLd.js';
import { ROUTES } from '../../constants/routes.js';
import { IMAGES } from '../../data/images.js';
import { services } from '../../data/services.js';

function Services() {
  return (
    <>
      <SEO
        title="Our Services"
        description="From verified listings to investment advisory, Gerrymandy Realtors delivers end-to-end property solutions across Port Harcourt and Lagos."
        path={ROUTES.SERVICES}
        keywords={['real estate services Nigeria', 'property advisory', 'investment advisory Port Harcourt']}
        jsonLd={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Services', path: ROUTES.SERVICES },
        ])}
      />
      <PageHero
        eyebrow="Our Services"
        title="Professional Real Estate Services"
        description="From verified listings to investment advisory, Gerrymandy Realtors delivers end-to-end property solutions."
        image={IMAGES.servicesHero}
      />

      <PageSection labelledBy="services-title">
        <SectionTitle eyebrow="What We Offer" title="Comprehensive Property Solutions" titleId="services-title" />
        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal as="article" className="service-card" key={service.id} delay={index * 80}>
                <span className="feature-card__icon"><Icon aria-hidden="true" /></span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul>
                  {service.features.map((f) => <li key={f}>{f}</li>)}
                </ul>
              </Reveal>
            );
          })}
        </div>
        <Reveal className="page-cta">
          <Button to={ROUTES.CONTACT} variant="primary">Get Started Today</Button>
          <Button to={ROUTES.PROPERTIES} variant="outline">Browse Properties</Button>
        </Reveal>
      </PageSection>
    </>
  );
}

export default Services;
