import { memo, useState } from 'react';
import { IMAGE_PLACEHOLDER, imageSrcSet, imageUrl } from '../../utils/images.js';

function OptimizedImage({
  src,
  alt = '',
  className = '',
  sizes = '100vw',
  widths,
  width,
  height,
  quality = 72,
  loading = 'lazy',
  fetchPriority,
  decoding = 'async',
  onError,
  ...props
}) {
  const [failed, setFailed] = useState(false);
  const resolvedSrc = failed || !src ? IMAGE_PLACEHOLDER : src;
  const optimizedSrc = width
    ? imageUrl(resolvedSrc, { width, quality })
    : imageUrl(resolvedSrc, { width: widths?.[0] || 800, quality });
  const srcSet = !width && !failed ? imageSrcSet(resolvedSrc, widths, quality) : undefined;

  const displaySrc = failed || !src ? IMAGE_PLACEHOLDER : optimizedSrc;

  const handleError = (event) => {
    setFailed(true);
    onError?.(event);
  };

  return (
    <img
      src={displaySrc}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      alt={alt}
      className={className}
      width={width || undefined}
      height={height || undefined}
      loading={loading}
      fetchPriority={fetchPriority}
      decoding={decoding}
      onError={handleError}
      {...props}
    />
  );
}

export default memo(OptimizedImage);
