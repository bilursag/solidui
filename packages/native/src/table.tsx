import * as React from 'react';
import { Pressable, ScrollView, View, StyleSheet, type PressableProps, type ViewProps } from 'react-native';
import * as Haptics from 'expo-haptics';
import { cx } from './lib.js';
import { Text } from './text.js';
import { useTheme } from './theme.js';

export type TableSize = 'sm' | 'md';
export type TableAlign = 'start' | 'center' | 'end';
export type TableSort = 'ascending' | 'descending';

export interface TableColumn {
  /** A share of the free width (like flex). Default 1. */
  flex?: number;
  /** A fixed width in points, instead of a share. */
  width?: number;
  /** `end` for numbers and amounts. Default `start`. */
  align?: TableAlign;
}

export interface TableLabels {
  /** Added to a column head sorted up. Default "sorted ascending". */
  ascending: string;
  /** Added to a column head sorted down. Default "sorted descending". */
  descending: string;
}

const defaultLabels: TableLabels = { ascending: 'sorted ascending', descending: 'sorted descending' };

type TableContextValue = { size: TableSize; columns?: TableColumn[]; labels: TableLabels; haptics: boolean };
const TableContext = React.createContext<TableContextValue>({ size: 'md', labels: defaultLabels, haptics: true });
// Where a row sits, for its hairline: header rows have one under them, body rows too
// except the last, footer rows none.
type Section = 'header' | 'body' | 'footer';
const SectionContext = React.createContext<Section>('body');
const LastRowContext = React.createContext(false);
const ColumnContext = React.createContext(0);

const pad = { sm: 'px-4 py-2', md: 'px-5 py-3.5' } as const;
const justify = { start: 'justify-start', center: 'justify-center', end: 'justify-end' } as const;
const textAlign = { start: 'text-left', center: 'text-center', end: 'text-right' } as const;

export interface TableProps extends ViewProps {
  /**
   * The columns' widths and alignment, in order. Every head and cell takes the
   * entry for its position (its own flex, width and align props win), so the
   * columns line up. Without it, each column is flex 1.
   */
  columns?: TableColumn[];
  /**
   * `card` (default): on a surface with the card radius and a soft shadow.
   * `plain`: no surface, for a table that already sits in a Card.
   */
  variant?: 'card' | 'plain';
  /** Row height: compact (sm) or comfortable (md, default). */
  size?: TableSize;
  /** With it, the table scrolls sideways when the screen is narrower than this. */
  minWidth?: number;
  /** Selection haptic when a row or a sortable head is pressed (on by default). */
  haptics?: boolean;
  /** What screen readers add to a sorted head. Translate them here. */
  labels?: Partial<TableLabels>;
  className?: string;
}

/**
 * Rows and columns of data, from views announced as a table, rows and cells.
 * The same parts as @bilursag/solidui-react; rows are split by a hairline and can
 * be pressed (onPress), and heads can sort (onSort).
 *
 *   <Table columns={[{ flex: 2 }, { width: 96, align: 'end' }]}>
 *     <TableHeader>
 *       <TableRow>
 *         <TableHead>Order</TableHead>
 *         <TableHead sort="descending" onSort={…}>Total</TableHead>
 *       </TableRow>
 *     </TableHeader>
 *     <TableBody>
 *       <TableRow onPress={…}>
 *         <TableCell>#1042</TableCell>
 *         <TableCell>$120.00</TableCell>
 *       </TableRow>
 *     </TableBody>
 *   </Table>
 */
export function Table({
  columns,
  variant = 'card',
  size = 'md',
  minWidth,
  haptics = true,
  labels,
  className,
  style,
  children,
  ...props
}: TableProps) {
  const { shadows } = useTheme();
  const value = React.useMemo(
    () => ({ size, columns, labels: { ...defaultLabels, ...labels }, haptics }),
    [size, columns, labels, haptics],
  );
  const content =
    minWidth === undefined ? (
      children
    ) : (
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1 }}>
        <View style={{ minWidth, flexGrow: 1 }}>{children}</View>
      </ScrollView>
    );
  return (
    <TableContext.Provider value={value}>
      <View
        role="table"
        className={cx(variant === 'card' && 'overflow-hidden rounded-card bg-surface', className)}
        style={[variant === 'card' && { boxShadow: shadows.soft }, style]}
        {...props}
      >
        {content}
      </View>
    </TableContext.Provider>
  );
}

/** The header rows: small, semibold labels in ink-2. */
export function TableHeader({ className, ...props }: ViewProps & { className?: string }) {
  return (
    <SectionContext.Provider value="header">
      <View role="rowgroup" className={className} {...props} />
    </SectionContext.Provider>
  );
}

/** The data rows. The last one has no hairline under it. */
export function TableBody({ className, children, ...props }: ViewProps & { className?: string }) {
  const rows = React.Children.toArray(children).filter(React.isValidElement);
  return (
    <SectionContext.Provider value="body">
      <View role="rowgroup" className={className} {...props}>
        {rows.map((row, i) => (
          <LastRowContext.Provider key={row.key ?? i} value={i === rows.length - 1}>
            {row}
          </LastRowContext.Provider>
        ))}
      </View>
    </SectionContext.Provider>
  );
}

/** Totals under the data: on the fill, in semibold. */
export function TableFooter({ className, ...props }: ViewProps & { className?: string }) {
  return (
    <SectionContext.Provider value="footer">
      <View role="rowgroup" className={cx('border-t border-line bg-fill', className)} {...props} />
    </SectionContext.Provider>
  );
}

export interface TableRowProps extends Omit<PressableProps, 'children'> {
  children?: React.ReactNode;
  /** A chosen row (say, its checkbox is on): on the brand tint, announced as selected. */
  selected?: boolean;
  className?: string;
}

/** One row. With onPress the whole row is pressable (with a selection haptic). */
export function TableRow({ selected, onPress, className, children, ...props }: TableRowProps) {
  const { haptics } = React.useContext(TableContext);
  const section = React.useContext(SectionContext);
  const last = React.useContext(LastRowContext);
  const classes = cx(
    'flex-row items-stretch',
    (section === 'header' || (section === 'body' && !last)) && 'border-b border-line',
    selected && 'bg-brand-tint',
    onPress && !selected && 'active:bg-fill-press',
    className,
  );
  const cells = React.Children.toArray(children).map((cell, i) => (
    <ColumnContext.Provider key={React.isValidElement(cell) ? (cell.key ?? i) : i} value={i}>
      {cell}
    </ColumnContext.Provider>
  ));
  if (!onPress) {
    return (
      <View role="row" accessibilityState={selected ? { selected } : undefined} className={classes}>
        {cells}
      </View>
    );
  }
  return (
    <Pressable
      role="row"
      accessibilityState={{ selected: !!selected }}
      aria-selected={!!selected}
      onPress={(e) => {
        if (haptics) Haptics.selectionAsync().catch(() => {});
        onPress(e);
      }}
      className={classes}
      {...props}
    >
      {cells}
    </Pressable>
  );
}

/** The column a head or a cell is in: its entry in `columns`, then its own props. */
function useColumn({ flex, width, align }: TableColumn) {
  const { size, columns } = React.useContext(TableContext);
  const column = columns?.[React.useContext(ColumnContext)];
  const w = width ?? (flex === undefined ? column?.width : undefined);
  const box = w !== undefined ? { width: w } : { flex: flex ?? column?.flex ?? 1, minWidth: 0 };
  return { size, box, align: align ?? column?.align ?? 'start' };
}

export interface TableHeadProps extends TableColumn {
  /** The column's label. */
  children: string;
  /** How the column is sorted now: `ascending`, `descending`, or false (not sorted). */
  sort?: TableSort | false;
  /** Makes the head pressable to sort by this column. You decide the next order. */
  onSort?: () => void;
  className?: string;
}

function SortArrow({ sort }: { sort: TableSort | false }) {
  const { colors } = useTheme();
  const chevron = (up: boolean, color: string) => (
    <View
      style={{
        width: 6,
        height: 6,
        borderColor: color,
        borderTopWidth: 1.75,
        borderLeftWidth: 1.75,
        transform: [{ translateY: up ? 1.5 : -1.5 }, { rotate: up ? '45deg' : '225deg' }],
      }}
    />
  );
  // Sorted: one chevron in ink. Not sorted: both, faint.
  if (sort) return <View className="h-3.5 w-3 items-center justify-center">{chevron(sort === 'ascending', colors.ink)}</View>;
  return (
    <View className="h-3.5 w-3 items-center justify-center gap-0.5 opacity-50">
      {chevron(true, colors['ink-2'])}
      {chevron(false, colors['ink-2'])}
    </View>
  );
}

/** A column's label, announced as a column header. With onSort it's a button with an arrow. */
export function TableHead({ children, sort = false, onSort, flex, width, align: alignProp, className }: TableHeadProps) {
  const { size, box, align } = useColumn({ flex, width, align: alignProp });
  const { labels, haptics } = React.useContext(TableContext);
  const label = (
    <Text variant="caption" weight="semibold" tone={sort ? 'ink' : 'ink-2'} numberOfLines={1} className={cx('flex-shrink', textAlign[align])}>
      {children}
    </Text>
  );
  if (!onSort) {
    return (
      <View role="columnheader" className={cx('justify-center', pad[size], className)} style={box}>
        {label}
      </View>
    );
  }
  return (
    <View role="columnheader" className={cx('justify-center', pad[size], 'py-1', className)} style={box}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={sort ? `${children}, ${labels[sort]}` : children}
        onPress={() => {
          if (haptics) Haptics.selectionAsync().catch(() => {});
          onSort();
        }}
        className={cx(
          '-mx-2 flex-row items-center gap-1 self-start rounded-pill px-2 py-1.5 active:bg-fill-press',
          align === 'end' && 'flex-row-reverse self-end',
          align === 'center' && 'self-center',
        )}
      >
        {label}
        <SortArrow sort={sort} />
      </Pressable>
    </View>
  );
}

export interface TableCellProps extends TableColumn {
  /** Text (styled for you) or your own views: a Badge, an Avatar, a Checkbox… */
  children?: React.ReactNode;
  className?: string;
}

/** One cell. Text and numbers are set in the table's type, numbers in tabular figures. */
export function TableCell({ children, flex, width, align: alignProp, className }: TableCellProps) {
  const { size, box, align } = useColumn({ flex, width, align: alignProp });
  const section = React.useContext(SectionContext);
  const plain = typeof children === 'string' || typeof children === 'number';
  return (
    <View role="cell" className={cx('flex-row items-center', justify[align], pad[size], className)} style={box}>
      {plain ? (
        <Text
          variant="body-sm"
          weight={section === 'footer' ? 'semibold' : 'medium'}
          tone="ink"
          className={cx('flex-shrink', textAlign[align])}
          style={align === 'end' ? styles.tabular : undefined}
        >
          {children}
        </Text>
      ) : (
        children
      )}
    </View>
  );
}

/** In place of the rows when there are none: a centered message across the table. */
export function TableEmpty({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <View role="row" className={cx('items-center px-5 py-10', className)}>
      <View role="cell">
        {typeof children === 'string' ? (
          <Text variant="body-sm" weight="medium" className="text-center">
            {children}
          </Text>
        ) : (
          children
        )}
      </View>
    </View>
  );
}

/** What the table shows, under it. Give the Table the same text as accessibilityLabel. */
export function TableCaption({ children, className }: { children: string; className?: string }) {
  return (
    <Text variant="caption" weight="medium" className={cx('px-5 py-3', className)}>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  tabular: { fontVariant: ['tabular-nums'] },
});
