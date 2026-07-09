import LegalContent from '../../components/ui/LegalContent.jsx';
import PageHero from '../../components/ui/PageHero.jsx';
import PageSection from '../../components/ui/PageSection.jsx';
import { termsSections } from '../../data/legal.js';

function Terms() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms & Conditions" description="Last updated: July 2026" />
      <PageSection>
        <LegalContent sections={termsSections} />
      </PageSection>
    </>
  );
}

export default Terms;
