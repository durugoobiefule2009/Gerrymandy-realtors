import { useState } from 'react';

/**
 * Password field with a show/hide toggle. Mirrors the markup and classes
 * of the shared <Input /> so it inherits the existing form styling.
 */
function PasswordInput({ label, id, error, className = '', ...props }) {
  const [visible, setVisible] = useState(false);

  return (
    <label className={`form-field ${className}`.trim()} htmlFor={id}>
      {label && <span className="form-field__label">{label}</span>}
      <span className="password-field">
        <input
          className={`form-field__input password-field__input ${error ? 'form-field__input--error' : ''}`}
          id={id}
          type={visible ? 'text' : 'password'}
          {...props}
        />
        <button
          type="button"
          className="password-field__toggle"
          onClick={() => setVisible((current) => !current)}
          aria-label={visible ? 'Hide password' : 'Show password'}
          aria-pressed={visible}
          title={visible ? 'Hide password' : 'Show password'}
        >
          <span aria-hidden="true">{visible ? '🙈' : '👁'}</span>
        </button>
      </span>
      {error && (
        <span className="form-field__error" role="alert">
          {error}
        </span>
      )}
    </label>
  );
}

export default PasswordInput;
