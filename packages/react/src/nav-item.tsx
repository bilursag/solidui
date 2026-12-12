import * as React from 'react';
import { Slot, Slottable } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from './lib/cn.js';

/**
 * A link in a navigation: an icon, the label and an optional count. The current
 * page sits on the gray fill in semibold and is marked aria-current="page".
 * Put them in a <nav>, in a row for a navbar (size="sm") or a column for a sidebar.
 *
 *   <nav aria-label="Main" className="flex flex-col gap-1">
 *     <NavItem asChild active={pathname === '/inbox'} leading={<Inbox />} badge={3}>
 *       <Link href="/inbox">Inbox</Link>
 *     </NavItem>
 *   </nav>
 */
export const navItemVariants = cva(
  [
    'group/nav relative flex shrink-0 cursor-pointer select-none items-center gap-2.5 whitespace-nowrap font-rounded font-medium',
    'text-ink-2 outline-none transition-colors duration-(--sui-dur-fast)',
    'hover:bg-fill hover:text-ink active:bg-fill-press',
    'aria-[current=page]:bg-fill aria-[current=page]:font-semibold aria-[current=page]:text-ink aria-[current=page]:hover:bg-fill-strong',
    'focus-visible:focus-ring',
    'aria-disabled:pointer-events-none aria-disabled:opacity-45',
    '[&_svg]:pointer-events-none [&_svg]:shrink-0',
  ],
  {
    variants: {
      size: {
        sm: 'h-control-xs px-3 text-label [&_svg:not([class*=size-])]:size-4',
        md: 'min-h-11 px-3 py-2 text-body [&_svg:not([class*=size-])]:size-5',
      },
      /** rounded: corners of 10 px (default). pill: fully round ends. */
      shape: { rounded: 'rounded-item', pill: 'rounded-pill' },
    },
    defaultVariants: { size: 'md', shape: 'rounded' },
  },
);

/**
 * The size NavItems take when they don't set one: NavbarLinks gives sm in the
 * bar and md in the menu drawer. Internal; not exported from the package.
 */
export const NavItemSizeContext = React.createContext<'sm' | 'md' | undefined>(undefined);

export interface NavItemProps extends React.AnchorHTMLAttributes<HTMLAnchorElement>, VariantProps<typeof navItemVariants> {
  /** The current page: gray fill, semibold, and aria-current="page". */
  active?: boolean;
  /** An icon before the label. */
  leading?: React.ReactNode;
  /** A count or short text on the right (unread messages, "New"). A number or string becomes a small pill; an element is shown as is. */
  badge?: React.ReactNode;
  /** Dimmed and not clickable (aria-disabled, the link keeps its place in the order). */
  disabled?: boolean;
  /** Renders the child (a router <Link>, for instance) with the item's styles, icon and badge. */
  asChild?: boolean;
}

export const NavItem = React.forwardRef<HTMLAnchorElement, NavItemProps>(
  ({ className, size, shape, active, leading, badge, disabled, asChild = false, children, onClick, ...props }, ref) => {
    const Comp = asChild ? Slot : 'a';
    const contextSize = React.useContext(NavItemSizeContext);
    const showBadge = badge !== undefined && badge !== null && badge !== false;
    return (
      <Comp
        ref={ref}
        data-slot="nav-item"
        aria-current={active ? 'page' : undefined}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : undefined}
        onClick={
          disabled
            ? (e: React.MouseEvent<HTMLAnchorElement>) => e.preventDefault()
            : onClick
        }
        className={cn(navItemVariants({ size: size ?? contextSize, shape }), className)}
        {...props}
      >
        {leading && (
          <span className="flex text-ink-3 transition-colors group-hover/nav:text-ink-2 group-aria-[current=page]/nav:text-ink">
            {leading}
          </span>
        )}
        <Slottable>{children}</Slottable>
        {showBadge &&
          (typeof badge === 'string' || typeof badge === 'number' ? (
            <span
              data-slot="nav-item-badge"
              className="ml-auto inline-flex h-5 min-w-5 items-center justify-center rounded-pill bg-brand-tint px-1.5 text-micro text-brand-ink"
            >
              {badge}
            </span>
          ) : (
            <span className="ml-auto flex">{badge}</span>
          ))}
      </Comp>
    );
  },
);
NavItem.displayName = 'NavItem';
