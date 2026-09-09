/**
 * Shared motion presets used across all content sections.
 * Re-using a single object reference avoids framer-motion
 * allocating a new variants object per render and keeps
 * the bundle smaller.
 */

/** Standard section title/description motion props. */
export const fadeUp = {
  initial: { filter: 'blur(10px)', opacity: 0, y: 20 },
  whileInView: { filter: 'blur(0px)', opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.8, ease: 'easeOut' as const },
};

/** Short, once-only fade-up used by smaller repeated items. */
export const fadeUpShort = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, ease: 'easeOut' as const },
};