function PriceDisplay({ price, className = '' }) {
  return <strong className={`price-display ${className}`.trim()}>{price}</strong>;
}

export default PriceDisplay;
