import { FiArrowRight } from 'react-icons/fi';
import SEO from '../../components/seo/SEO.jsx';
import { breadcrumbSchema } from '../../utils/jsonLd.js';
import AboutHighlights from '../../components/common/AboutHighlights.jsx';
import OptimizedImage from '../../components/common/OptimizedImage.jsx';
import TestimonialList from '../../components/common/TestimonialList.jsx';
import Button from '../../components/ui/Button.jsx';
import PageHero from '../../components/ui/PageHero.jsx';
import PageSection from '../../components/ui/PageSection.jsx';
import Reveal from '../../components/ui/Reveal.jsx';
import SectionTitle from '../../components/ui/SectionTitle.jsx';
import { ROUTES } from '../../constants/routes.js';
import { companyInfo } from '../../data/company.js';
import { IMAGES } from '../../data/images.js';
import { testimonials } from '../../data/testimonials.js';

function About() {
  return (
    <>
      <SEO
        title="About Us"
        description={companyInfo.description}
        path={ROUTES.ABOUT}
        keywords={['about Gerrymandy Realtors', 'real estate company Port Harcourt', 'trusted realtor Nigeria']}
        jsonLd={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'About', path: ROUTES.ABOUT },
        ])}
      />
      <PageHero
        eyebrow="About Us"
        title="About Gerrymandy Realtors"
        description={companyInfo.description}
        image={IMAGES.aboutHero}
      />

      <PageSection labelledBy="about-story-title">
        <div className="about-page__grid">
          <div className="about-page__content">
            <SectionTitle align="left" eyebrow="Our Story" title="Built on Trust & Transparency" titleId="about-story-title" />
            <p>{companyInfo.description}</p>
            <p>
              With offices in Port Harcourt and listings across Lagos, we serve investors, families, and
              professionals seeking verified luxury properties with complete documentation support.
            </p>
            <AboutHighlights />
          </div>
          <Reveal className="about-preview__image">
            <OptimizedImage
              src={IMAGES.aboutOffice}
              alt="Gerrymandy Realtors office"
              widths={[480, 720, 960]}
              sizes="(max-width: 768px) 100vw, 45vw"
              loading="lazy"
            />
          </Reveal>
        </div>
      </PageSection>

      <PageSection alt labelledBy="mission-vision-title">
        <SectionTitle eyebrow="Mission & Vision" title="What Drives Us" titleId="mission-vision-title" />
        <div className="values-grid">
          <Reveal as="article" className="feature-card">
            <h3>Our Mission</h3>
            <p>{companyInfo.mission}</p>
          </Reveal>
          <Reveal as="article" className="feature-card">
            <h3>Our Vision</h3>
            <p>{companyInfo.vision}</p>
          </Reveal>
          <Reveal as="article" className="feature-card">
            <h3>Our Values</h3>
            <ul className="values-list">
              {companyInfo.values.map((v) => <li key={v}>{v}</li>)}
            </ul>
          </Reveal>
        </div>
      </PageSection>

      <PageSection labelledBy="client-stories-title">
        <SectionTitle eyebrow="Client Stories" title="What Our Clients Say" titleId="client-stories-title" />
        <TestimonialList items={testimonials} />
        <Reveal className="page-cta">
          <Button to={ROUTES.CONTACT} variant="primary">
            Work With Us
            <FiArrowRight aria-hidden="true" />
          </Button>
        </Reveal>
      </PageSection>
    </>
  );
}

export default About;
