import * as React from 'react';
import { cn } from './lib/cn.js';

/**
 * How something works in a few numbered steps: side by side from 768 px, one
 * under another on phones. Each step hangs from a hairline with a short brand
 * segment at its start, its icon and its number (01, 02…) on top. An ordered
 * list; the numbers come from a CSS counter.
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
      className={cn(
        'sui-marketing relative grid gap-10 font-marketing [counter-reset:sui-step] md:grid-cols-(--sui-steps) md:gap-8 lg:gap-10',
        className,
      )}
      style={{ '--sui-steps': `repeat(${Math.max(count, 1)}, minmax(0, 1fr))`, ...style } as React.CSSProperties}
      {...props}
    >
      {children}
    </ol>
  );
});
Steps.displayName = 'Steps';

export interface StepProps extends Omit<React.LiHTMLAttributes<HTMLLIElement>, 'title'> {
  /** The icon, small, in a hairline square; the step's number sits across from it. */
  icon: React.ReactNode;
  title: React.ReactNode;
}

/** One step: a hairline with a brand segment, the icon and the number, a title, and the children as its description. */
export const Step = React.forwardRef<HTMLLIElement, StepProps>(({ icon, title, className, children, ...props }, ref) => (
  <li
    ref={ref}
    data-slot="step"
    className={cn(
      'relative flex flex-col gap-3 border-t border-mk-line pt-6 [counter-increment:sui-step]',
      'before:absolute before:-top-px before:left-0 before:h-px before:w-10 before:bg-brand',
      className,
    )}
    {...props}
  >
    <div aria-hidden className="mb-2 flex items-center justify-between gap-3">
      <span className="flex size-8 items-center justify-center rounded-mk-md border border-mk-line bg-surface text-brand-ink shadow-mk-xs [&_svg:not([class*=size-])]:size-4 [&_svg]:stroke-[1.75]">
        {icon}
      </span>
      <span className="text-[0.8125rem] font-medium tabular-nums text-ink-2 before:content-[counter(sui-step,decimal-leading-zero)]" />
    </div>
    <h3 className="text-mk-title">{title}</h3>
    {children && <p className="max-w-sm text-pretty text-mk-body text-ink-2">{children}</p>}
  </li>
));
Step.displayName = 'Step';
