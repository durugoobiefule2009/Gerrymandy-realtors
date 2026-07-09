function Badge({ children, tone = 'gold', className = '' }) {
  return <span className={`badge badge--${tone} ${className}`.trim()}>{children}</span>;
}

export default Badge;
