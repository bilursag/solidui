'use client';
import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cn } from './lib/cn.js';
import { buttonVariants } from './button.js';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './dialog.js';
import { NavItemSizeContext } from './nav-item.js';

/**
 * The bar at the top of a site or an app: the brand, the links, the actions
 * and, on narrow screens, a menu button that opens a drawer with the links.
 * The links fold into the menu by the navbar's own width (a container query),
 * so it also works inside a narrow panel.
 *
 *   const links = (
 *     <NavbarLinks aria-label="Main">
 *       <NavItem asChild active={pathname === '/docs'}><Link href="/docs">Docs</Link></NavItem>
 *       <NavItem asChild active={pathname === '/blog'}><Link href="/blog">Blog</Link></NavItem>
 *     </NavbarLinks>
 *   );
 *
 *   <Navbar>
 *     <NavbarBrand asChild><Link href="/"><Logo /> Acme</Link></NavbarBrand>
 *     {links}
 *     <NavbarActions><Button size="sm">Sign in</Button></NavbarActions>
 *     <NavbarMenu>{links}</NavbarMenu>
 *   </Navbar>
 */

type Collapse = 'sm' | 'md' | 'lg';
/** Below this width (in rem) the links fold into the menu: 640, 768 or 1024 px. */
const collapseRem: Record<Collapse, number> = { sm: 40, md: 48, lg: 64 };

// Classes are written out in full: Tailwind only generates classes it finds as literal text.
const linksShown: Record<Collapse, string> = {
  sm: 'hidden @min-[40rem]/navbar:flex',
  md: 'hidden @min-[48rem]/navbar:flex',
  lg: 'hidden @min-[64rem]/navbar:flex',
};
const triggerHidden: Record<Collapse, string> = {
  sm: '@min-[40rem]/navbar:hidden',
  md: '@min-[48rem]/navbar:hidden',
  lg: '@min-[64rem]/navbar:hidden',
};

type NavbarCtx = { collapse: Collapse; element: HTMLElement | null };
const NavbarContext = React.createContext<NavbarCtx>({ collapse: 'md', element: null });
/** Set inside the menu drawer: NavbarLinks turn into a column there. */
const MenuContext = React.createContext(false);

export interface NavbarProps extends React.HTMLAttributes<HTMLElement> {
  /**
   * Below which width of the navbar the links fold into the menu:
   * 640 (sm), 768 (md, default) or 1024 px (lg).
   */
  collapse?: Collapse;
  /** Stays at the top of the viewport while the page scrolls (on by default). */
  sticky?: boolean;
  /** Classes for the inner row (most width 1280 px, 64 px tall, centered). */
  containerClassName?: string;
}

/** A <header> on the canvas color, slightly see-through and blurred, with a centered row inside. */
export const Navbar = React.forwardRef<HTMLElement, NavbarProps>(
  ({ className, collapse = 'md', sticky = true, containerClassName, children, ...props }, ref) => {
    const [element, setElement] = React.useState<HTMLElement | null>(null);
    const setRefs = React.useCallback(
      (node: HTMLElement | null) => {
        setElement(node);
        if (typeof ref === 'function') ref(node);
        else if (ref) ref.current = node;
      },
      [ref],
    );
    const ctx = React.useMemo(() => ({ collapse, element }), [collapse, element]);
    return (
      <NavbarContext.Provider value={ctx}>
        <header
          ref={setRefs}
          data-slot="navbar"
          className={cn(
            '@container/navbar z-40 w-full bg-canvas/80 pt-[env(safe-area-inset-top)] font-rounded text-ink backdrop-blur-md',
            sticky && 'sticky top-0',
            className,
          )}
          {...props}
        >
          <div
            data-slot="navbar-container"
            className={cn(
              'mx-auto flex h-16 max-w-7xl items-center gap-2',
              'pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))]',
              '@min-[40rem]/navbar:pl-[max(1.5rem,env(safe-area-inset-left))] @min-[40rem]/navbar:pr-[max(1.5rem,env(safe-area-inset-right))]',
              containerClassName,
            )}
          >
            {children}
          </div>
        </header>
      </NavbarContext.Provider>
    );
  },
);
Navbar.displayName = 'Navbar';

export interface NavbarBrandProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Renders the child (a router <Link>, for instance) with the brand's styles. */
  asChild?: boolean;
}

/** The logo and the name, usually a link home. Give it an aria-label when it holds only an image. */
export const NavbarBrand = React.forwardRef<HTMLAnchorElement, NavbarBrandProps>(
  ({ className, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'a';
    return (
      <Comp
        ref={ref}
        data-slot="navbar-brand"
        className={cn(
          'flex shrink-0 items-center gap-2 rounded-item font-heading text-heading font-bold text-ink outline-none',
          'focus-visible:focus-ring [&_svg]:shrink-0',
          className,
        )}
        {...props}
      />
    );
  },
);
NavbarBrand.displayName = 'NavbarBrand';

export type NavbarLinksProps = React.HTMLAttributes<HTMLElement>;

/**
 * A <nav> of NavItems. In the bar: a row of size sm, hidden below the collapse width.
 * Inside NavbarMenu: a column of size md. Give it an aria-label ("Main").
 */
export const NavbarLinks = React.forwardRef<HTMLElement, NavbarLinksProps>(({ className, ...props }, ref) => {
  const inMenu = React.useContext(MenuContext);
  const { collapse } = React.useContext(NavbarContext);
  return (
    <NavItemSizeContext.Provider value={inMenu ? 'md' : 'sm'}>
      <nav
        ref={ref}
        data-slot="navbar-links"
        className={cn(
          inMenu ? '-mx-3 flex flex-col gap-1' : cn(linksShown[collapse], 'ml-4 min-w-0 items-center gap-1 first:ml-0'),
          className,
        )}
        {...props}
      />
    </NavItemSizeContext.Provider>
  );
});
NavbarLinks.displayName = 'NavbarLinks';

/** The buttons on the right: search, the theme switch, an avatar, sign in. */
export const NavbarActions = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} data-slot="navbar-actions" className={cn('ml-auto flex shrink-0 items-center gap-2', className)} {...props} />
  ),
);
NavbarActions.displayName = 'NavbarActions';

export interface NavbarMenuProps {
  /** What the drawer holds: a NavbarLinks (it becomes a column), and anything else. A DialogFooter sits at the bottom. */
  children: React.ReactNode;
  /** The edge it slides in from (right by default). */
  side?: 'left' | 'right';
  /** The drawer's width: 320 (sm, default), 384 (md) or 448 px (lg). */
  size?: 'sm' | 'md' | 'lg';
  /** The drawer's heading (screen readers announce it). Default "Menu". */
  title?: React.ReactNode;
  /** A line under the title. */
  description?: React.ReactNode;
  /** The menu button's accessible name; translate it here. Default "Open menu". */
  label?: string;
  /** The close button's accessible name. Default "Close". */
  closeLabel?: string;
  /** Your own icon in the menu button (three lines by default). */
  icon?: React.ReactNode;
  /** Controlled state. Pair it with onOpenChange. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Where the drawer is mounted (document.body by default), as on DialogContent. */
  container?: HTMLElement | null;
  /** Classes for the drawer. */
  className?: string;
  /** Classes for the menu button. */
  triggerClassName?: string;
}

/**
 * The menu button, shown below the collapse width, and the drawer it opens.
 * Following a link in it closes it; so does growing past the collapse width.
 */
export function NavbarMenu({
  children,
  side = 'right',
  size = 'sm',
  title = 'Menu',
  description,
  label = 'Open menu',
  closeLabel,
  icon,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  container,
  className,
  triggerClassName,
}: NavbarMenuProps) {
  const { collapse, element } = React.useContext(NavbarContext);
  const [inner, setInner] = React.useState(defaultOpen);
  const open = openProp ?? inner;
  const setOpen = React.useCallback(
    (next: boolean) => {
      if (openProp === undefined) setInner(next);
      onOpenChange?.(next);
    },
    [openProp, onOpenChange],
  );

  // Once the links fit in the bar again (a rotated phone, a wider window), the menu goes.
  React.useEffect(() => {
    if (!open || !element || typeof ResizeObserver === 'undefined') return;
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    const observer = new ResizeObserver(([entry]) => {
      if (entry && entry.contentRect.width >= collapseRem[collapse] * rem) setOpen(false);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [open, element, collapse, setOpen]);

  // A plain click on a link closes the drawer: client-side routers change the page without reloading it.
  const closeOnLink = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const link = (e.target as Element).closest('a[href]');
    if (link && e.currentTarget.contains(link) && link.getAttribute('aria-disabled') !== 'true') setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          type="button"
          data-slot="navbar-menu-trigger"
          aria-label={label}
          className={cn(
            buttonVariants({ variant: 'ghost', size: 'icon-sm' }),
            // At the far right, unless NavbarActions already pushed everything there.
            'ml-auto [[data-slot=navbar-actions]~&]:ml-0',
            triggerHidden[collapse],
            triggerClassName,
          )}
        >
          {icon ?? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.25} strokeLinecap="round" aria-hidden>
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </DialogTrigger>
      <DialogContent
        placement={side}
        size={size}
        container={container}
        closeLabel={closeLabel}
        className={className}
        // Without a description, tell Radix there is none on purpose.
        {...(description ? {} : { 'aria-describedby': undefined })}
      >
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>
        <MenuContext.Provider value={true}>
          <div data-slot="navbar-menu-body" onClick={closeOnLink} className="flex flex-1 flex-col gap-5">
            {children}
          </div>
        </MenuContext.Provider>
      </DialogContent>
    </Dialog>
  );
}
