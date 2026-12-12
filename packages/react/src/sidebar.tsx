'use client';
import * as React from 'react';
import { cn } from './lib/cn.js';
import { closeOnLinkClick } from './lib/close-on-link.js';
import { buttonVariants } from './button.js';
import { Dialog, DialogContent, DialogTitle } from './dialog.js';
import { NavItemRailContext, NavItemSizeContext } from './nav-item.js';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './tooltip.js';

/**
 * A column of navigation beside the page, for apps and dashboards. Web only:
 * on React Native, Expo Router and React Navigation already give you drawers and tabs.
 *
 * You write its content once. When the layout is wide it's a sticky column on the
 * canvas color that SidebarTrigger folds away; below the collapse width it hides, and
 * SidebarTrigger opens the same content in a drawer. Like Navbar, it goes by the
 * layout's own width (a container query), not the window's. With collapsible="icon" it
 * folds to a rail of icons instead, each with its label in a tooltip.
 *
 *   <SidebarLayout>
 *     <Sidebar>
 *       <SidebarHeader><Logo /> Acme</SidebarHeader>
 *       <SidebarContent aria-label="Main">
 *         <SidebarGroup label="Workspace">
 *           <NavItem asChild active leading={<Inbox />}><Link href="/inbox">Inbox</Link></NavItem>
 *         </SidebarGroup>
 *       </SidebarContent>
 *       <SidebarFooter>…</SidebarFooter>
 *     </Sidebar>
 *     <SidebarInset>
 *       <SidebarTrigger />
 *       <main>…</main>
 *     </SidebarInset>
 *   </SidebarLayout>
 */

type Collapse = 'sm' | 'md' | 'lg';
/** Below this width (in rem) the sidebar becomes a drawer: 640, 768 or 1024 px. */
const collapseRem: Record<Collapse, number> = { sm: 40, md: 48, lg: 64 };

// Classes are written out in full: Tailwind only generates classes it finds as literal text.
const shown: Record<Collapse, string> = {
  sm: 'hidden @min-[40rem]/sidebar:flex',
  md: 'hidden @min-[48rem]/sidebar:flex',
  lg: 'hidden @min-[64rem]/sidebar:flex',
};
const widths = { sm: 'w-60', md: 'w-64', lg: 'w-72' } as const;

type SidebarCtx = {
  collapse: Collapse;
  /** Shown as a column (when the layout is wide). */
  open: boolean;
  setOpen: (open: boolean) => void;
  /** The drawer (when the layout is narrow). */
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  /** The layout is narrower than the collapse width. */
  narrow: boolean;
  /** Folds or unfolds the column when wide, opens or closes the drawer when narrow. */
  toggle: () => void;
};
const SidebarContext = React.createContext<SidebarCtx | null>(null);
/** Set inside the drawer copy of the content. */
const DrawerContext = React.createContext(false);
/** Set inside the column while it's folded to its icon rail. */
const RailContext = React.createContext(false);

function useSidebarContext(part: string) {
  const ctx = React.useContext(SidebarContext);
  if (!ctx) throw new Error(`${part} must be inside a SidebarLayout.`);
  return ctx;
}

/**
 * The sidebar's state, for your own trigger or shortcut (`open` is false on the rail, too):
 * `const { open, narrow, toggle } = useSidebar()`.
 */
export function useSidebar() {
  const { open, setOpen, drawerOpen, setDrawerOpen, narrow, toggle } = useSidebarContext('useSidebar');
  return { open, setOpen, drawerOpen, setDrawerOpen, narrow, toggle };
}

export interface SidebarLayoutProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Below which width of the layout the sidebar becomes a drawer:
   * 640 (sm), 768 (md, default) or 1024 px (lg).
   */
  collapse?: Collapse;
  /** Controlled: whether the column is shown when the layout is wide. Pair it with onOpenChange. */
  open?: boolean;
  /** Starting state when uncontrolled (shown by default). */
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

/** The row that holds the Sidebar and the SidebarInset, and the sidebar's state. */
export const SidebarLayout = React.forwardRef<HTMLDivElement, SidebarLayoutProps>(
  ({ className, collapse = 'md', open: openProp, defaultOpen = true, onOpenChange, children, ...props }, ref) => {
    const [element, setElement] = React.useState<HTMLDivElement | null>(null);
    const setRefs = React.useCallback(
      (node: HTMLDivElement | null) => {
        setElement(node);
        if (typeof ref === 'function') ref(node);
        else if (ref) ref.current = node;
      },
      [ref],
    );
    const [inner, setInner] = React.useState(defaultOpen);
    const open = openProp ?? inner;
    const setOpen = React.useCallback(
      (next: boolean) => {
        if (openProp === undefined) setInner(next);
        onOpenChange?.(next);
      },
      [openProp, onOpenChange],
    );
    const [drawerOpen, setDrawerOpen] = React.useState(false);
    const [narrow, setNarrow] = React.useState(false);

    const minWidth = React.useCallback(() => {
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
      return collapseRem[collapse] * rem;
    }, [collapse]);

    React.useEffect(() => {
      if (!element || typeof ResizeObserver === 'undefined') return;
      const observer = new ResizeObserver(([entry]) => {
        if (entry) setNarrow(entry.contentRect.width < minWidth());
      });
      observer.observe(element);
      return () => observer.disconnect();
    }, [element, minWidth]);

    // Widening past the collapse width puts the column back and takes the drawer away.
    React.useEffect(() => {
      if (!narrow) setDrawerOpen(false);
    }, [narrow]);

    const toggle = React.useCallback(() => {
      // Measured now, so it's right even before the first resize report.
      const isNarrow = element ? element.getBoundingClientRect().width < minWidth() : narrow;
      if (isNarrow) setDrawerOpen((o) => !o);
      else setOpen(!open);
    }, [element, minWidth, narrow, open, setOpen]);

    const ctx = React.useMemo(
      () => ({ collapse, open, setOpen, drawerOpen, setDrawerOpen, narrow, toggle }),
      [collapse, open, setOpen, drawerOpen, narrow, toggle],
    );
    return (
      <SidebarContext.Provider value={ctx}>
        <div ref={setRefs} data-slot="sidebar-layout" className={cn('@container/sidebar flex w-full', className)} {...props}>
          {children}
        </div>
      </SidebarContext.Provider>
    );
  },
);
SidebarLayout.displayName = 'SidebarLayout';

export interface SidebarProps extends React.HTMLAttributes<HTMLElement> {
  /** The width of the column: 240 (sm), 256 (md, default) or 288 px (lg). The drawer is 320 px. */
  size?: keyof typeof widths;
  /** The edge the drawer comes from. For a column on the right, also put the Sidebar after the SidebarInset. */
  side?: 'left' | 'right';
  /** Its accessible name (the landmark and the drawer's title). Default "Sidebar". */
  label?: string;
  /** The drawer close button's accessible name. Default "Close". */
  closeLabel?: string;
  /** Where the drawer and the rail's tooltips are mounted (document.body by default), as on DialogContent. */
  container?: HTMLElement | null;
  /**
   * What folding does when the layout is wide. offcanvas (default): the column goes away.
   * icon: it narrows to a 68 px rail of the NavItems' icons, and each label shows in a
   * tooltip. Give every NavItem a `leading` icon, and put the logo first in SidebarHeader.
   */
  collapsible?: 'offcanvas' | 'icon';
}

/** A NavItem in the column, with its label in a tooltip that only opens on the rail. */
function RailTooltip({
  item,
  label,
  iconOnly,
  side,
  container,
}: {
  item: React.ReactElement;
  label: React.ReactNode;
  iconOnly: boolean;
  side: 'left' | 'right';
  container?: HTMLElement | null;
}) {
  // Always rendered, so the item isn't remounted (and doesn't lose focus) when the column folds.
  const [open, setOpen] = React.useState(false);
  return (
    <Tooltip open={iconOnly && open} onOpenChange={setOpen}>
      <TooltipTrigger asChild>{item}</TooltipTrigger>
      <TooltipContent side={side === 'left' ? 'right' : 'left'} sideOffset={10} container={container}>
        {label}
      </TooltipContent>
    </Tooltip>
  );
}

/**
 * The column (sticky, full height of the viewport; override with className) and, when
 * the layout is narrow, the drawer with the same content.
 */
export const Sidebar = React.forwardRef<HTMLElement, SidebarProps>(
  (
    { className, size = 'md', side = 'left', label = 'Sidebar', closeLabel, container, collapsible = 'offcanvas', children, ...props },
    ref,
  ) => {
    const { collapse, open, drawerOpen, setDrawerOpen } = useSidebarContext('Sidebar');
    const rail = collapsible === 'icon' && !open;
    const wrap = React.useCallback(
      (item: React.ReactElement, itemLabel: React.ReactNode) => (
        <RailTooltip item={item} label={itemLabel} iconOnly={rail} side={side} container={container} />
      ),
      [rail, side, container],
    );
    const railContext = React.useMemo(() => ({ iconOnly: rail, wrap }), [rail, wrap]);
    return (
      <NavItemSizeContext.Provider value="md">
        <aside
          ref={ref}
          data-slot="sidebar"
          data-state={open ? 'expanded' : 'collapsed'}
          data-collapsible={collapsible}
          aria-label={label}
          className={cn(
            shown[collapse],
            'group/sidebar sticky top-0 h-dvh shrink-0 overflow-hidden bg-canvas font-rounded text-ink',
            // Folding: the width goes to 0, then it turns invisible (out of the Tab order),
            // or, as a rail, to 68 px: 12 px either side of the 44 px items.
            'transition-[width,visibility] duration-(--sui-dur-fade) ease-fade',
            open ? widths[size] : rail ? 'w-17' : 'invisible w-0',
            className,
          )}
          {...props}
        >
          {/* A fixed width inside, so the content doesn't reflow while the column folds. */}
          <div className={cn('flex h-full shrink-0 flex-col gap-2 px-3 py-4', widths[size])}>
            {collapsible === 'icon' ? (
              <TooltipProvider>
                <RailContext.Provider value={rail}>
                  <NavItemRailContext.Provider value={railContext}>{children}</NavItemRailContext.Provider>
                </RailContext.Provider>
              </TooltipProvider>
            ) : (
              children
            )}
          </div>
        </aside>
        <Dialog open={drawerOpen} onOpenChange={setDrawerOpen}>
          <DialogContent
            placement={side}
            size="sm"
            container={container}
            closeLabel={closeLabel}
            aria-describedby={undefined}
            className="gap-2"
          >
            <DialogTitle className="sr-only">{label}</DialogTitle>
            <DrawerContext.Provider value={true}>
              <div
                data-slot="sidebar-drawer-body"
                onClick={(e) => closeOnLinkClick(e, () => setDrawerOpen(false))}
                className="-mx-3 -mt-2 flex flex-1 flex-col gap-2"
              >
                {children}
              </div>
            </DrawerContext.Provider>
          </DialogContent>
        </Dialog>
      </NavItemSizeContext.Provider>
    );
  },
);
Sidebar.displayName = 'Sidebar';

/** The top of the sidebar: the logo and the name, or a workspace switcher. On the rail, only the logo shows. */
export const SidebarHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    const inDrawer = React.useContext(DrawerContext);
    const rail = React.useContext(RailContext);
    return (
      <div
        ref={ref}
        data-slot="sidebar-header"
        className={cn(
          'flex min-h-11 shrink-0 items-center gap-2 px-3 font-heading text-heading font-bold text-ink [&_svg]:shrink-0',
          inDrawer && 'pr-12',
          // On the rail only a 44 px square shows: a 28 px logo, centered.
          rail && 'w-11 overflow-hidden px-2',
          className,
        )}
        {...props}
      />
    );
  },
);
SidebarHeader.displayName = 'SidebarHeader';

/** The links: a <nav> that scrolls on its own when it doesn't fit. Give it an aria-label ("Main"). */
export const SidebarContent = React.forwardRef<HTMLElement, React.HTMLAttributes<HTMLElement>>(
  ({ className, ...props }, ref) => (
    <nav
      ref={ref}
      data-slot="sidebar-content"
      // The 4 px of padding keep the focus rings inside the scrolling area.
      className={cn('-mx-1 flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto overscroll-contain px-1 py-1', className)}
      {...props}
    />
  ),
);
SidebarContent.displayName = 'SidebarContent';

export interface SidebarGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  /** A small heading over the group's links; it also names the group for screen readers. */
  label?: React.ReactNode;
}

/** A few NavItems under a heading. */
export const SidebarGroup = React.forwardRef<HTMLDivElement, SidebarGroupProps>(
  ({ className, label, children, ...props }, ref) => {
    const id = React.useId();
    const rail = React.useContext(RailContext);
    return (
      <div
        ref={ref}
        data-slot="sidebar-group"
        role="group"
        aria-labelledby={label ? id : undefined}
        className={cn('flex flex-col gap-1', className)}
        {...props}
      >
        {label && (
          <div
            id={id}
            data-slot="sidebar-group-label"
            // On the rail it fades but keeps its place, so the items don't jump and the groups stay apart.
            className={cn(
              'whitespace-nowrap px-3 pb-1 text-caption font-semibold text-ink-2 transition-opacity duration-(--sui-dur-fade)',
              rail && 'opacity-0',
            )}
          >
            {label}
          </div>
        )}
        {children}
      </div>
    );
  },
);
SidebarGroup.displayName = 'SidebarGroup';

/** The bottom of the sidebar: the account, settings, help. */
export const SidebarFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} data-slot="sidebar-footer" className={cn('mt-auto flex shrink-0 flex-col gap-1', className)} {...props} />
  ),
);
SidebarFooter.displayName = 'SidebarFooter';

/** The page beside the sidebar. Put your <main> (and a SidebarTrigger) in it. */
export const SidebarInset = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} data-slot="sidebar-inset" className={cn('flex min-w-0 flex-1 flex-col', className)} {...props} />
  ),
);
SidebarInset.displayName = 'SidebarInset';

export interface SidebarTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Its accessible name; translate it here. Default "Toggle sidebar". */
  label?: string;
}

/**
 * A round button that folds or unfolds the column when the layout is wide, and opens
 * the drawer when it's narrow. Put one in your page header or in a Navbar.
 */
export const SidebarTrigger = React.forwardRef<HTMLButtonElement, SidebarTriggerProps>(
  ({ className, label = 'Toggle sidebar', onClick, children, ...props }, ref) => {
    const { open, drawerOpen, narrow, toggle } = useSidebarContext('SidebarTrigger');
    return (
      <button
        ref={ref}
        type="button"
        data-slot="sidebar-trigger"
        aria-label={label}
        aria-expanded={narrow ? drawerOpen : open}
        onClick={(e) => {
          onClick?.(e);
          if (!e.defaultPrevented) toggle();
        }}
        className={cn(buttonVariants({ variant: 'ghost', size: 'icon-sm' }), className)}
        {...props}
      >
        {children ?? (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <rect x="3" y="4" width="18" height="16" rx="4" />
            <path d="M9.5 4v16" />
          </svg>
        )}
      </button>
    );
  },
);
SidebarTrigger.displayName = 'SidebarTrigger';
