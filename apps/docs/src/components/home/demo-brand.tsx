'use client';

import * as React from 'react';
import { cn } from '@bilursag/solidui-react';
import { createTheme, DEFAULT_BRAND, defaultTheme, type Theme } from '@bilursag/solidui-tokens';

/** The demos' brand colors. Graphite is SolidUI's own default. */
export const brands = [
  { name: 'Graphite', value: DEFAULT_BRAND },
  { name: 'Blue', value: '#0053cc' },
  { name: 'Emerald', value: '#0a7d5a' },
  { name: 'Violet', value: '#7c3aed' },
  { name: 'Rose', value: '#e11d48' },
  { name: 'Amber', value: '#f59e0b' },
] as const;

// The presets' themes are made once; a custom color gets its own.
const presetThemes = new Map<string, Theme>(
  brands.map((b) => [b.value, b.value === DEFAULT_BRAND ? defaultTheme : createTheme({ brand: b.value })]),
);

/** The theme for a brand color (a normalized #rrggbb), as the theme builder would make it. */
export const themeOf = (brand: string) => presetThemes.get(brand) ?? createTheme({ brand });

/** The preset with this color, or undefined for a custom color. */
export const presetOf = (brand: string) => brands.find((b) => b.value === brand);

interface DemoBrand {
  /** The chosen color, a normalized #rrggbb: a preset's or a custom one. */
  brand: string;
  setBrand: (brand: string) => void;
  /**
   * The theme made from it. It follows `brand` at a lower priority, so the
   * controls stay quick while the demos repaint (dragging the color picker).
   */
  theme: Theme;
}

const DemoBrandContext = React.createContext<DemoBrand | null>(null);

/**
 * The brand the homepage demos are painted with: the hero's product demo, the
 * component showcase and the theme preview share it, so picking a color in one
 * recolors all three. The page itself keeps SolidUI's neutral brand.
 */
export function DemoBrandProvider({ children }: { children: React.ReactNode }) {
  const [brand, setBrand] = React.useState<string>(DEFAULT_BRAND);
  const painted = React.useDeferredValue(brand);
  const theme = React.useMemo(() => themeOf(painted), [painted]);
  const value = React.useMemo(() => ({ brand, setBrand, theme }), [brand, theme]);
  return <DemoBrandContext.Provider value={value}>{children}</DemoBrandContext.Provider>;
}

export function useDemoBrand() {
  const context = React.useContext(DemoBrandContext);
  if (!context) throw new Error('useDemoBrand must be used inside <DemoBrandProvider>');
  return context;
}

const swatch =
  'size-4.5 rounded-full shadow-[inset_0_0_0_1px_rgb(0_0_0/0.12)] transition-[box-shadow,scale,background-color] duration-(--sui-dur-fast) ease-mk motion-reduce:transition-none';
const swatchChecked = 'shadow-[0_0_0_2px_var(--sui-canvas),0_0_0_3.5px_var(--sui-ink)]';

/**
 * The brand picker: real radio inputs (Tab enters once, the arrow keys move),
 * drawn as swatches in each theme's own brand color for the page's scheme.
 * A custom color (from the theme preview's hex field) checks no preset: the
 * label says Custom and a seventh swatch shows the color.
 * Each picker on the page needs its own `name`.
 */
export function BrandPicker({ name, scheme, className }: { name: string; scheme: 'light' | 'dark'; className?: string }) {
  const { brand, setBrand, theme } = useDemoBrand();
  const preset = presetOf(brand);
  return (
    <fieldset className={cn('flex shrink-0 items-center gap-3', className)}>
      <legend className="sr-only">Brand color of the demos</legend>
      <span aria-hidden className="whitespace-nowrap text-mk-small text-ink-2">
        Brand <span className="text-ink">{preset ? preset.name : 'Custom'}</span>
      </span>
      <div className="flex items-center gap-1">
        {brands.map((b) => (
          <label key={b.name} className="relative flex size-7 cursor-pointer items-center justify-center rounded-full">
            <input
              type="radio"
              name={name}
              value={b.value}
              checked={brand === b.value}
              onChange={() => setBrand(b.value)}
              aria-label={b.name}
              className="peer sr-only"
            />
            <span
              aria-hidden
              className={cn(
                swatch,
                'peer-hover:scale-110 peer-checked:shadow-[0_0_0_2px_var(--sui-canvas),0_0_0_3.5px_var(--sui-ink)] peer-focus-visible:shadow-[0_0_0_2px_var(--sui-canvas),0_0_0_4px_var(--sui-focus)]',
              )}
              style={{ background: themeOf(b.value).colors[scheme].brand }}
            />
          </label>
        ))}
        {/* The custom color, shown as chosen. Not a radio: it is set in the hex field. */}
        {!preset && (
          <span role="img" aria-label={`Custom, ${brand.toUpperCase()}`} title={brand.toUpperCase()} className="flex size-7 items-center justify-center">
            <span className={cn(swatch, swatchChecked)} style={{ background: theme.colors[scheme].brand }} />
          </span>
        )}
      </div>
    </fieldset>
  );
}
