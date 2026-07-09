import { FaQuoteLeft } from 'react-icons/fa6';
import OptimizedImage from './OptimizedImage.jsx';
import Reveal from '../ui/Reveal.jsx';

function TestimonialList({ items, showDots = false }) {
  return (
    <>
      <div className="testimonials__grid">
        {items.map((item, index) => (
          <Reveal as="figure" className="testimonial-card" key={item.id} delay={index * 90}>
            {item.variant === 'home' ? (
              <FaQuoteLeft className="testimonial-card__quote" aria-hidden="true" />
            ) : (
              <OptimizedImage className="testimonial-card__avatar" src={item.avatar} alt="" width={80} loading="lazy" />
            )}
            <blockquote>{item.quote}</blockquote>
            <figcaption>
              {item.variant === 'home' ? (
                <span>
                  <strong>{item.name}</strong>
                  <small>{item.role}</small>
                </span>
              ) : (
                <>
                  <strong>{item.name}</strong>
                  <small>{item.role}</small>
                </>
              )}
            </figcaption>
          </Reveal>
        ))}
      </div>
      {showDots && (
        <div className="testimonials__dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      )}
    </>
  );
}

export default TestimonialList;
