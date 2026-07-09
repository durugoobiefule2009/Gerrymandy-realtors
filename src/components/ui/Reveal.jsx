import { useEffect, useRef } from 'react';

function Reveal({ as: Tag = 'div', children, className = '', delay, style, ...props }) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add('is-visible');
          observer.unobserve(element);
        }
      },
      { threshold: 0.16 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const mergedStyle = delay != null ? { '--delay': `${delay}ms`, ...style } : style;

  return (
    <Tag ref={ref} className={`reveal ${className}`.trim()} style={mergedStyle} {...props}>
      {children}
    </Tag>
  );
}

export default Reveal;
