import { useEffect, useRef } from 'react';

/**
 * Locks document body scroll while `locked` is true, restoring the
 * previous overflow state on unlock. Works alongside Lenis because we
 * only touch the inline style that Lenis does not manage.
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

    // Compensate for the scrollbar disappearing so the page doesn't shift.
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      body.style.overflow = previousOverflow.current ?? '';
      body.style.paddingRight = previousPaddingRight.current ?? '';
    };
  }, [locked]);
}

export default useBodyScrollLock;
