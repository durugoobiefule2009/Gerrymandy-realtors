import AboutPreview from '../../components/home/AboutPreview.jsx';
import CTA from '../../components/home/CTA.jsx';
import FeaturedProperties from '../../components/home/FeaturedProperties.jsx';
import Hero from '../../components/home/Hero.jsx';
import SearchBar from '../../components/home/SearchBar.jsx';
import Testimonials from '../../components/home/Testimonials.jsx';
import WhyChooseUs from '../../components/home/WhyChooseUs.jsx';
import SEO from '../../components/seo/SEO.jsx';
import { ROUTES } from '../../constants/routes.js';
import { breadcrumbSchema } from '../../utils/jsonLd.js';

function Home() {
  return (
    <>
      <SEO
        title="Luxury Real Estate in Port Harcourt & Lagos"
        description="Gerrymandy Realtors connects discerning buyers with verified luxury properties across Port Harcourt and Lagos. Browse duplexes, mansions, apartments and land."
        path={ROUTES.HOME}
        jsonLd={breadcrumbSchema([{ name: 'Home', path: ROUTES.HOME }])}
      />
      <Hero />
      <SearchBar />
      <WhyChooseUs />
      <FeaturedProperties />
      <section className="story-band section-pad" aria-label="About and client feedback">
        <div className="container story-band__grid">
          <AboutPreview />
          <Testimonials />
        </div>
      </section>
      <CTA />
    </>
  );
}

export default Home;
