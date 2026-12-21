import * as React from 'react';
import { ONLY_ATTRIBUTE, bootScript, hashScript, type Platform } from '@/lib/platform';

/*
 * Server pieces of the platform choice (lib/platform.ts). The scripts run as
 * the HTML is parsed, so the right platform shows on the first paint; on client
 * navigation React does not run them and PlatformSync takes over.
 */

/** Before the page's content: ?platform=, the remembered choice, or React. */
export function PlatformBootScript() {
  return <script dangerouslySetInnerHTML={{ __html: bootScript }} />;
}

/** After the page's content: a #hash inside one platform's content selects it. */
export function PlatformHashScript() {
  return <script dangerouslySetInnerHTML={{ __html: hashScript }} />;
}

/** Content for one platform; hidden by CSS while the other is selected. */
export function PlatformOnly({
  platform, as: Tag = 'div', className, children, ...rest
}: { platform: Platform; as?: 'div' | 'section' | 'span'; className?: string; children: React.ReactNode } & React.HTMLAttributes<HTMLElement>) {
  return (
    <Tag {...{ [ONLY_ATTRIBUTE]: platform }} className={className} {...rest}>
      {children}
    </Tag>
  );
}
