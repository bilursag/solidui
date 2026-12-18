import * as React from 'react';
import { cn } from './lib/cn.js';

export interface BrowserFrameProps extends React.HTMLAttributes<HTMLDivElement> {
  /** The address in the bar on top ("acme.com/dashboard"). Leave it out for an empty bar. */
  url?: string;
}

/**
 * A browser window around a screenshot or a live piece of UI, for heroes and
 * feature sections: three dots, the address, and the content in a rounded
 * inner panel. Decorative frame; the content inside is read as usual.
 *
 *   <BrowserFrame url="acme.com/dashboard">
 *     <img src="/dashboard.png" alt="The sales dashboard" />
 *   </BrowserFrame>
 */
export const BrowserFrame = React.forwardRef<HTMLDivElement, BrowserFrameProps>(({ url, className, children, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="browser-frame"
    className={cn('min-w-0 overflow-hidden rounded-sheet bg-surface p-2 font-rounded shadow-overlay ring-1 ring-ink/5', className)}
    {...props}
  >
    <div aria-hidden className="flex items-center gap-3 px-3 pb-2.5 pt-1.5">
      <div className="flex gap-1.5">
        <span className="size-2.5 rounded-pill bg-fill-strong" />
        <span className="size-2.5 rounded-pill bg-fill-strong" />
        <span className="size-2.5 rounded-pill bg-fill-strong" />
      </div>
      <div className="mx-auto min-w-0 max-w-xs flex-1 truncate rounded-pill bg-fill px-3 py-1 text-center text-micro font-semibold text-ink-3">
        {url ?? '\u00a0'}
      </div>
      <div className="w-10" />
    </div>
    <div className="overflow-hidden rounded-panel bg-canvas [&>img]:block [&>img]:w-full">{children}</div>
  </div>
));
BrowserFrame.displayName = 'BrowserFrame';

const widths = { sm: 'w-48', md: 'w-56', lg: 'w-64' } as const;

export interface PhoneFrameProps extends React.HTMLAttributes<HTMLDivElement> {
  /** The phone's width: sm 192, md (default) 224 or lg 256 px. Its height follows its content. */
  size?: keyof typeof widths;
}

/**
 * A phone around an app screen: a dark bezel, round corners and the camera
 * island on top. Leave 36 px at the top of the screen's content for the island.
 */
export const PhoneFrame = React.forwardRef<HTMLDivElement, PhoneFrameProps>(({ size = 'md', className, children, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="phone-frame"
    className={cn('shrink-0 rounded-[2.4rem] bg-[#0b0c0e] p-2 font-rounded shadow-overlay ring-1 ring-white/10', widths[size], className)}
    {...props}
  >
    <div className="relative flex flex-col overflow-hidden rounded-[2rem] bg-canvas text-ink [&>img]:block [&>img]:w-full">
      <span aria-hidden className="absolute left-1/2 top-2 z-10 h-4 w-16 -translate-x-1/2 rounded-pill bg-[#0b0c0e]" />
      {children}
    </div>
  </div>
));
PhoneFrame.displayName = 'PhoneFrame';
