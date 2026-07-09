function Select({ label, id, options = [], placeholder, error, className = '', ...props }) {
  return (
    <label className={`form-field ${className}`.trim()} htmlFor={id}>
      {label && <span className="form-field__label">{label}</span>}
      <select className={`form-field__select ${error ? 'form-field__input--error' : ''}`} id={id} {...props}>
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((option) => {
          const value = typeof option === 'object' ? option.value : option;
          const labelText = typeof option === 'object' ? option.label : option;
          return (
            <option key={value} value={value}>
              {labelText}
            </option>
          );
        })}
      </select>
      {error && <span className="form-field__error" role="alert">{error}</span>}
    </label>
  );
}

export default Select;
