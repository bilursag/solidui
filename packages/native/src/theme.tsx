import * as React from 'react';
import { View, type ViewProps } from 'react-native';
import { vars } from 'nativewind';
import { defaultTheme, nativeVars, type ColorScheme, type Palette, type Theme } from '@bilursag/solidui-tokens';

export type ThemeValue = {
  scheme: ColorScheme;
  theme: Theme;
  colors: Palette;
  shadows: Theme['shadows'][ColorScheme];
  gradients: Theme['gradients'][ColorScheme];
};

const valueFor = (theme: Theme, scheme: ColorScheme): ThemeValue => ({
  scheme,
  theme,
  colors: theme.colors[scheme],
  shadows: theme.shadows[scheme],
  gradients: theme.gradients[scheme],
});

const ThemeContext = React.createContext<ThemeValue>(valueFor(defaultTheme, 'light'));

const varsCache = new WeakMap<Theme, Record<ColorScheme, ReturnType<typeof vars>>>();
function schemeVars(theme: Theme, scheme: ColorScheme) {
  let entry = varsCache.get(theme);
  if (!entry) {
    entry = { light: vars(nativeVars(theme, 'light')), dark: vars(nativeVars(theme, 'dark')) };
    varsCache.set(theme, entry);
  }
  return entry[scheme];
}

export interface ThemeProviderProps extends ViewProps {
  /** Active scheme. Your app decides (system setting, saved preference…). */
  scheme: ColorScheme;
  /** A theme from `createTheme({ brand })`. Defaults to SolidUI's. Create it once, outside render. */
  theme?: Theme;
}

/**
 * Sets the color variables (--sui-*) for everything inside, so classes such as
 * `bg-surface` or `text-ink` switch between light and dark live.
 * Wrap your app (or the part that uses @bilursag/solidui-native) with it. Providers can
 * be nested to show a different scheme or theme in one area.
 */
export function ThemeProvider({ scheme, theme = defaultTheme, style, children, ...props }: ThemeProviderProps) {
  const value = React.useMemo(() => valueFor(theme, scheme), [theme, scheme]);
  return (
    <ThemeContext.Provider value={value}>
      <View style={[{ flex: 1 }, schemeVars(theme, scheme), style]} {...props}>
        {children}
      </View>
    </ThemeContext.Provider>
  );
}

/** Theme values in JS, for what classes cannot express (shadows, icon colors, spinners). */
export function useTheme() {
  return React.useContext(ThemeContext);
}
