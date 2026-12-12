'use client';
import * as React from 'react';
import * as ToastPrimitive from '@radix-ui/react-toast';
import { cn } from './lib/cn.js';
import { buttonVariants } from './button.js';

// ── The queue: a small store that toast() writes and <Toaster> reads ──────────

export type ToastVariant = 'default' | 'success' | 'danger';

export interface ToastOptions {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** default: no icon. success: a green tick. danger: a red mark, announced at once by screen readers. */
  variant?: ToastVariant;
  /** Your own icon instead of the variant's. */
  icon?: React.ReactNode;
  /**
   * One button (Undo, View…). `altText` tells screen reader users how to do the
   * same without the toast, which may have gone by the time they reach it.
   */
  action?: { label: React.ReactNode; altText: string; onClick: () => void };
  /** Milliseconds on screen; the Toaster's duration by default. Infinity keeps it until closed. */
  duration?: number;
  /** Pass an id to replace a toast still on screen (a progress message, for instance). */
  id?: string;
}

type ToastEntry = ToastOptions & { id: string; open: boolean };

let entries: ToastEntry[] = [];
const listeners = new Set<() => void>();
let counter = 0;
/** Most toasts on screen at once; the oldest goes when a new one comes. */
const LIMIT = 3;

function emit(next: ToastEntry[]) {
  entries = next;
  listeners.forEach((l) => l());
}

function show(options: ToastOptions) {
  const id = options.id ?? `toast-${++counter}`;
  const entry: ToastEntry = { ...options, id, open: true };
  if (entries.some((e) => e.id === id)) {
    emit(entries.map((e) => (e.id === id ? entry : e)));
  } else {
    const open = entries.filter((e) => e.open);
    const overflow = open.length >= LIMIT ? new Set(open.slice(0, open.length - LIMIT + 1).map((e) => e.id)) : null;
    emit([...entries.map((e) => (overflow?.has(e.id) ? { ...e, open: false } : e)), entry]);
  }
  return id;
}

function dismiss(id?: string) {
  emit(entries.map((e) => (id === undefined || e.id === id ? { ...e, open: false } : e)));
}

function remove(id: string) {
  emit(entries.filter((e) => e.id !== id));
}

type Shorthand = (title: React.ReactNode, options?: Omit<ToastOptions, 'title' | 'variant'>) => string;

/**
 * Shows a toast through the <Toaster> on the page and returns its id.
 *
 *   toast({ title: 'Saved' })
 *   toast.success('Order placed', { description: 'Arriving Thursday.' })
 *   toast.error('Could not send', { action: { label: 'Retry', altText: 'Send it again from Outbox', onClick: retry } })
 *   toast.dismiss(id) // or toast.dismiss() for all
 */
export const toast: ((options: ToastOptions) => string) & {
  success: Shorthand;
  error: Shorthand;
  dismiss: (id?: string) => void;
} = Object.assign(show, {
  success: ((title, options) => show({ ...options, title, variant: 'success' })) as Shorthand,
  error: ((title, options) => show({ ...options, title, variant: 'danger' })) as Shorthand,
  dismiss,
});

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
const getEntries = () => entries;
const none: ToastEntry[] = [];
const getNone = () => none;

// ── The Toaster ───────────────────────────────────────────────────────────────

// Where toasts appear; they slide in from that edge and are swiped back toward it.
const positions = {
  bottom: {
    viewport: 'inset-x-0 bottom-0 mx-auto flex-col pb-[max(1rem,env(safe-area-inset-bottom))] [--sui-toast-y:100%]',
    swipe: 'down',
  },
  top: {
    viewport: 'inset-x-0 top-0 mx-auto flex-col-reverse pt-[max(1rem,env(safe-area-inset-top))] [--sui-toast-y:-100%]',
    swipe: 'up',
  },
  'bottom-right': {
    viewport: 'bottom-0 right-0 flex-col pb-[max(1rem,env(safe-area-inset-bottom))] [--sui-toast-x:calc(100%+1rem)]',
    swipe: 'right',
  },
  'top-right': {
    viewport: 'right-0 top-0 flex-col-reverse pt-[max(1rem,env(safe-area-inset-top))] [--sui-toast-x:calc(100%+1rem)]',
    swipe: 'right',
  },
} as const;

export interface ToasterProps {
  /** bottom (default) or top center, or a corner on the right. */
  position?: keyof typeof positions;
  /** Default milliseconds on screen (5000). Hovering or focusing a toast pauses it. */
  duration?: number;
  /** The region's name for screen readers; translate it here. "{hotkey}" becomes the shortcut that jumps to it. */
  label?: string;
  /** Hotkey that moves focus to the toasts (F8 by default). */
  hotkey?: string[];
  /** The close buttons' accessible name; translate it here. */
  closeLabel?: string;
  /** Classes for the list that holds the toasts (its width, offsets, z-index). */
  className?: string;
}

const icons: Record<Exclude<ToastVariant, 'default'>, { className: string; path: string }> = {
  success: { className: 'bg-success-tint text-success-ink', path: 'M6.5 12.5l3.5 3.5 7.5-8' },
  danger: { className: 'bg-danger-tint text-danger-ink', path: 'M12 7v6M12 16.5v.5' },
};

/**
 * Place once, near the root (inside your theme), to show the toasts that toast()
 * sends. Built on Radix Toast: toasts are announced to screen readers, pause
 * while hovered or focused, can be swiped away, and F8 jumps to them.
 */
export function Toaster({
  position = 'bottom',
  duration = 5000,
  label = 'Notifications ({hotkey})',
  hotkey,
  closeLabel = 'Close',
  className,
}: ToasterProps) {
  const list = React.useSyncExternalStore(subscribe, getEntries, getNone);
  const p = positions[position];
  return (
    <ToastPrimitive.Provider duration={duration} swipeDirection={p.swipe} label={label}>
      {list.map(({ id, open, title, description, variant = 'default', icon, action, duration: own }) => {
        const mark = variant === 'default' ? null : icons[variant];
        return (
          <ToastPrimitive.Root
            key={id}
            open={open}
            duration={own}
            type={variant === 'danger' ? 'foreground' : 'background'}
            data-slot="toast"
            data-variant={variant}
            onOpenChange={(o) => {
              if (!o) dismiss(id);
            }}
            // Removed once its exit animation has run.
            onAnimationEnd={(e) => {
              if (e.currentTarget.dataset.state === 'closed') remove(id);
            }}
            className={cn(
              'group/toast pointer-events-auto relative flex w-full items-start gap-3 rounded-card bg-surface p-4 pr-12',
              'font-rounded text-ink shadow-overlay',
              'data-[state=open]:animate-sui-toast-in data-[state=closed]:animate-sui-toast-out',
              'data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x,0)] data-[swipe=move]:translate-y-[var(--radix-toast-swipe-move-y,0)]',
              'data-[swipe=cancel]:translate-0 data-[swipe=cancel]:transition-[translate] data-[swipe=cancel]:duration-(--sui-dur-spring) data-[swipe=cancel]:ease-spring',
              // More specific than the closed state's, so a swiped toast leaves from where it was let go.
              'data-[swipe=end]:data-[state=closed]:animate-sui-toast-swipe-out',
            )}
          >
            {(icon || mark) && (
              <span
                aria-hidden
                className={cn(
                  'flex size-8 shrink-0 items-center justify-center rounded-pill [&_svg]:size-4.5',
                  mark ? mark.className : 'bg-fill text-ink-2',
                )}
              >
                {icon ?? (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.75} strokeLinecap="round" strokeLinejoin="round">
                    <path d={mark!.path} />
                  </svg>
                )}
              </span>
            )}
            <div className="flex min-w-0 flex-1 flex-col gap-0.5 py-1">
              <ToastPrimitive.Title className="text-body font-semibold text-ink">{title}</ToastPrimitive.Title>
              {description && (
                <ToastPrimitive.Description className="text-body-sm font-medium text-ink-2">{description}</ToastPrimitive.Description>
              )}
              {action && (
                <ToastPrimitive.Action
                  altText={action.altText}
                  onClick={action.onClick}
                  className={cn(buttonVariants({ variant: 'tinted', size: 'xs' }), 'mt-2 self-start')}
                >
                  {action.label}
                </ToastPrimitive.Action>
              )}
            </div>
            <ToastPrimitive.Close
              aria-label={closeLabel}
              className={cn(
                buttonVariants({ variant: 'ghost', size: 'icon-sm' }),
                'absolute right-2.5 top-2.5 size-8 text-ink-2 hover:text-ink [&_svg:not([class*=size-])]:size-4',
              )}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" aria-hidden>
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </ToastPrimitive.Close>
          </ToastPrimitive.Root>
        );
      })}
      <ToastPrimitive.Viewport
        hotkey={hotkey}
        data-slot="toaster"
        className={cn(
          'pointer-events-none fixed z-[60] flex max-h-dvh w-full max-w-sm gap-2 px-4 outline-none',
          'pb-4 pt-4',
          p.viewport,
          className,
        )}
      />
    </ToastPrimitive.Provider>
  );
}
