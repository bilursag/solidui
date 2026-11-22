import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';
import { radius, size, typeScale } from '@bilursag/solidui-tokens';

// tailwind-merge has to know the theme's own names; otherwise it mistakes
// `text-btn` (a size) for a color and drops `text-on-brand`, for instance.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      radius: Object.keys(radius),
      shadow: ['soft', 'raised', 'overlay'],
      spacing: Object.keys(size),
      text: Object.keys(typeScale),
      font: ['rounded', 'heading'],
      tracking: ['heading'],
    },
  },
});

/** Joins classes and resolves Tailwind conflicts (the last one wins), aware of SolidUI's tokens. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
