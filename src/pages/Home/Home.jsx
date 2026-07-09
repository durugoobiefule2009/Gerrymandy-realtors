import AboutPreview from '../../components/home/AboutPreview.jsx';
import CTA from '../../components/home/CTA.jsx';
import FeaturedProperties from '../../components/home/FeaturedProperties.jsx';
import Hero from '../../components/home/Hero.jsx';
import SearchBar from '../../components/home/SearchBar.jsx';
import Testimonials from '../../components/home/Testimonials.jsx';
import WhyChooseUs from '../../components/home/WhyChooseUs.jsx';

function Home() {
  return (
    <>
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
