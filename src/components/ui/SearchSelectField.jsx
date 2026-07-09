function SearchSelectField({ id, label, icon: Icon, children, className = '' }) {
  return (
    <label className={`search-bar__field ${className}`.trim()} htmlFor={id}>
      <span>
        {Icon && <Icon aria-hidden="true" />}
        {label}
      </span>
      {children}
    </label>
  );
}

export default SearchSelectField;
