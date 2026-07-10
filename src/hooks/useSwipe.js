import { useRef } from 'react';

/**
 * Minimal touch-swipe detector. Returns touch handlers to spread onto an
 * element; fires onSwipeLeft / onSwipeRight once the horizontal travel passes
 * `threshold` and clearly dominates vertical travel (so vertical scrolling is
 * never hijacked).
 */
export default function useSwipe({ onSwipeLeft, onSwipeRight, threshold = 48 } = {}) {
  const start = useRef(null);

  const onTouchStart = (event) => {
    const touch = event.changedTouches[0];
    start.current = { x: touch.clientX, y: touch.clientY };
  };

  const onTouchEnd = (event) => {
    if (!start.current) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.current.x;
    const dy = touch.clientY - start.current.y;
    start.current = null;

    if (Math.abs(dx) < threshold || Math.abs(dx) < Math.abs(dy)) return;
    if (dx < 0) onSwipeLeft?.();
    else onSwipeRight?.();
  };

  return { onTouchStart, onTouchEnd };
}
