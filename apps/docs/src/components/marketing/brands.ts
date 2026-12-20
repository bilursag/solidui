import { DEFAULT_BRAND } from '@bilursag/solidui-tokens';

/** The brands the marketing previews and the landing example can switch between. */
export const brands = {
  blue: { label: 'Blue', swatch: '#0053cc', brand: { light: '#0053cc', dark: '#1f6bff' } },
  ink: { label: 'SolidUI', swatch: DEFAULT_BRAND, brand: DEFAULT_BRAND },
  violet: { label: 'Violet', swatch: '#7c3aed', brand: '#7c3aed' },
} as const;

export type BrandKey = keyof typeof brands;
export const brandKeys = Object.keys(brands) as BrandKey[];
export const isBrandKey = (v: unknown): v is BrandKey => typeof v === 'string' && v in brands;
