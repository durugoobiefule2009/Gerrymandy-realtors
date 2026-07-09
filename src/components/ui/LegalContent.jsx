import Reveal from './Reveal.jsx';

function LegalContent({ sections }) {
  return (
    <div className="legal-content">
      {sections.map((section, index) => (
        <Reveal as="article" className="legal-section" key={section.title} delay={index * 60}>
          <h2>{section.title}</h2>
          <p>{section.content}</p>
        </Reveal>
      ))}
    </div>
  );
}

export default LegalContent;
