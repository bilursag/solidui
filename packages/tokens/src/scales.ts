/**
 * SolidUI design tokens — the single source of truth for @bilursag/solidui-react (web)
 * and @bilursag/solidui-native (React Native).
 *
 * Look and feel inspired by Plush UI (https://plush-ui.pages.dev, MIT): light
 * surfaces with soft shadows instead of borders, pill-shaped controls, rounded
 * type and spring motion.
 *
 * Colors live in a *theme* (see ./theme.ts): neutrals and states are fixed and
 * WCAG-checked; the brand group is derived from one color with `createTheme`.
 */

export type ColorScheme = 'light' | 'dark';

/**
 * Radii (px). A pill is half the control height.
 * `control` is the pill of buttons and badges: equal to `pill` here, but a scope
 * can square it (the web's Marketing scope makes it 8 px) without touching the
 * pills that must stay round (switches, sliders, progress bars, avatars).
 * On the web every radius is a variable (--sui-radius-*), so a scope can remap them.
 */
export const radius = {
  item: 10,
  check: 8,
  row: 16,
  card: 24,
  sheet: 32,
  panel: 40,
  pill: 9999,
  control: 9999,
} as const;

/** Control heights (px): buttons, inputs, tabs, chips. Touch sizes: React Native, and the web on phones and tablets. */
export const size = {
  'control-xs': 36,
  'control-sm': 44,
  'control-md': 52,
  'control-lg': 56,
  'control-xl': 64,
} as const;

/**
 * Web only: control heights on a desktop (desktopMedia), where a mouse needs no finger-sized
 * targets and the touch heights read large. Every control steps down together, so a button
 * next to an input still lines up.
 */
export const desktopSize = {
  'control-xs': 32,
  'control-sm': 36,
  'control-md': 40,
  'control-lg': 44,
  'control-xl': 48,
} as const satisfies Record<keyof typeof size, number>;

/** CSS shadows. A shadow is invisible on dark backgrounds, so dark mode adds a 1 px light ring. */
export const shadows: Record<ColorScheme, { soft: string; raised: string; overlay: string }> = {
  light: {
    soft: '0 1px 2px rgba(20, 20, 20, 0.04), 0 8px 24px rgba(20, 20, 20, 0.05)',
    raised: '0 1px 3px rgba(20, 20, 20, 0.14), 0 4px 12px rgba(20, 20, 20, 0.08)',
    overlay: '0 2px 8px rgba(20, 20, 20, 0.08), 0 24px 64px rgba(20, 20, 20, 0.16)',
  },
  dark: {
    soft: '0 0 0 1px rgba(255, 255, 255, 0.06), 0 8px 24px rgba(0, 0, 0, 0.35)',
    raised: '0 0 0 1px rgba(255, 255, 255, 0.10), 0 4px 12px rgba(0, 0, 0, 0.45)',
    overlay: '0 0 0 1px rgba(255, 255, 255, 0.08), 0 24px 64px rgba(0, 0, 0, 0.6)',
  },
};

/**
 * Two families, both under the SIL Open Font License 1.1:
 * - Text (`rounded`): Open Runde, for everything except large titles.
 * - Titles (`heading`): Montserrat, only from ~22 px up and at 600–800 —
 *   it is wide and looks cramped at small sizes.
 * React Native does not synthesize weights for custom fonts, so native has one family per weight.
 */
export const font = {
  web: {
    rounded: '"Open Runde", ui-rounded, "SF Pro Rounded", system-ui, sans-serif',
    heading: '"Montserrat Variable", "Montserrat", ui-sans-serif, system-ui, sans-serif',
  },
  native: {
    rounded: {
      regular: 'OpenRunde-Regular',
      medium: 'OpenRunde-Medium',
      semibold: 'OpenRunde-Semibold',
      bold: 'OpenRunde-Bold',
    },
    heading: {
      semibold: 'Montserrat-SemiBold',
      bold: 'Montserrat-Bold',
      extrabold: 'Montserrat-ExtraBold',
    },
  },
  /** Montserrat is wide: large titles are tightened slightly. */
  headingTracking: '-0.02em',
} as const;

export type FontWeight = 'regular' | 'medium' | 'semibold' | 'bold' | 'extrabold';
type TypeStyle = {
  /** px */
  size: number;
  /** px */
  lineHeight: number;
  family: 'heading' | 'rounded';
  weight: FontWeight;
  /** Only Montserrat titles are tightened (font.headingTracking). */
  tracking?: 'heading';
  /** Web only: a step smaller on a desktop (desktopMedia), where the phone sizes read large. */
  desktop?: { size: number; lineHeight: number };
};

/**
 * Where the web scale steps down: a wide screen with a mouse or a trackpad.
 * Phones and tablets keep the touch sizes, and inputs keep 16 px there, so iOS
 * doesn't zoom in when they get focus. React Native always uses the touch sizes.
 */
export const desktopMedia = '(min-width: 48rem) and (hover: hover) and (pointer: fine)';

/**
 * Semantic type scale: size and line height travel together.
 * Web: `text-display`, `text-title`… (Tailwind v4). Native: the same classes
 * (NativeWind) or the numbers for StyleSheet.
 * Coexists with Tailwind's numeric scale; the large steps match it:
 * title = 2xl, heading = xl, body = base, label = sm.
 * `family` and `weight` are each style's default (used by <Text> on native).
 * `desktop` is the web's smaller step for wide screens with a mouse (desktopMedia).
 */
export const typeScale = {
  display: { size: 34, lineHeight: 40, family: 'heading', weight: 'extrabold', tracking: 'heading' },
  title: { size: 24, lineHeight: 32, family: 'heading', weight: 'bold', tracking: 'heading' },
  heading: { size: 20, lineHeight: 28, family: 'rounded', weight: 'semibold', desktop: { size: 18, lineHeight: 26 } },
  body: { size: 16, lineHeight: 24, family: 'rounded', weight: 'medium', desktop: { size: 15, lineHeight: 22 } },
  'body-sm': { size: 15, lineHeight: 21, family: 'rounded', weight: 'medium', desktop: { size: 14, lineHeight: 20 } },
  label: { size: 14, lineHeight: 20, family: 'rounded', weight: 'semibold', desktop: { size: 13, lineHeight: 18 } },
  caption: { size: 13, lineHeight: 18, family: 'rounded', weight: 'medium', desktop: { size: 12, lineHeight: 16 } },
  /** Counters and tiny badges. Not for running text. */
  micro: { size: 11, lineHeight: 14, family: 'rounded', weight: 'semibold' },
  btn: { size: 17, lineHeight: 22, family: 'rounded', weight: 'semibold', desktop: { size: 15, lineHeight: 20 } },
} as const satisfies Record<string, TypeStyle>;
export type TypeStyleName = keyof typeof typeScale;

/** Size, line height and tracking in px for React Native StyleSheet (the family is per weight, separately). */
export function textMetrics(name: TypeStyleName) {
  const t: TypeStyle = typeScale[name];
  return {
    fontSize: t.size,
    lineHeight: t.lineHeight,
    ...(t.tracking ? { letterSpacing: Math.round(t.size * parseFloat(font.headingTracking) * 100) / 100 } : null),
  };
}

export const motion = {
  durationFast: 150,
  durationFade: 220,
  durationSpring: 600,
  /** Spring curve with ~3 % overshoot (from Plush UI) for CSS `transition`. */
  easeSpring:
    'linear(0, 0.062, 0.203, 0.372, 0.538, 0.683, 0.801, 0.89, 0.952, 0.993, 1.016, 1.028, 1.031, 1.029, 1.025, 1.02, 1.015, 1.01, 1.006, 1.004, 1.002, 1)',
  easeFade: 'cubic-bezier(0.2, 0, 0, 1)',
  /** Press scale: pills give a little, round buttons more. */
  pressScale: { pill: 0.97, icon: 0.92 },
  /** Reanimated equivalent (`withSpring`). */
  spring: { damping: 15, stiffness: 320, mass: 1 },
} as const;
