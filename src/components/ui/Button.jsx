import { Link } from 'react-router-dom';

function Button({
  children,
  href,
  to,
  type = 'button',
  variant = 'primary',
  size = 'default',
  className = '',
  ...props
}) {
  const classes = ['btn', `btn--${variant}`, size !== 'default' ? `btn--${size}` : '', className]
    .filter(Boolean)
    .join(' ');

  if (to) {
    return (
      <Link className={classes} to={to} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a className={classes} href={href} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} type={type} {...props}>
      {children}
    </button>
  );
}

export default Button;
