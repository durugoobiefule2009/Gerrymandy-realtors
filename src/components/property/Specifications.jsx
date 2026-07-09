function Specifications({ specs }) {
  if (!specs) return null;

  const entries = Object.entries(specs).filter(([, value]) => value != null && value !== 'N/A');

  return (
    <div className="specifications">
      <h3>Specifications</h3>
      <dl className="specifications__grid">
        {entries.map(([key, value]) => (
          <div key={key}>
            <dt>{key.replace(/([A-Z])/g, ' $1').replace(/^./, (s) => s.toUpperCase())}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default Specifications;
