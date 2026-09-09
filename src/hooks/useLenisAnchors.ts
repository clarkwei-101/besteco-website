import { useEffect } from 'react';

/**
 * Mounts a document-level click handler that converts in-page anchor
 * links (e.g. `<a href="#about">`) into Lenis-driven smooth scrolls.
 * Without this, anchor clicks jump instantly while the wheel/touchpad
 * stays smooth — inconsistent and confusing.
 *
 * Returns a cleanup function so it can be wired manually if needed.
 */
export function useLenisAnchors(enabled: boolean = true): void {
  useEffect(() => {
    if (!enabled) return;
    if (typeof document === 'undefined') return;

    const lenis = (window as unknown as { __lenis?: { scrollTo: (target: HTMLElement | string, opts?: object) => void } }).__lenis;
    const scrollTo = (id: string) => {
      const target = document.getElementById(id);
      if (!target) return;
      if (lenis && typeof lenis.scrollTo === 'function') {
        lenis.scrollTo(target, { offset: -80, duration: 1.2 });
      } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    const handler = (event: MouseEvent) => {
      // Respect modifier keys and non-primary buttons
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }

      const anchor = (event.target as HTMLElement | null)?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href || href === '#' || href.length < 2) return;

      const id = href.slice(1);
      const target = document.getElementById(id);
      if (!target) return;

      event.preventDefault();
      scrollTo(id);
      // Update the URL hash without triggering the native jump
      if (window.location.hash !== href) {
        history.replaceState(null, '', href);
      }
    };

    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, [enabled]);
}

export default useLenisAnchors;
