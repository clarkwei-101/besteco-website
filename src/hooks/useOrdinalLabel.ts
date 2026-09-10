import { useTranslation } from 'react-i18next';

type Kind = 'pillar' | 'advantage' | 'certificate' | 'product';

/**
 * Returns a localized "01 / Pillar"-style string for the given index.
 *
 * The template lives in i18n (`common.ordinals.pillar` etc.) so every
 * locale renders in its own language:
 *   - en: "P.01"
 *   - zh: "支柱 01"
 *   - ar: "ركيزة 01"
 *
 * `index` is 0-based; output is 1-based.
 */
export function useOrdinalLabel(kind: Kind, index: number): string {
  const { t } = useTranslation();
  const num = String(index + 1).padStart(2, '0');
  // If a translation for the ordinal template is missing, i18next
  // returns the dotted key — fall back to a neutral English template
  // so the UI never prints "common.ordinals.pillar" verbatim.
  const template = t(`common.ordinals.${kind}`, {
    defaultValue: kind === 'pillar' ? 'P.{n}' : kind === 'advantage' ? 'A.{n}' : '{n}',
  });
  return template.replace('{n}', num);
}

export default useOrdinalLabel;
