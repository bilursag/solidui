import * as React from 'react';
import { Pressable, Text as RNText, View, StyleSheet, type PressableProps, type ViewProps } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { motion } from '@bilursag/solidui-tokens';
import { cx } from './lib.js';
import { useTheme } from './theme.js';

export type PaginationRangeItem = number | 'ellipsis-start' | 'ellipsis-end';

export interface PaginationRangeOptions {
  /** The current page, from 1. */
  page: number;
  /** How many pages there are. */
  count: number;
  /** Pages shown on each side of the current one. Default 1. */
  siblingCount?: number;
  /** Pages always shown at the start and at the end. Default 1. */
  boundaryCount?: number;
}

/**
 * The pages to show, with an ellipsis where a run is left out:
 * paginationRange({ page: 6, count: 20 }) → [1, 'ellipsis-start', 5, 6, 7, 'ellipsis-end', 20].
 * Past the first few pages the list keeps the same length, so the control does not
 * change width as you page through. The same as @bilursag/solidui-react's.
 */
export function paginationRange({ page, count, siblingCount = 1, boundaryCount = 1 }: PaginationRangeOptions): PaginationRangeItem[] {
  const range = (from: number, to: number) => Array.from({ length: Math.max(to - from + 1, 0) }, (_, i) => from + i);
  if (count < 1) return [];
  const start = range(1, Math.min(boundaryCount, count));
  const end = range(Math.max(count - boundaryCount + 1, boundaryCount + 1), count);
  const siblingsStart = Math.max(
    Math.min(page - siblingCount, count - boundaryCount - siblingCount * 2 - 1),
    boundaryCount + 2,
  );
  const siblingsEnd = Math.min(
    Math.max(page + siblingCount, boundaryCount + siblingCount * 2 + 2),
    end.length > 0 ? end[0]! - 2 : count - 1,
  );
  // An ellipsis that would hide a single page shows that page instead.
  const before: PaginationRangeItem[] =
    siblingsStart > boundaryCount + 2 ? ['ellipsis-start'] : boundaryCount + 1 < count - boundaryCount ? [boundaryCount + 1] : [];
  const after: PaginationRangeItem[] =
    siblingsEnd < count - boundaryCount - 1 ? ['ellipsis-end'] : count - boundaryCount > boundaryCount ? [count - boundaryCount] : [];
  return [...start, ...before, ...range(siblingsStart, siblingsEnd), ...after, ...end];
}

export type PaginationSize = 'sm' | 'md';

export interface PaginationLabels {
  /** The nav's name. Default "Pagination". */
  nav: string;
  /** Default "Previous page". */
  previous: string;
  /** Default "Next page". */
  next: string;
  /** A page's name. Default (p) => `Page ${p}`. */
  page: (page: number) => string;
  /** The compact control's text. Default (page, count) => `${page} of ${count}`. */
  status: (page: number, count: number) => string;
}

const defaultLabels: PaginationLabels = {
  nav: 'Pagination',
  previous: 'Previous page',
  next: 'Next page',
  page: (p) => `Page ${p}`,
  status: (page, count) => `${page} of ${count}`,
};

const SizeContext = React.createContext<PaginationSize>('md');

const dims = {
  sm: { box: 'h-control-xs min-w-control-xs px-2', text: 'text-body-sm', chevron: 7, dots: 'w-control-xs h-control-xs' },
  md: { box: 'h-control-sm min-w-control-sm px-2.5', text: 'text-body', chevron: 8, dots: 'w-control-sm h-control-sm' },
} as const;

export interface PaginationProps extends ViewProps {
  /** The current page, from 1 (controlled). Pair it with `onPageChange`. */
  page?: number;
  /** The starting page when uncontrolled. Default 1. */
  defaultPage?: number;
  /**
   * How many pages there are. With it, Pagination draws the whole control (arrows,
   * pages, ellipses); without it, it's only the navigation view around your own parts.
   */
  count?: number;
  onPageChange?: (page: number) => void;
  /** Pages on each side of the current one. Default 1. */
  siblingCount?: number;
  /** Pages always shown at each end. Default 1. */
  boundaryCount?: number;
  /** Only the arrows and "3 of 20": for narrow screens. */
  compact?: boolean;
  /** Items of 36 (sm) or 44 px (md). */
  size?: PaginationSize;
  disabled?: boolean;
  /** Selection haptic on each page change (on by default). */
  haptics?: boolean;
  /** The texts screen readers hear (and compact shows). Translate them here. */
  labels?: Partial<PaginationLabels>;
  className?: string;
}

/**
 * Moves through pages of results: ‹ 1 … 5 6 7 … 20 ›. The current page sits on a
 * dark pill and is announced as selected; pages give on the spring when pressed.
 * The arrows stay in place and are disabled at the ends.
 *
 *   <Pagination page={page} count={20} onPageChange={setPage} />
 *
 * Without `count` it's the navigation view for your own parts, as on the web.
 */
export function Pagination({
  page: pageProp,
  defaultPage = 1,
  count,
  onPageChange,
  siblingCount,
  boundaryCount,
  compact,
  size = 'md',
  disabled,
  haptics = true,
  labels: labelsProp,
  accessibilityLabel,
  children,
  ...props
}: PaginationProps) {
  const labels = { ...defaultLabels, ...labelsProp };
  const [inner, setInner] = React.useState(defaultPage);
  const total = count === undefined ? undefined : Math.max(0, Math.floor(count));
  const page = total === undefined ? (pageProp ?? inner) : Math.min(Math.max(pageProp ?? inner, 1), Math.max(total, 1));

  const go = (p: number) => {
    if (disabled || total === undefined || p < 1 || p > total || p === page) return;
    if (haptics) Haptics.selectionAsync().catch(() => {});
    if (pageProp === undefined) setInner(p);
    onPageChange?.(p);
  };

  let body = children;
  if (total !== undefined) {
    const d = dims[size];
    body = (
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            accessibilityLabel={labels.previous}
            disabled={disabled || page <= 1}
            onPress={() => go(page - 1)}
          />
        </PaginationItem>
        {compact ? (
          <PaginationItem>
            <RNText
              accessibilityLiveRegion="polite"
              className={cx('px-2 font-rounded-medium text-ink-2', d.text, disabled && 'opacity-45')}
              style={styles.tabular}
            >
              {labels.status(page, total)}
            </RNText>
          </PaginationItem>
        ) : (
          paginationRange({ page, count: total, siblingCount, boundaryCount }).map((p) => (
            <PaginationItem key={p}>
              {typeof p === 'number' ? (
                <PaginationLink
                  isActive={p === page}
                  disabled={disabled && p !== page}
                  accessibilityLabel={labels.page(p)}
                  onPress={() => go(p)}
                >
                  {p}
                </PaginationLink>
              ) : (
                <PaginationEllipsis />
              )}
            </PaginationItem>
          ))
        )}
        <PaginationItem>
          <PaginationNext accessibilityLabel={labels.next} disabled={disabled || page >= total} onPress={() => go(page + 1)} />
        </PaginationItem>
      </PaginationContent>
    );
  }

  return (
    <SizeContext.Provider value={size}>
      <View role="navigation" accessibilityLabel={accessibilityLabel ?? labels.nav} {...props}>
        {body}
      </View>
    </SizeContext.Provider>
  );
}

/** The row of items. */
export function PaginationContent({ className, ...props }: ViewProps & { className?: string }) {
  return <View role="list" className={cx('flex-row flex-wrap items-center gap-1', className)} {...props} />;
}

export function PaginationItem({ className, ...props }: ViewProps & { className?: string }) {
  return <View role="listitem" className={cx('flex-row', className)} {...props} />;
}

export interface PaginationLinkProps extends Omit<PressableProps, 'children'> {
  /** The page number (or a short label). */
  children: React.ReactNode;
  /** The current page: a dark pill, announced as selected. */
  isActive?: boolean;
  className?: string;
}

/** The pill every page and arrow shares: it gives on the spring while pressed. */
function ItemPressable({
  isActive,
  disabled,
  className,
  children,
  onPressIn,
  onPressOut,
  ...props
}: Omit<PressableProps, 'children'> & { isActive?: boolean; className?: string; children: React.ReactNode }) {
  const size = React.useContext(SizeContext);
  const scale = useSharedValue(1);
  const animated = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  // The scale lives on an outer Animated.View: NativeWind drops the classes of an
  // element whose style also holds an animated style.
  return (
    <Animated.View style={animated}>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ disabled: !!disabled, selected: !!isActive }}
        aria-disabled={!!disabled}
        aria-selected={!!isActive}
        disabled={disabled}
        onPressIn={(e) => {
          if (!isActive) scale.value = withSpring(motion.pressScale.icon, motion.spring);
          onPressIn?.(e);
        }}
        onPressOut={(e) => {
          scale.value = withSpring(1, motion.spring);
          onPressOut?.(e);
        }}
        className={cx(
          'flex-row items-center justify-center rounded-pill',
          dims[size].box,
          isActive ? 'bg-ink' : 'active:bg-fill-press',
          disabled && 'opacity-45',
          className,
        )}
        {...props}
      >
        {children}
      </Pressable>
    </Animated.View>
  );
}

/** One page. */
export function PaginationLink({ isActive, children, ...props }: PaginationLinkProps) {
  const size = React.useContext(SizeContext);
  return (
    <ItemPressable isActive={isActive} {...props}>
      <RNText
        className={cx('font-rounded-semibold', dims[size].text, isActive ? 'text-canvas' : 'text-ink-2')}
        style={styles.tabular}
      >
        {children}
      </RNText>
    </ItemPressable>
  );
}

function Chevron({ direction }: { direction: 'left' | 'right' }) {
  const { colors } = useTheme();
  const s = dims[React.useContext(SizeContext)].chevron;
  return (
    <View
      style={{
        width: s,
        height: s,
        borderColor: colors['ink-2'],
        borderTopWidth: 2,
        ...(direction === 'left' ? { borderLeftWidth: 2 } : { borderRightWidth: 2 }),
        transform: [{ translateX: direction === 'left' ? s * 0.2 : -s * 0.2 }, { rotate: direction === 'left' ? '-45deg' : '45deg' }],
      }}
    />
  );
}

export interface PaginationArrowProps extends Omit<PressableProps, 'children'> {
  /** Its name for screen readers; translate it here. */
  accessibilityLabel?: string;
  className?: string;
}

/** The arrow to the page before. Pass disabled on the first page. */
export function PaginationPrevious({ accessibilityLabel = 'Previous page', ...props }: PaginationArrowProps) {
  return (
    <ItemPressable accessibilityLabel={accessibilityLabel} {...props}>
      <Chevron direction="left" />
    </ItemPressable>
  );
}

/** The arrow to the page after. Pass disabled on the last page. */
export function PaginationNext({ accessibilityLabel = 'Next page', ...props }: PaginationArrowProps) {
  return (
    <ItemPressable accessibilityLabel={accessibilityLabel} {...props}>
      <Chevron direction="right" />
    </ItemPressable>
  );
}

/** Stands in for the pages left out. Hidden from screen readers. */
export function PaginationEllipsis({ className }: { className?: string }) {
  const { colors } = useTheme();
  const dot = <View style={{ width: 3.5, height: 3.5, borderRadius: 2, backgroundColor: colors['ink-3'] }} />;
  return (
    <View
      aria-hidden
      className={cx('flex-row items-center justify-center gap-[3px]', dims[React.useContext(SizeContext)].dots, className)}
    >
      {dot}
      {dot}
      {dot}
    </View>
  );
}

const styles = StyleSheet.create({
  tabular: { fontVariant: ['tabular-nums'] },
});
