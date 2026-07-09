import Reveal from './Reveal.jsx';

function SectionTitle({ eyebrow, title, description, align = 'center', titleId }) {
  return (
    <Reveal className={`section-title section-title--${align}`}>
      {eyebrow && <p className="section-title__eyebrow">{eyebrow}</p>}
      <h2 id={titleId}>{title}</h2>
      {description && <p>{description}</p>}
    </Reveal>
  );
}

export default SectionTitle;
