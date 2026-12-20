import { DEFAULT_BRAND, isHex } from '@bilursag/solidui-tokens';

/**
 * Hex colors as the theme builder reads and writes them: trimmed, lowercase,
 * with the leading # ("0053CC" → "#0053cc"). Shared by the theme builder and
 * the homepage's theme preview.
 */
export const normalizeHex = (v: string) => {
  const s = v.trim().toLowerCase();
  return s.startsWith('#') ? s : `#${s}`;
};

/** The normalized color, or null when `v` is not a complete 6-digit hex color. */
export const parseHex = (v: string): string | null => {
  const hex = normalizeHex(v);
  return isHex(hex) ? hex : null;
};

/**
 * The theme builder opened on `brand`, in its own URL format (?brand=0053cc,
 * no #). SolidUI's default brand opens the builder as it starts, so its dark
 * brand stays the near-white pair instead of being derived.
 */
export const themeBuilderHref = (brand: string) =>
  brand === DEFAULT_BRAND ? '/theme' : `/theme?brand=${brand.slice(1)}`;
