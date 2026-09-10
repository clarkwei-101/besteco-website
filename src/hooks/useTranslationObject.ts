import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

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
    const value = t(key, { returnObjects: true });
    if (value === null || value === undefined) return null;
    if (typeof value === 'string' || typeof value === 'number') {
      // i18next returned the fallback key as a primitive — key not found.
      return null;
    }
    return value as T;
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