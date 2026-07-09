function BrandLogo({ variant = 'navbar' }) {
  if (variant === 'footer') {
    return (
      <span aria-hidden="true">
        <i /><i /><i />
      </span>
    );
  }

  return (
    <span className="navbar__logo" aria-hidden="true">
      <span /><span /><span />
    </span>
  );
}

export default BrandLogo;
