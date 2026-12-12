'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { docsPages } from '@/lib/docs-nav';

/**
 * The docs used to be one page with a section per anchor (/docs#select). Those
 * links now open the section's own page (/docs/select).
 */
export function LegacyHashRedirect() {
  const router = useRouter();
  React.useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (docsPages.some((p) => p.slug === id)) router.replace(`/docs/${id}`);
  }, [router]);
  return null;
}
