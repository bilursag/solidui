/**
 * Shared look of Checkbox and RadioGroupItem: a real <input> with appearance-none
 * is the box (so forms, labels, required and arrow keys work natively) and the
 * mark sits on top of it in the same grid cell.
 * Classes are written out in full: Tailwind only generates classes it finds as literal text.
 */

/** Box 20 or 24 px; checkmark and radio dot sizes. */
export const controlSizes = {
  sm: '[--ctl:20px] [--ctl-mark:14px] [--ctl-dot:8px]',
  md: '[--ctl:24px] [--ctl-mark:16px] [--ctl-dot:10px]',
} as const;

export type ControlSize = keyof typeof controlSizes;

/** The wrapper gives on the spring while pressed and dims everything when disabled. */
export const controlWrapper = [
  'relative inline-grid size-(--ctl) shrink-0 place-items-center align-middle',
  'press-spring [&:not(:has(:disabled)):active]:scale-[var(--sui-press-icon)] has-disabled:opacity-45',
].join(' ');

/** The box: a 2 px ink-3 border (3:1 against every surface) on the surface color; filled with the brand once on. */
const box = [
  'peer col-start-1 row-start-1 m-0 size-full cursor-pointer appearance-none border-2 border-ink-3 bg-surface',
  'transition-colors duration-(--sui-dur-fast) ease-fade',
  'checked:border-brand checked:bg-brand checked:hover:border-brand-hover checked:hover:bg-brand-hover',
  'focus-visible:focus-ring disabled:cursor-not-allowed',
].join(' ');

export const checkboxInput = [
  box,
  'rounded-check',
  'not-aria-invalid:not-checked:not-indeterminate:hover:border-ink-2',
  'aria-invalid:not-checked:not-indeterminate:border-danger',
  'indeterminate:border-brand indeterminate:bg-brand indeterminate:hover:border-brand-hover indeterminate:hover:bg-brand-hover',
].join(' ');

export const radioInput = [
  box,
  'rounded-pill',
  'not-aria-invalid:not-checked:hover:border-ink-2',
  'aria-invalid:not-checked:border-danger',
].join(' ');
