import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

/**
 * Type guard: returns true if value is a non-null, non-primitive value
 * that is safe to treat as an object (has own properties, not a React element, etc.)
 */
function isObjectLike(value: unknown): value is Record<string, unknown> {
  if (value === null || value === undefined) return false;
  if (typeof value !== 'object') return false;
  // Reject React elements, functions, etc.
  if (typeof (value as { constructor?: unknown }).constructor === 'function') {
    const ctor = (value as { constructor: { name?: string } }).constructor;
    if (ctor?.name === 'Element' || ctor?.name === 'ReactElement') return false;
  }
  return true;
}

/**
 * Returns a memoized translation for keys that resolve to objects / arrays.
 *
 * Why this exists:
 *  - `t(key, { returnObjects: true })` always allocates a new reference on
 *    every render. When the result is fed into children or used as a
 *    dependency, that triggers re-renders even when the language and the
 *    underlying data are unchanged.
 *  - This hook caches the last result keyed by `(key, language)` and only
 *    returns a new reference when either actually changes.
 *
 * When the underlying key is missing in every locale (e.g. a translation
 * wasn't added yet) i18next returns the dotted key as a plain string.
 * Calling `.map` on a string throws "n.map is not a function", so we
 * coerce non-object results to `null` and let the caller apply its own
 * fallback (e.g. `?? []`).
 *
 * We additionally re-resolve on every `resourcesLoaded` event so that
 * when a lazy locale chunk finishes loading we re-fetch the objects
 * without requiring the user to switch languages.
 */
export function useTranslationObject<T = unknown>(key: string): T | null {
  const { t, i18n } = useTranslation();
  const tick = useResourcesLoadedTick(i18n);
  return useMemo<T | null>(() => {
    try {
      const value = t(key, { returnObjects: true });
      // Handle primitives (string fallback key, numbers)
      if (typeof value === 'string' || typeof value === 'number') {
        return null;
      }
      // Handle null/undefined
      if (value === null || value === undefined) {
        return null;
      }
      // Handle non-object values
      if (!isObjectLike(value)) {
        return null;
      }
      return value as T;
    } catch (error) {
      // Defensive: if anything goes wrong, return null so callers use their fallbacks
      console.warn(`[i18n] Error resolving translation key "${key}":`, error);
      return null;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, i18n.language, tick]);
}

/**
 * Bump a counter every time i18next fires `languageChanged` or
 * `resourcesLoaded` so consumers that read translation data outside of
 * pure string keys (like `useTranslationObject`) can re-resolve when a
 * lazy locale chunk finishes loading.
 */
function useResourcesLoadedTick(i18n: ReturnType<typeof useTranslation>['i18n']): number {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const handler = () => setTick((n) => n + 1);
    i18n.on('languageChanged', handler);
    i18n.on('resourcesLoaded', handler);
    return () => {
      i18n.off('languageChanged', handler);
      i18n.off('resourcesLoaded', handler);
    };
  }, [i18n]);
  return tick;
}

export default useTranslationObject;