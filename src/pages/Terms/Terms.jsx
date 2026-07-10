import LegalContent from '../../components/ui/LegalContent.jsx';
import PageHero from '../../components/ui/PageHero.jsx';
import PageSection from '../../components/ui/PageSection.jsx';
import SEO from '../../components/seo/SEO.jsx';
import { breadcrumbSchema } from '../../utils/jsonLd.js';
import { ROUTES } from '../../constants/routes.js';
import { termsSections } from '../../data/legal.js';

function Terms() {
  return (
    <>
      <SEO
        title="Terms & Conditions"
        description="The terms and conditions governing the use of the Gerrymandy Realtors website and services."
        path={ROUTES.TERMS}
        jsonLd={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Terms & Conditions', path: ROUTES.TERMS },
        ])}
      />
      <PageHero eyebrow="Legal" title="Terms & Conditions" description="Last updated: July 2026" />
      <PageSection>
        <LegalContent sections={termsSections} />
      </PageSection>
    </>
  );
}

export default Terms;
