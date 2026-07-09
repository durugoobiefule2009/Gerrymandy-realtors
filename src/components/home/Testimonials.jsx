import { homeTestimonials } from '../../data/testimonials.js';
import TestimonialList from '../common/TestimonialList.jsx';
import SectionTitle from '../ui/SectionTitle.jsx';

function Testimonials() {
  return (
    <section className="testimonials" aria-labelledby="testimonials-title">
      <div>
        <SectionTitle
          eyebrow="What our clients say"
          title="Real Feedback. Real Clients."
          align="left"
          titleId="testimonials-title"
        />
        <TestimonialList items={homeTestimonials} showDots />
      </div>
    </section>
  );
}

export default Testimonials;
