/**
 * Themes. Neutrals and status colors are fixed (and WCAG-checked); the brand
 * group (brand, hover, press, tint, ink, on-brand, focus) is derived from a
 * single color, so `createTheme({ brand: '#0a7d5a' })` is a complete theme.
 */
import { contrast, fromHsl, luminance, mix, shiftUntil, toHsl } from './color.js';
import { font, shadows, type ColorScheme } from './scales.js';

const neutralsLight = {
  // Surfaces, back to front
  canvas: '#fbfbfa',
  panel: '#f3f3f1',
  surface: '#ffffff',
  'surface-hover': '#ffffff',
  'surface-press': '#f3f3f1',
  fill: '#f0f0ee',
  'fill-strong': '#e8e8e5',
  'fill-press': '#e0e0dc',
  line: '#e4e4e1',

  // Ink. ink and ink-2 = text. ink-3 = icons, placeholders and disabled states
  // only: it meets 3:1, not 4.5:1, so never use it for text people must read.
  ink: '#141414',
  'ink-2': '#67676b',
  'ink-3': '#88888d',

  // Status
  success: '#1f9d55',
  'success-tint': '#e6f6ec',
  'success-ink': '#157a41',
  danger: '#d93a3f',
  'danger-hover': '#c33035',
  'on-danger': '#ffffff',
  'danger-tint': '#fdecec',
  'danger-ink': '#c33035',
  warning: '#f5a524',
  'warning-tint': '#fef4e2',
  'warning-ink': '#8a5a00',

  scrim: 'rgba(20, 20, 20, 0.32)',
};

type Neutrals = typeof neutralsLight;

const neutralsDark: Neutrals = {
  canvas: '#0e0f12',
  panel: '#15171b',
  surface: '#1a1d22',
  'surface-hover': '#20242a',
  'surface-press': '#262a31',
  fill: '#23262c',
  'fill-strong': '#2b2f36',
  'fill-press': '#333840',
  line: '#2e3239',

  ink: '#f3f4f6',
  'ink-2': '#a1a6b0',
  'ink-3': '#7c818b',

  success: '#2fc26b',
  'success-tint': '#12291c',
  'success-ink': '#5fd893',
  danger: '#d93a3f',
  // Darker, not lighter: with white text on top, lightening lowers the contrast.
  'danger-hover': '#c33035',
  'on-danger': '#ffffff',
  'danger-tint': '#2d1517',
  'danger-ink': '#ff8a8d',
  warning: '#f5a524',
  'warning-tint': '#2c2210',
  'warning-ink': '#ffc766',

  scrim: 'rgba(0, 0, 0, 0.6)',
};

const brandKeys = [
  'brand', 'brand-hover', 'brand-press', 'on-brand', 'brand-tint', 'brand-tint-hover', 'brand-tint-press', 'brand-ink', 'brand-2', 'focus',
] as const;
type BrandGroup = Record<(typeof brandKeys)[number], string>;

export type Palette = Neutrals & BrandGroup;
export type ColorToken = keyof Palette;

/** Every color token, in a stable order (neutrals, then brand). */
export const colorNames = [...Object.keys(neutralsLight), ...brandKeys] as ColorToken[];

export interface Theme {
  colors: Record<ColorScheme, Palette>;
  gradients: Record<ColorScheme, { brand: [string, string] }>;
  shadows: typeof shadows;
  /** CSS font stacks (web). Native fonts are configured in the Tailwind preset. */
  fonts: { rounded: string; heading: string };
}

type PerScheme<T> = T | { light: T; dark: T };
const perScheme = <T,>(v: PerScheme<T>, s: ColorScheme): T =>
  typeof v === 'object' && v !== null && 'light' in v ? v[s] : (v as T);

export interface ThemeOptions {
  /** The brand color (6-digit hex). One value derives both schemes; pass `{ light, dark }` to pick each. Defaults to SolidUI's ink (DEFAULT_BRAND / DEFAULT_BRAND_DARK). */
  brand?: PerScheme<string>;
  /** Second color of the brand gradient. Defaults to the hue 45° ahead (45° back for reds), adjusted so on-brand stays legible. */
  accent?: PerScheme<string>;
  /** Exact overrides per token, applied after derivation (escape hatch). */
  colors?: Partial<Record<ColorScheme, Partial<Palette>>>;
  /** CSS font stacks for the web. */
  fonts?: Partial<Theme['fonts']>;
}

/** SolidUI's own brand: the ink of its logo. Used as is in light mode. */
export const DEFAULT_BRAND = '#181b1d';
/** Its dark-mode pair: near-white, with near-black text on it. */
export const DEFAULT_BRAND_DARK = '#f3f4f6';

const WHITE = '#ffffff';
const BLACK = '#000000';

/** White or near-black, whichever reads better on `bg` (white wins ties at 4.5:1). */
function pickOn(bg: string, darkText: string) {
  if (contrast(WHITE, bg) >= 4.5) return WHITE;
  return contrast(darkText, bg) > contrast(WHITE, bg) ? darkText : WHITE;
}

/** Moves `bg` toward `target` by up to `amount`, but never so far that `text` drops below `ratio` on it. */
function deepen(bg: string, target: string, amount: number, text: string, ratio = 4.5) {
  let out = bg;
  for (let t = 0.01; t <= amount + 1e-4; t += 0.01) {
    const next = mix(bg, target, t);
    if (contrast(text, next) < ratio) break;
    out = next;
  }
  return out;
}

function deriveBrand(scheme: ColorScheme, base: string, accent: string | undefined, exact: boolean): BrandGroup {
  const n = scheme === 'light' ? neutralsLight : neutralsDark;
  let brand = base;
  if (scheme === 'dark' && !exact) {
    // A single brand color usually needs a touch more light to hold its own on near-black,
    // unless that would cost white text its contrast.
    const lighter = mix(base, WHITE, 0.1);
    if (!(contrast(WHITE, base) >= 4.5 && contrast(WHITE, lighter) < 4.5)) brand = lighter;
  }

  const onBrand = pickOn(brand, scheme === 'light' ? n.ink : neutralsDark.canvas);
  // Hover/press move away from the text color, so contrast only goes up…
  const away = onBrand === WHITE ? BLACK : WHITE;
  const step = scheme === 'light' ? 0.12 : 0.08;
  // …unless the brand is already near black or white (an ink brand), where that barely shows:
  // then they move toward the text instead, as far as its contrast allows.
  const atEdge = away === BLACK ? luminance(brand) < 0.04 : luminance(brand) > 0.8;
  const press = (amount: number) => (atEdge ? deepen(brand, onBrand, amount, onBrand) : mix(brand, away, amount));
  const tint = scheme === 'light' ? mix(brand, WHITE, 0.9) : mix(brand, n.canvas, 0.8);
  // Brand-colored text (links, ghost labels) on every surface it can sit on.
  const ink = shiftUntil(brand, scheme === 'light' ? BLACK : WHITE, [n.surface, n.canvas, n.fill, tint], 4.5);
  // Hover/press of a tinted control take a little more brand, so they read as the same color, deeper.
  // They stop where brand-ink would lose AA: with some brands that leaves only a subtle change.
  const tintHover = deepen(tint, brand, 0.06, ink);
  const tintPress = deepen(tint, brand, 0.12, ink);

  let accentColor = accent;
  if (!accentColor) {
    const [h, s, l] = toHsl(base);
    // The neighbouring hue 45° ahead, unless it lands on orange/yellow and has to be
    // darkened for white text: darkened oranges turn brown, so go 45° back instead.
    // A near-gray brand keeps its hue: turning a gray only tints it (graphite, not violet).
    const ahead = (h + 45) % 360;
    const hue = s < 0.15 ? h : away === BLACK && ahead >= 15 && ahead <= 75 ? (h + 315) % 360 : ahead;
    accentColor = fromHsl(hue, Math.min(1, s * 1.05), Math.min(0.62, Math.max(0.5, l + 0.08)));
    if (scheme === 'dark') accentColor = mix(accentColor, WHITE, 0.08);
    // Text sits on the gradient, so its far end must hold on-brand as well as the brand does.
    accentColor = shiftUntil(accentColor, away, [onBrand], 4.5);
  }

  return {
    brand,
    'brand-hover': press(step),
    'brand-press': press(step * 2),
    'on-brand': onBrand,
    'brand-tint': tint,
    'brand-tint-hover': tintHover,
    'brand-tint-press': tintPress,
    'brand-ink': ink,
    'brand-2': accentColor,
    focus: ink,
  };
}

/** Builds a complete theme from a brand color. Check it with `checkContrast(theme)`. */
export function createTheme(options: ThemeOptions = {}): Theme {
  const colors = {} as Record<ColorScheme, Palette>;
  const gradients = {} as Theme['gradients'];
  for (const s of ['light', 'dark'] as ColorScheme[]) {
    const brand = options.brand ?? { light: DEFAULT_BRAND, dark: DEFAULT_BRAND_DARK };
    const base = perScheme(brand, s);
    const accent = options.accent === undefined ? undefined : perScheme(options.accent, s);
    // With { light, dark } each value is used as is; a single value is lightened for dark mode.
    const group = deriveBrand(s, base, accent, typeof brand === 'object');
    colors[s] = { ...(s === 'light' ? neutralsLight : neutralsDark), ...group, ...options.colors?.[s] };
    gradients[s] = { brand: [colors[s].brand, colors[s]['brand-2']] };
  }
  return {
    colors,
    gradients,
    shadows,
    fonts: { rounded: font.web.rounded, heading: font.web.heading, ...options.fonts },
  };
}

/** The theme SolidUI ships with. */
export const defaultTheme: Theme = createTheme();

/** Shortcuts to the default theme (handy in JS: icon colors, charts…). */
export const colors = defaultTheme.colors;
export const gradients = defaultTheme.gradients;

/** Text/background pairs checked against WCAG (4.5 = AA body text, 3 = icons and large text). */
export const contrastChecks: Array<[ColorToken, ColorToken, number]> = [
  ['ink', 'canvas', 4.5],
  ['ink', 'surface', 4.5],
  ['ink-2', 'surface', 4.5],
  ['ink-2', 'canvas', 4.5],
  ['ink-2', 'fill', 4.5],
  ['ink-2', 'fill-strong', 4.5],
  ['ink-3', 'surface', 3],
  ['ink-3', 'canvas', 3],
  ['ink-3', 'fill', 3],
  ['on-brand', 'brand', 4.5],
  ['on-brand', 'brand-hover', 4.5],
  ['on-brand', 'brand-press', 4.5],
  // The switch thumb (on-brand) on the switch's off track (ink-3).
  ['on-brand', 'ink-3', 3],
  // The gradient's far end: text on bg-brand-gradient should be large (titles), so 3:1.
  ['on-brand', 'brand-2', 3],
  ['brand-ink', 'surface', 4.5],
  ['brand-ink', 'canvas', 4.5],
  ['brand-ink', 'fill', 4.5],
  ['brand-ink', 'brand-tint', 4.5],
  ['brand-ink', 'brand-tint-hover', 4.5],
  ['brand-ink', 'brand-tint-press', 4.5],
  ['focus', 'surface', 3],
  ['focus', 'canvas', 3],
  ['on-danger', 'danger', 4.5],
  ['on-danger', 'danger-hover', 4.5],
  ['danger-ink', 'surface', 4.5],
  ['danger-ink', 'canvas', 4.5],
  ['danger-ink', 'danger-tint', 4.5],
  ['success-ink', 'surface', 4.5],
  ['success-ink', 'success-tint', 4.5],
  ['warning-ink', 'surface', 4.5],
  ['warning-ink', 'warning-tint', 4.5],
];

export interface ContrastResult {
  scheme: ColorScheme;
  fg: ColorToken;
  bg: ColorToken;
  ratio: number;
  min: number;
  pass: boolean;
}

/** Runs every pair in `contrastChecks` on both schemes. */
export function checkContrast(theme: Theme = defaultTheme): ContrastResult[] {
  return (['light', 'dark'] as ColorScheme[]).flatMap((scheme) =>
    contrastChecks.map(([fg, bg, min]) => {
      const ratio = contrast(theme.colors[scheme][fg], theme.colors[scheme][bg]);
      return { scheme, fg, bg, ratio, min, pass: ratio >= min };
    }),
  );
}
