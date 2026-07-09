import Button from './Button.jsx';
import Reveal from './Reveal.jsx';

function UtilityPage({ code, title, description, actions }) {
  return (
    <section className="utility-page">
      <Reveal className="utility-page__content">
        <p className="section-title__eyebrow">{code}</p>
        <h1>{title}</h1>
        <p>{description}</p>
        <div className="page-cta">
          {actions.map(({ label, to, variant, onClick }) => (
            <Button key={label} to={to} variant={variant} onClick={onClick}>
              {label}
            </Button>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

export default UtilityPage;
