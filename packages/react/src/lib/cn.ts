import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';
import { radius, size, typeScale } from '@bilursag/solidui-tokens';

// The Marketing tokens (no-fonts.css): text-mk-*, rounded-mk-*, shadow-mk-*.
const marketingText = ['mk-display', 'mk-h1', 'mk-h2', 'mk-h3', 'mk-title', 'mk-lead', 'mk-body', 'mk-small', 'mk-eyebrow'];
const marketingRadius = ['mk-sm', 'mk-md', 'mk-lg', 'mk-xl'];
const marketingShadow = ['mk-xs', 'mk-sm', 'mk-lg'];

// tailwind-merge has to know the theme's own names; otherwise it mistakes
// `text-btn` (a size) for a color and drops `text-on-brand`, for instance.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      radius: [...Object.keys(radius), ...marketingRadius],
      shadow: ['soft', 'raised', 'overlay', ...marketingShadow],
      spacing: Object.keys(size),
      text: [...Object.keys(typeScale), ...marketingText],
      font: ['rounded', 'heading', 'marketing'],
      tracking: ['heading'],
    },
  },
});

/** Joins classes and resolves Tailwind conflicts (the last one wins), aware of SolidUI's tokens. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
