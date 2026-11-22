import * as React from 'react';
import { Text as RNText, type TextProps as RNTextProps } from 'react-native';
import { typeScale, type TypeStyleName } from '@bilursag/solidui-tokens';
import { cx } from './lib.js';

// One family per weight. Montserrat only ships 600–800 (titles) and Open Runde 400–700;
// a weight outside the range falls back to the closest one available.
const families = {
  rounded: {
    regular: 'font-rounded-regular',
    medium: 'font-rounded-medium',
    semibold: 'font-rounded-semibold',
    bold: 'font-rounded-bold',
    extrabold: 'font-rounded-bold',
  },
  heading: {
    regular: 'font-heading-semibold',
    medium: 'font-heading-semibold',
    semibold: 'font-heading-semibold',
    bold: 'font-heading-bold',
    extrabold: 'font-heading-extrabold',
  },
} as const;

type Weight = keyof typeof families.rounded;
type Family = keyof typeof families;

// Literal classes (NativeWind only generates classes it finds written in code).
// Size + line height come from typeScale; color goes through `tone` so two color
// classes never compete (NativeWind has no tailwind-merge: with two classes of the
// same kind, CSS order wins, not string order).
const variants = {
  display: 'text-display tracking-heading',
  title: 'text-title tracking-heading',
  heading: 'text-heading',
  body: 'text-body',
  'body-sm': 'text-body-sm',
  label: 'text-label',
  caption: 'text-caption',
  micro: 'text-micro',
  button: 'text-btn',
} as const satisfies Record<string, string>;

type Variant = keyof typeof variants;
const scaleKey = (v: Variant): TypeStyleName => (v === 'button' ? 'btn' : v);

const tones = {
  ink: 'text-ink',
  'ink-2': 'text-ink-2',
  'ink-3': 'text-ink-3',
  brand: 'text-brand-ink',
  'on-brand': 'text-on-brand',
  'on-danger': 'text-on-danger',
  danger: 'text-danger-ink',
  success: 'text-success-ink',
  warning: 'text-warning-ink',
} as const;

const mutedVariants: Variant[] = ['body-sm', 'caption'];

export type TextTone = keyof typeof tones;

export interface TextProps extends RNTextProps {
  /** A style from the type scale (tokens.typeScale). `button` = `btn`. */
  variant?: Variant;
  /** React Native does not synthesize weights for custom fonts: each weight is a family. */
  weight?: Weight;
  /** `heading` = Montserrat (large titles), `rounded` = Open Runde. Defaults per `variant`. */
  family?: Family;
  tone?: TextTone;
  /** Extra classes that are NOT color, size or font (margins, alignment…):
   *  without tailwind-merge a second size class does not reliably win. */
  className?: string;
}

/** Text with the design system's typography (Montserrat for titles, Open Runde for the rest). */
export function Text({ variant = 'body', weight, family, tone, className, ...props }: TextProps) {
  const d = typeScale[scaleKey(variant)];
  const defaultTone: TextTone = mutedVariants.includes(variant) ? 'ink-2' : 'ink';
  return (
    <RNText
      className={cx(variants[variant], families[family ?? d.family][weight ?? d.weight], tones[tone ?? defaultTone], className)}
      {...props}
    />
  );
}
