import { Platform } from 'react-native';

/** Joins classes, skipping falsy values. (No tailwind-merge on native: classes go in a fixed order.) */
export function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ');
}

/*
 * Accessibility state goes in aria-* props, never accessibilityState: React Native reads
 * both, but React Native Web only turns aria-* into DOM attributes. Where ARIA on the web
 * wants a different attribute than the one React Native reads, these helpers pick it.
 */
const web = Platform.OS === 'web';

/**
 * The current page among links (NavItem, Pagination, BreadcrumbPage): announced as
 * selected on iOS and Android, aria-current="page" on the web, where a link can't be
 * aria-selected.
 */
export function currentPageProps(current: boolean) {
  return (web ? { 'aria-current': current ? 'page' : undefined } : { 'aria-selected': current }) as {
    'aria-selected'?: boolean;
  };
}

/**
 * The chosen one of a few buttons (a calendar day, a select option): announced as
 * selected on iOS and Android, aria-pressed on the web, where a button can't be
 * aria-selected.
 */
export function pickedProps(picked: boolean) {
  return (web ? { 'aria-pressed': picked } : { 'aria-selected': picked }) as { 'aria-selected'?: boolean };
}

/**
 * A button that stays on or off (Toggle): a toggle button, checked or not, on iOS and
 * Android; a button with aria-pressed on the web, where ARIA has no toggle-button role.
 */
export function toggleProps(on: boolean) {
  return (
    web ? { accessibilityRole: 'button', 'aria-pressed': on } : { accessibilityRole: 'togglebutton', 'aria-checked': on }
  ) as { accessibilityRole: 'button' | 'togglebutton'; 'aria-checked'?: boolean };
}
