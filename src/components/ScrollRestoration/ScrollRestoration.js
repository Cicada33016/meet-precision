'use client';
import { useEffect } from 'react';

/**
 * ScrollRestoration component
 * Ensures fresh website visits, page reloads, and BFCache restorations
 * consistently begin at scroll position = 0 (Hero section top),
 * while preserving legitimate deep-link anchor navigation and preventing scroll-reset loops.
 * 
 * Synchronizes both native browser scroll and Lenis-managed scroll position.
 */
export default function ScrollRestoration() {
  useEffect(() => {
    // 1. Explicitly disable automatic browser scroll restoration
    if (typeof window !== 'undefined' && 'scrollRestoration' in history) {
      try {
        history.scrollRestoration = 'manual';
      } catch {}
    }

    const resetToTop = () => {
      // Respect legitimate deep-link hashes (e.g. #capabilities) on initial load
      const hash = window.location.hash;
      if (hash && hash !== '#home' && hash !== '#' && hash !== '#top') {
        const target = document.querySelector(hash);
        if (target) {
          try {
            target.scrollIntoView({ behavior: 'instant' });
          } catch {
            target.scrollIntoView();
          }
          return;
        }
      }

      // Reset native browser scroll position
      window.scrollTo(0, 0);
      if (document.documentElement) document.documentElement.scrollTop = 0;
      if (document.body) document.body.scrollTop = 0;

      // Reset Lenis-managed scroll position if Lenis is active
      const lenis = window.lenis || window.__lenis;
      if (lenis && typeof lenis.scrollTo === 'function') {
        try {
          lenis.scrollTo(0, { immediate: true, force: true });
        } catch {}
      }
    };

    // Execute immediately on initial mount
    resetToTop();

    // Secondary frame check to ensure layout stabilization after hydration
    const rafId = requestAnimationFrame(() => {
      const hash = window.location.hash;
      if (!hash || hash === '#home' || hash === '#' || hash === '#top') {
        if (window.scrollY > 0) {
          resetToTop();
        }
      }
    });

    // 2. Handle BFCache (Back-Forward Cache) page restoration
    const handlePageShow = (event) => {
      if (event && event.persisted) {
        resetToTop();
      }
    };
    window.addEventListener('pageshow', handlePageShow);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pageshow', handlePageShow);
    };
  }, []); // Run strictly once on initial page entry/mount, never on re-renders

  return null;
}
