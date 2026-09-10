import { useEffect, useRef } from 'react';

/**
 * Locks document body scroll while `locked` is true, restoring the
 * previous overflow state on unlock.
 *
 * When Lenis is active, we tell Lenis to stop instead of fighting it
 * with a raw `body.overflow = 'hidden'` (which can cause scroll-jumping
 * because Lenis still tries to drive the wheel/touch events). When
 * Lenis is absent we fall back to the classic overflow-lock approach
 * with a scrollbar-width compensation so the page doesn't shift.
 */
export function useBodyScrollLock(locked: boolean): void {
  const previousOverflow = useRef<string | null>(null);
  const previousPaddingRight = useRef<string | null>(null);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (!locked) return;

    const body = document.body;
    previousOverflow.current = body.style.overflow;
    previousPaddingRight.current = body.style.paddingRight;

    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    if (lenis) {
      try {
        lenis.stop();
      } catch {
        /* Lenis may be torn down — fall through to overflow lock */
      }
    }

    // Compensate for the scrollbar disappearing so the page doesn't shift.
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      body.style.overflow = previousOverflow.current ?? '';
      body.style.paddingRight = previousPaddingRight.current ?? '';
      if (lenis) {
        try {
          lenis.start();
        } catch {
          /* ignore */
        }
      }
    };
  }, [locked]);
}

export default useBodyScrollLock;
