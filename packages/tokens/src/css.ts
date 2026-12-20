/**
 * Turns a theme into what each platform consumes:
 * - Web (Tailwind v4): CSS variables (`--sui-*`) + an `@theme inline` block + utilities.
 * - Native (NativeWind / Tailwind v3): "r g b" variables + a Tailwind preset.
 */
import { isHex, rgbChannels } from './color.js';
import { desktopMedia, desktopSize, font, motion, radius, size, typeScale, type ColorScheme } from './scales.js';
import { colorNames, defaultTheme, type Theme } from './theme.js';

export const CSS_PREFIX = '--sui-';

/**
 * The theme's variables for one scheme as a plain object, e.g. for a React `style` prop:
 *   <div style={themeVars(createTheme({ brand }), 'light')}>…</div>
 * Lets a page re-brand an area at runtime without generating CSS.
 */
export function themeVars(theme: Theme, scheme: ColorScheme): Record<string, string> {
  const c = theme.colors[scheme];
  const [a, b] = theme.gradients[scheme].brand;
  return {
    ...Object.fromEntries(colorNames.map((n) => [`${CSS_PREFIX}${n}`, c[n]])),
    [`${CSS_PREFIX}brand-gradient`]: `linear-gradient(135deg, ${a}, ${b})`,
    ...Object.fromEntries(Object.entries(theme.shadows[scheme]).map(([k, v]) => [`${CSS_PREFIX}shadow-${k}`, v])),
  };
}

function schemeVars(theme: Theme, scheme: ColorScheme, indent = '  ') {
  return Object.entries(themeVars(theme, scheme)).map(([k, v]) => `${indent}${k}: ${v};`).join('\n');
}

/**
 * Only the variables that change between themes: colors, gradient, shadows and fonts.
 * Import it after `@bilursag/solidui-react/styles.css` to re-brand the components.
 * `.dark` / `.light` match the classes the components already respond to.
 */
export function themeToCss(theme: Theme) {
  return `:root {
${schemeVars(theme, 'light')}
  ${CSS_PREFIX}font-rounded: ${theme.fonts.rounded};
  ${CSS_PREFIX}font-heading: ${theme.fonts.heading};
}

.dark {
${schemeVars(theme, 'dark')}
}

/* Forces the light scheme inside a dark page (side-by-side previews, for instance).
   It comes after .dark so it wins when nested. */
.light {
${schemeVars(theme, 'light')}
}
`;
}

/**
 * The type scale as variables: the touch sizes, or only the styles that step down on a desktop.
 * The text-* utilities read them, so one media query resizes every component.
 */
function typeVars(which: 'touch' | 'desktop', indent = '  ') {
  return Object.entries(typeScale)
    .flatMap(([k, t]) => {
      const m = which === 'touch' ? t : 'desktop' in t ? t.desktop : undefined;
      return m
        ? [`${indent}${CSS_PREFIX}text-${k}: ${m.size}px;`, `${indent}${CSS_PREFIX}text-${k}--line-height: ${m.lineHeight}px;`]
        : [];
    })
    .join('\n');
}

/** Control heights as variables: the touch heights, or the desktop ones. The h-control-* utilities read them. */
function sizeVars(which: 'touch' | 'desktop', indent = '  ') {
  return Object.entries(which === 'touch' ? size : desktopSize)
    .map(([k, v]) => `${indent}${CSS_PREFIX}${k}: ${v}px;`)
    .join('\n');
}

/** The complete Tailwind v4 stylesheet: theme variables + @theme + utilities. */
export function webCss(theme: Theme = defaultTheme) {
  return `${themeToCss(theme).replace(
    ':root {\n',
    `:root {
  ${CSS_PREFIX}tracking-heading: ${font.headingTracking};
  ${CSS_PREFIX}ease-spring: ${motion.easeSpring};
  ${CSS_PREFIX}ease-fade: ${motion.easeFade};
  ${CSS_PREFIX}dur-fast: ${motion.durationFast}ms;
  ${CSS_PREFIX}dur-fade: ${motion.durationFade}ms;
  ${CSS_PREFIX}dur-spring: ${motion.durationSpring}ms;
  ${CSS_PREFIX}press-pill: ${motion.pressScale.pill};
  ${CSS_PREFIX}press-icon: ${motion.pressScale.icon};
${Object.entries(radius).map(([k, v]) => `  ${CSS_PREFIX}radius-${k}: ${v}px;`).join('\n')}
${typeVars('touch')}
${sizeVars('touch')}
`,
  )}
/* A step smaller on a desktop, text and control heights: a wide screen with a mouse or a trackpad. */
@media ${desktopMedia} {
  :root {
${typeVars('desktop', '    ')}
${sizeVars('desktop', '    ')}
  }
}
@media (prefers-reduced-motion: reduce) {
  :root { ${CSS_PREFIX}dur-spring: 0ms; ${CSS_PREFIX}dur-fade: 0ms; ${CSS_PREFIX}dur-fast: 0ms; }
}

@theme inline {
${colorNames.map((n) => `  --color-${n}: var(${CSS_PREFIX}${n});`).join('\n')}
${Object.keys(radius).map((k) => `  --radius-${k}: var(${CSS_PREFIX}radius-${k});`).join('\n')}
${Object.keys(size).map((k) => `  --spacing-${k}: var(${CSS_PREFIX}${k});`).join('\n')}
  --shadow-soft: var(${CSS_PREFIX}shadow-soft);
  --shadow-raised: var(${CSS_PREFIX}shadow-raised);
  --shadow-overlay: var(${CSS_PREFIX}shadow-overlay);
  --font-rounded: var(${CSS_PREFIX}font-rounded);
  --font-heading: var(${CSS_PREFIX}font-heading);
  --tracking-heading: var(${CSS_PREFIX}tracking-heading);
${Object.entries(typeScale)
  .map(([k, t]) =>
    [
      `  --text-${k}: var(${CSS_PREFIX}text-${k});`,
      `  --text-${k}--line-height: var(${CSS_PREFIX}text-${k}--line-height);`,
      'tracking' in t ? `  --text-${k}--letter-spacing: var(${CSS_PREFIX}tracking-heading);` : '',
    ].filter(Boolean).join('\n'),
  )
  .join('\n')}
  --ease-spring: var(${CSS_PREFIX}ease-spring);
  --ease-fade: var(${CSS_PREFIX}ease-fade);
}

@utility bg-brand-gradient {
  background-image: var(${CSS_PREFIX}brand-gradient);
}

@utility focus-ring {
  outline: 2px solid var(${CSS_PREFIX}focus);
  outline-offset: 2px;
}

@utility press-spring {
  transition:
    scale var(${CSS_PREFIX}dur-spring) var(${CSS_PREFIX}ease-spring),
    background-color var(${CSS_PREFIX}dur-fast) var(${CSS_PREFIX}ease-fade),
    box-shadow var(${CSS_PREFIX}dur-fast) var(${CSS_PREFIX}ease-fade),
    color var(${CSS_PREFIX}dur-fast) var(${CSS_PREFIX}ease-fade),
    opacity var(${CSS_PREFIX}dur-fade) var(${CSS_PREFIX}ease-fade);
}
`;
}

/**
 * Variables for NativeWind's `vars()`: `{ '--sui-brand': '75 72 224', … }`.
 * Only hex colors: NativeWind needs RGB channels for opacity modifiers (bg-brand/50).
 */
export function nativeVars(theme: Theme, scheme: ColorScheme): Record<string, string> {
  const c = theme.colors[scheme];
  return Object.fromEntries(colorNames.filter((n) => isHex(c[n])).map((n) => [`${CSS_PREFIX}${n}`, rgbChannels(c[n])]));
}

/** Tailwind v3 preset for NativeWind: colors → variables, radii, heights, fonts and the type scale. */
export function tailwindPreset() {
  const c = defaultTheme.colors.light;
  return {
    theme: {
      extend: {
        colors: Object.fromEntries(
          colorNames.filter((n) => isHex(c[n])).map((n) => [n, `rgb(var(${CSS_PREFIX}${n}) / <alpha-value>)`]),
        ),
        borderRadius: Object.fromEntries(Object.entries(radius).map(([k, v]) => [k, `${v}px`])),
        spacing: Object.fromEntries(Object.entries(size).map(([k, v]) => [k, `${v}px`])),
        fontFamily: {
          rounded: [font.native.rounded.medium],
          ...Object.fromEntries(Object.entries(font.native.rounded).map(([w, f]) => [`rounded-${w}`, [f]])),
          heading: [font.native.heading.bold],
          ...Object.fromEntries(Object.entries(font.native.heading).map(([w, f]) => [`heading-${w}`, [f]])),
        },
        letterSpacing: { heading: font.headingTracking },
        // Size + line height in px. Title tracking goes through the
        // tracking-heading class (in <Text>), not here.
        fontSize: Object.fromEntries(
          Object.entries(typeScale).map(([k, t]) => [k, [`${t.size}px`, { lineHeight: `${t.lineHeight}px` }]]),
        ),
      },
    },
  };
}
