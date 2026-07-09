function PageSection({ children, alt = false, className = '', containerClassName = '', labelledBy, label }) {
  return (
    <section
      className={`section-pad page-section ${alt ? 'page-section--alt' : ''} ${className}`.trim()}
      aria-labelledby={labelledBy}
      aria-label={label}
    >
      <div className={`container ${containerClassName}`.trim()}>{children}</div>
    </section>
  );
}

export default PageSection;
