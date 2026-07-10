import LegalContent from '../../components/ui/LegalContent.jsx';
import PageHero from '../../components/ui/PageHero.jsx';
import PageSection from '../../components/ui/PageSection.jsx';
import SEO from '../../components/seo/SEO.jsx';
import { breadcrumbSchema } from '../../utils/jsonLd.js';
import { ROUTES } from '../../constants/routes.js';
import { privacySections } from '../../data/legal.js';

function Privacy() {
  return (
    <>
      <SEO
        title="Privacy Policy"
        description="How Gerrymandy Realtors collects, uses, and protects your personal information."
        path={ROUTES.PRIVACY}
        jsonLd={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Privacy Policy', path: ROUTES.PRIVACY },
        ])}
      />
      <PageHero eyebrow="Legal" title="Privacy Policy" description="Last updated: July 2026" />
      <PageSection>
        <LegalContent sections={privacySections} />
      </PageSection>
    </>
  );
}

export default Privacy;
