import { useEffect } from 'react';

/**
 * Mounts a document-level click handler that converts in-page anchor
 * links (e.g. `<a href="#about">` AND React Router `<Link to="/foo#bar">`)
 * into Lenis-driven smooth scrolls.
 *
 * Without this, anchor clicks jump instantly while the wheel/touchpad
 * stays smooth — inconsistent and confusing.
 */
export function useLenisAnchors(enabled: boolean = true): void {
  useEffect(() => {
    if (!enabled) return;
    if (typeof document === 'undefined') return;

    const getLenis = () =>
      (window as unknown as { __lenis?: { scrollTo: (target: HTMLElement | string | number, opts?: object) => void } }).__lenis;

    const scrollTo = (id: string) => {
      const target = document.getElementById(id);
      if (!target) return;
      const lenis = getLenis();
      if (lenis && typeof lenis.scrollTo === 'function') {
        lenis.scrollTo(target, { offset: -80, duration: 1.2 });
      } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    const handler = (event: MouseEvent) => {
      // Respect modifier keys and non-primary buttons
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      // Find the closest anchor — works for both plain <a href="#x"> and
      // React Router <Link to="...#x"> which render an <a> at runtime.
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a') as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href) return;

      // Same-page hash — pure #fragment
      if (href.startsWith('#') && href.length > 1) {
        const id = href.slice(1);
        const el = document.getElementById(id);
        if (!el) return;
        event.preventDefault();
        scrollTo(id);
        if (window.location.hash !== href) {
          history.replaceState(null, '', href);
        }
        return;
      }

      // Cross-page hash — e.g. "/about#team" or "/products#capabilities"
      const hashIdx = href.indexOf('#');
      if (hashIdx > -1 && hashIdx < href.length - 1) {
        // Defer to React Router: the Link will navigate and our
        // RouteScroll component will pick up the hash and smooth-scroll
        // using the same shared Lenis instance.
        return;
      }
    };

    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, [enabled]);
}

export default useLenisAnchors;
