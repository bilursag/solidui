/** Joins classes, skipping falsy values. (No tailwind-merge on native: classes go in a fixed order.) */
export function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ');
}
