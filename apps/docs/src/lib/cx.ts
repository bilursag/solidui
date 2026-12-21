/**
 * Joins class names, without resolving conflicts. The docs components use it
 * instead of the library's cn: tailwind-merge only knows the library's tokens,
 * so it reads the site's own sizes (text-doc-*) as colors and drops them next
 * to a text-ink class. These components never rely on a later class
 * overriding an earlier one.
 */
export function cx(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(' ');
}
