import type * as React from 'react';

/**
 * For a drawer of links: a plain click on a link inside calls `close`. Client-side
 * routers change the page without a reload, so the drawer would otherwise stay open.
 * Clicks with a modifier (open in a new tab) and disabled links are left alone.
 */
export function closeOnLinkClick(e: React.MouseEvent<HTMLElement>, close: () => void) {
  if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const link = (e.target as Element).closest('a[href]');
  if (link && e.currentTarget.contains(link) && link.getAttribute('aria-disabled') !== 'true') close();
}
