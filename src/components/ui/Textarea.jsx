function Textarea({ label, id, error, className = '', ...props }) {
  return (
    <label className={`form-field ${className}`.trim()} htmlFor={id}>
      {label && <span className="form-field__label">{label}</span>}
      <textarea className={`form-field__textarea ${error ? 'form-field__input--error' : ''}`} id={id} {...props} />
      {error && <span className="form-field__error" role="alert">{error}</span>}
    </label>
  );
}

export default Textarea;
