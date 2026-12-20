import * as React from 'react';
import { cn } from './lib/cn.js';

/* Toolbar glyphs, drawn on a 16 px grid with a 1.5 px stroke. Decorative. */
function Glyph({ d, className }: { d: string; className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden className={cn('size-3.5 shrink-0', className)}>
      <path d={d} />
    </svg>
  );
}
const glyphs = {
  sidebar: 'M3 3.5h10a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1ZM6.5 3.5v9',
  back: 'M10 3.5 5.5 8l4.5 4.5',
  forward: 'M6 3.5 10.5 8 6 12.5',
  lock: 'M5 7V5.5a3 3 0 0 1 6 0V7M4.5 7h7a.5.5 0 0 1 .5.5v4a.5.5 0 0 1-.5.5h-7a.5.5 0 0 1-.5-.5v-4a.5.5 0 0 1 .5-.5Z',
  reload: 'M12.5 8a4.5 4.5 0 1 1-1.3-3.2M12.5 2.5v2.5H10',
  share: 'M8 2v8M5 5l3-3 3 3M4.5 8H4a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1h-.5',
  plus: 'M8 3v10M3 8h10',
  tabs: 'M5 5V3.5a1 1 0 0 1 1-1h6.5a1 1 0 0 1 1 1V10a1 1 0 0 1-1 1H11M3.5 5H10a1 1 0 0 1 1 1v6.5a1 1 0 0 1-1 1H3.5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z',
} as const;

export interface BrowserFrameProps extends React.HTMLAttributes<HTMLDivElement> {
  /** The address in the bar on top ("acme.com/dashboard"). Leave it out for an empty bar. */
  url?: string;
}

/**
 * A browser window around a screenshot or a live piece of UI, for heroes and
 * feature sections, after Safari's compact toolbar: window controls, the
 * address field centered with its lock and, when the frame is wide enough, the
 * sidebar, back and forward, share, new tab and tab overview buttons. A
 * hairline border and a long, soft shadow. Decorative frame; the content inside
 * is read as usual.
 *
 *   <BrowserFrame url="acme.com/dashboard">
 *     <img src="/dashboard.png" alt="The sales dashboard" />
 *   </BrowserFrame>
 */
export const BrowserFrame = React.forwardRef<HTMLDivElement, BrowserFrameProps>(({ url, className, children, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="browser-frame"
    className={cn(
      'sui-marketing @container/browser min-w-0 overflow-hidden rounded-mk-lg border border-mk-line-strong bg-surface font-marketing shadow-mk-lg',
      className,
    )}
    {...props}
  >
    <div
      aria-hidden
      data-slot="browser-toolbar"
      className="grid h-10 grid-cols-[1fr_minmax(0,24rem)_1fr] items-center gap-3 border-b border-mk-line bg-mk-subtle px-3.5 text-ink-3"
    >
      <div className="flex items-center gap-4">
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-mk-line-strong" />
          <span className="size-2.5 rounded-full bg-mk-line-strong" />
          <span className="size-2.5 rounded-full bg-mk-line-strong" />
        </div>
        <div className="hidden items-center gap-3 @xl/browser:flex">
          <Glyph d={glyphs.sidebar} />
          <span className="flex items-center gap-2">
            <Glyph d={glyphs.back} />
            <Glyph d={glyphs.forward} className="opacity-50" />
          </span>
        </div>
      </div>
      <div className="flex h-6 min-w-0 items-center gap-1.5 rounded-mk-sm border border-mk-line bg-canvas px-2 text-[0.6875rem] leading-4 text-ink-2">
        <span className="flex min-w-0 flex-1 items-center justify-center gap-1">
          {url && <Glyph d={glyphs.lock} className="size-3 text-ink-3" />}
          <span className="truncate">{url ?? '\u00a0'}</span>
        </span>
        <Glyph d={glyphs.reload} className="hidden size-3 text-ink-3 @md/browser:block" />
      </div>
      <div className="flex items-center justify-end gap-3">
        <span className="hidden items-center gap-3 @xl/browser:flex">
          <Glyph d={glyphs.share} />
          <Glyph d={glyphs.plus} />
          <Glyph d={glyphs.tabs} />
        </span>
      </div>
    </div>
    <div data-slot="browser-content" className="overflow-hidden bg-canvas [&>img]:block [&>img]:w-full">
      {children}
    </div>
  </div>
));
BrowserFrame.displayName = 'BrowserFrame';

const widths = { sm: 'w-48', md: 'w-56', lg: 'w-64' } as const;

export interface PhoneFrameProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * The phone's width: sm 192, md (default) 224 or lg 256 px. The height is
   * always 2.06 times the width; another width set with className keeps the
   * same proportions.
   */
  size?: keyof typeof widths;
}

/*
 * Geometry, in percent of the phone's width (cqw: the frame is its own size
 * container), so every part scales with it. Taken from the published size of
 * a 6.1" phone with a 9 : 19.5 screen (70.6 × 146.6 mm, 393 × 852 pt):
 *
 *   body           1 : 2.06, corner 17.3
 *   titanium band  0.9 wide
 *   screen         inset 4.57 on every side → 90.86 × 196.86 (9 : 19.5), corner 12.7
 *   island         29.1 × 8.55, 2.54 below the screen's top edge
 *   home indicator 31 × 1.2, 1.85 above the screen's bottom edge
 *   safe areas     top 13.64 (59 pt), bottom 7.86 (34 pt)
 *   buttons        action, volume up and down on the left; side button on the right
 */

/**
 * A phone around an app screen, with the proportions of a current phone: a
 * 1 : 2.06 body with a thin titanium band, side buttons, a black bezel, a
 * 9 : 19.5 screen, the Dynamic Island and the home indicator. The size comes
 * from the width alone (set a width, never a height), so the phone keeps its
 * shape whatever the screen shows and wherever it sits:
 * content longer than the screen is cut off and shorter content leaves the
 * screen's background below it. An image fills the screen from the top.
 *
 * As on iOS, the screen runs under the island and the indicator. Keep content
 * clear of them with the safe areas, which the screen sets as lengths:
 * `pt-(--sui-phone-safe-top)` and `pb-(--sui-phone-safe-bottom)`. The screen
 * is a flex column of fixed height, so `h-full`, `flex-1` and `mt-auto` work
 * inside it.
 *
 *   <PhoneFrame size="lg">
 *     <div className="flex h-full flex-col pt-(--sui-phone-safe-top) pb-(--sui-phone-safe-bottom)">…</div>
 *   </PhoneFrame>
 */
export const PhoneFrame = React.forwardRef<HTMLDivElement, PhoneFrameProps>(({ size = 'md', className, children, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="phone-frame"
    className={cn('sui-marketing @container relative isolate h-fit shrink-0 font-marketing', widths[size], className)}
    {...props}
  >
    {/* The height: 206 % of the width. A spacer rather than aspect-ratio with a
        fit-content height, so a taller sibling in a flex row cannot stretch it. */}
    <span aria-hidden className="block pt-[206%]" />
    {/* Buttons, behind the body so only their outer edge shows. */}
    <span aria-hidden className="absolute -inset-x-[0.7cqw] inset-y-0 -z-10">
      <span className="absolute left-0 top-[16.5%] h-[3.6%] w-[2cqw] rounded-l-[0.8cqw] bg-[linear-gradient(90deg,#5c5f66,#2a2c31)]" />
      <span className="absolute left-0 top-[23.5%] h-[7%] w-[2cqw] rounded-l-[0.8cqw] bg-[linear-gradient(90deg,#5c5f66,#2a2c31)]" />
      <span className="absolute left-0 top-[32.5%] h-[7%] w-[2cqw] rounded-l-[0.8cqw] bg-[linear-gradient(90deg,#5c5f66,#2a2c31)]" />
      <span className="absolute right-0 top-[26%] h-[10.5%] w-[2cqw] rounded-r-[0.8cqw] bg-[linear-gradient(270deg,#5c5f66,#2a2c31)]" />
    </span>
    {/* Body: a titanium band with light catching its edge. */}
    <span
      aria-hidden
      className="absolute inset-0 rounded-[17.3cqw] bg-[linear-gradient(140deg,#62656c_0%,#2d2f34_16%,#1c1d21_48%,#2d2f34_84%,#585b62_100%)] shadow-mk-lg"
    />
    <span aria-hidden className="absolute inset-0 rounded-[17.3cqw] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.1),inset_0_1px_0_rgb(255_255_255/0.22)]" />
    {/* Bezel. */}
    <span aria-hidden className="absolute inset-[0.9cqw] rounded-[16.4cqw] bg-[#050506]" />
    {/* Screen. */}
    <div
      data-slot="phone-screen"
      className="absolute inset-[4.57cqw] flex flex-col overflow-hidden rounded-[12.7cqw] bg-canvas text-ink [--sui-phone-safe-bottom:7.86cqw] [--sui-phone-safe-top:13.64cqw] [&>img]:size-full [&>img]:object-cover [&>img]:object-top"
    >
      {children}
    </div>
    {/* Dynamic Island, with the camera at its right end. */}
    <span aria-hidden className="absolute left-1/2 top-[7.11cqw] z-10 h-[8.55cqw] w-[29.1cqw] -translate-x-1/2 rounded-full bg-black">
      <span className="absolute right-[2.4cqw] top-1/2 size-[3.6cqw] -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_35%_35%,#3b4a63_0%,#141a26_45%,#05070b_75%)]" />
    </span>
    {/* Home indicator: dark over a light screen, light over a dark one. */}
    <span aria-hidden className="absolute bottom-[6.42cqw] left-1/2 z-10 h-[1.2cqw] w-[31cqw] -translate-x-1/2 rounded-full bg-white opacity-90 mix-blend-difference" />
  </div>
));
PhoneFrame.displayName = 'PhoneFrame';
