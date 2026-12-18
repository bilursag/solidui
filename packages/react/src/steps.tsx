import * as React from 'react';
import { cn } from './lib/cn.js';

/**
 * How something works in a few numbered steps, side by side from 768 px with a
 * line joining them, one under another on phones. An ordered list; each Step
 * shows its number on its icon.
 *
 *   <Steps>
 *     <Step icon={<CalendarPlus />} title="Create your event">Date, venue and ticket types.</Step>
 *     <Step icon={<Ticket />} title="Sell online">Buyers get their QR at once.</Step>
 *     <Step icon={<QrCode />} title="Scan at the door">Your staff checks tickets on their phones.</Step>
 *   </Steps>
 */
export const Steps = React.forwardRef<HTMLOListElement, React.OlHTMLAttributes<HTMLOListElement>>(({ className, style, children, ...props }, ref) => {
  const count = React.Children.toArray(children).filter(React.isValidElement).length;
  return (
    <ol
      ref={ref}
      data-slot="steps"
      className={cn('relative grid gap-10 font-rounded [counter-reset:sui-step] md:grid-cols-(--sui-steps) md:gap-4', className)}
      style={{ '--sui-steps': `repeat(${Math.max(count, 1)}, minmax(0, 1fr))`, ...style } as React.CSSProperties}
      {...props}
    >
      {/* The line between the first icon's center and the last one's, behind them. */}
      <li
        aria-hidden
        role="presentation"
        className="pointer-events-none absolute top-7 hidden h-px bg-[linear-gradient(90deg,transparent,var(--sui-line)_12%,var(--sui-line)_88%,transparent)] md:block"
        style={{ left: `calc(100% / ${2 * Math.max(count, 1)})`, right: `calc(100% / ${2 * Math.max(count, 1)})` }}
      />
      {children}
    </ol>
  );
});
Steps.displayName = 'Steps';

export interface StepProps extends Omit<React.LiHTMLAttributes<HTMLLIElement>, 'title'> {
  /** The icon in the circle; its number goes on its corner. */
  icon: React.ReactNode;
  title: React.ReactNode;
}

/** One step: an icon in a raised circle with its number, a title, and the children as its description. */
export const Step = React.forwardRef<HTMLLIElement, StepProps>(({ icon, title, className, children, ...props }, ref) => (
  <li
    ref={ref}
    data-slot="step"
    className={cn('relative flex flex-col items-center gap-4 px-4 text-center [counter-increment:sui-step]', className)}
    {...props}
  >
    <span className="relative flex size-14 items-center justify-center rounded-pill bg-surface text-brand-ink shadow-raised [&_svg:not([class*=size-])]:size-6">
      <span aria-hidden className="contents">{icon}</span>
      <span
        aria-hidden
        className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-pill bg-brand text-micro font-bold text-on-brand before:content-[counter(sui-step)]"
      />
    </span>
    <h3 className="font-heading text-lg font-bold tracking-tight">{title}</h3>
    {children && <p className="max-w-xs text-pretty text-body-sm font-medium leading-relaxed text-ink-2">{children}</p>}
  </li>
));
Step.displayName = 'Step';
