import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Global scroll restoration. On every route change React Router keeps the
 * previous scroll position, which makes deep pages (e.g. /properties/:id)
 * open partway down. Rendering this once inside the router resets the
 * viewport to the top on each navigation — no per-page code required.
 *
 * Skips hash links (#section) so in-page anchor navigation still works.
 */
function ScrollToTop() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (hash) return;
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [pathname, hash, key]);

  return null;
}

export default ScrollToTop;
