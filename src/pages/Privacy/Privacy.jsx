import LegalContent from '../../components/ui/LegalContent.jsx';
import PageHero from '../../components/ui/PageHero.jsx';
import PageSection from '../../components/ui/PageSection.jsx';
import { privacySections } from '../../data/legal.js';

function Privacy() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" description="Last updated: July 2026" />
      <PageSection>
        <LegalContent sections={privacySections} />
      </PageSection>
    </>
  );
}

export default Privacy;
