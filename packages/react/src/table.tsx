'use client';
import * as React from 'react';
import { cn } from './lib/cn.js';

export type TableSize = 'sm' | 'md';
export type TableAlign = 'start' | 'center' | 'end';
export type TableSort = 'ascending' | 'descending';

const SizeContext = React.createContext<TableSize>('md');

const pad: Record<TableSize, string> = {
  sm: 'px-4 py-2',
  md: 'px-5 py-3.5',
};

// A sortable head holds a button with its own padding, so the cell gives some back.
const sortPad: Record<TableSize, string> = {
  sm: 'px-4 py-1',
  md: 'px-5 py-2',
};

// A checkbox column stays narrow.
const checkboxColumn = '[&:has([data-slot=checkbox])]:w-px [&:has([data-slot=checkbox])]:pe-0';

const alignClass: Record<TableAlign, string> = {
  start: 'text-start',
  center: 'text-center',
  end: 'text-end',
};

export interface TableProps extends React.ComponentPropsWithoutRef<'table'> {
  /**
   * `card` (default): on a surface with the card radius and a soft shadow.
   * `plain`: no surface, for a table that already sits in a Card.
   */
  variant?: 'card' | 'plain';
  /** Row height: compact (sm) or comfortable (md, default). */
  size?: TableSize;
  /** Props for the box around the table, which scrolls sideways when the table is wider than it. */
  containerProps?: React.ComponentPropsWithoutRef<'div'>;
}

/**
 * Rows and columns of data, in a real <table>: screen readers announce the column
 * of each cell, and the header row tells them how to sort. Rows are split by a
 * hairline; the box scrolls sideways when the table is wider than the space.
 *
 *   <Table>
 *     <TableHeader>
 *       <TableRow>
 *         <TableHead>Order</TableHead>
 *         <TableHead align="end" sort="descending" onSort={…}>Total</TableHead>
 *       </TableRow>
 *     </TableHeader>
 *     <TableBody>
 *       <TableRow>
 *         <TableCell>#1042</TableCell>
 *         <TableCell align="end">$120.00</TableCell>
 *       </TableRow>
 *     </TableBody>
 *   </Table>
 */
export const Table = React.forwardRef<HTMLTableElement, TableProps>(
  ({ variant = 'card', size = 'md', containerProps, className, ...props }, ref) => (
    <SizeContext.Provider value={size}>
      <div
        data-slot="table-container"
        {...containerProps}
        className={cn(
          'relative w-full overflow-x-auto outline-none focus-visible:focus-ring',
          variant === 'card' && 'rounded-card bg-surface shadow-soft',
          containerProps?.className,
        )}
      >
        <table
          ref={ref}
          data-slot="table"
          className={cn('w-full caption-bottom border-collapse font-rounded text-body-sm text-ink', className)}
          {...props}
        />
      </div>
    </SizeContext.Provider>
  ),
);
Table.displayName = 'Table';

/** The header rows (<thead>): small, semibold labels in ink-2. */
export const TableHeader = React.forwardRef<HTMLTableSectionElement, React.ComponentPropsWithoutRef<'thead'>>(
  ({ className, ...props }, ref) => (
    <thead
      ref={ref}
      data-slot="table-header"
      className={cn('[&_tr]:border-b [&_tr]:border-line', className)}
      {...props}
    />
  ),
);
TableHeader.displayName = 'TableHeader';

/** The data rows (<tbody>). The last row has no hairline under it. */
export const TableBody = React.forwardRef<HTMLTableSectionElement, React.ComponentPropsWithoutRef<'tbody'>>(
  ({ className, ...props }, ref) => (
    <tbody ref={ref} data-slot="table-body" className={cn('[&_tr:last-child]:border-0', className)} {...props} />
  ),
);
TableBody.displayName = 'TableBody';

/** Totals under the data (<tfoot>): on the fill, in semibold. */
export const TableFooter = React.forwardRef<HTMLTableSectionElement, React.ComponentPropsWithoutRef<'tfoot'>>(
  ({ className, ...props }, ref) => (
    <tfoot
      ref={ref}
      data-slot="table-footer"
      className={cn('border-t border-line bg-fill font-semibold [&_tr]:border-0', className)}
      {...props}
    />
  ),
);
TableFooter.displayName = 'TableFooter';

export interface TableRowProps extends React.ComponentPropsWithoutRef<'tr'> {
  /** A chosen row (say, its checkbox is ticked): on the brand tint. */
  selected?: boolean;
}

export const TableRow = React.forwardRef<HTMLTableRowElement, TableRowProps>(({ selected, className, ...props }, ref) => (
  <tr
    ref={ref}
    data-slot="table-row"
    data-state={selected ? 'selected' : undefined}
    className={cn(
      'border-b border-line transition-colors duration-(--sui-dur-fast) data-[state=selected]:bg-brand-tint',
      className,
    )}
    {...props}
  />
));
TableRow.displayName = 'TableRow';

export interface TableHeadProps extends Omit<React.ComponentPropsWithoutRef<'th'>, 'align'> {
  /** Lines the label up: `end` for numbers, so they line up with their cells. Default `start`. */
  align?: TableAlign;
  /**
   * How the column is sorted now: `ascending`, `descending`, or false (not sorted).
   * It sets aria-sort, so screen readers say it.
   */
  sort?: TableSort | false;
  /**
   * Makes the label a button that sorts by this column. You decide the next order
   * (usually: not sorted → ascending → descending).
   */
  onSort?: () => void;
}

function SortIcon({ sort }: { sort: TableSort | false }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={cn('size-3.5 shrink-0 transition-transform duration-(--sui-dur-fast)', sort === 'descending' && 'rotate-180')}
    >
      {sort ? <path d="M12 19V5M6 11l6-6 6 6" /> : <path d="M8 9l4-4 4 4M8 15l4 4 4-4" />}
    </svg>
  );
}

/**
 * A column's label (<th scope="col">). With onSort it's a button with an arrow that
 * shows the order; the arrow of an unsorted column is faint until hovered.
 */
export const TableHead = React.forwardRef<HTMLTableCellElement, TableHeadProps>(
  ({ align = 'start', sort = false, onSort, scope = 'col', className, children, ...props }, ref) => {
    const size = React.useContext(SizeContext);
    return (
      <th
        ref={ref}
        scope={scope}
        aria-sort={sort || undefined}
        data-slot="table-head"
        className={cn(
          'whitespace-nowrap align-middle text-caption font-semibold text-ink-2',
          onSort ? sortPad[size] : pad[size],
          alignClass[align],
          checkboxColumn,
          className,
        )}
        {...props}
      >
        {onSort ? (
          <button
            type="button"
            onClick={onSort}
            className={cn(
              'group/sort -mx-2 inline-flex cursor-pointer items-center gap-1 rounded-pill px-2 py-1 outline-none',
              'transition-colors duration-(--sui-dur-fast) hover:bg-fill hover:text-ink active:bg-fill-press focus-visible:focus-ring',
              sort && 'text-ink',
              align === 'end' && 'flex-row-reverse',
            )}
          >
            {children}
            <span className={cn('flex', !sort && 'opacity-40 group-hover/sort:opacity-100')}>
              <SortIcon sort={sort} />
            </span>
          </button>
        ) : (
          children
        )}
      </th>
    );
  },
);
TableHead.displayName = 'TableHead';

export interface TableCellProps extends Omit<React.ComponentPropsWithoutRef<'td'>, 'align'> {
  /** `end` for numbers and amounts: they line up, with tabular figures. Default `start`. */
  align?: TableAlign;
}

export const TableCell = React.forwardRef<HTMLTableCellElement, TableCellProps>(
  ({ align = 'start', className, ...props }, ref) => {
    const size = React.useContext(SizeContext);
    return (
      <td
        ref={ref}
        data-slot="table-cell"
        className={cn(
          'align-middle font-medium',
          pad[size],
          alignClass[align],
          align === 'end' && 'tabular-nums',
          checkboxColumn,
          className,
        )}
        {...props}
      />
    );
  },
);
TableCell.displayName = 'TableCell';

export interface TableEmptyProps extends React.ComponentPropsWithoutRef<'td'> {
  /** How many columns the table has, so the message spans them all. */
  colSpan: number;
}

/** In place of the rows when there are none: one centered cell across every column. */
export const TableEmpty = React.forwardRef<HTMLTableCellElement, TableEmptyProps>(({ className, ...props }, ref) => (
  <tr data-slot="table-empty">
    <td ref={ref} className={cn('px-5 py-10 text-center font-medium text-ink-2', className)} {...props} />
  </tr>
));
TableEmpty.displayName = 'TableEmpty';

/** What the table shows, under it (<caption>). Screen readers use it as the table's name. */
export const TableCaption = React.forwardRef<HTMLTableCaptionElement, React.ComponentPropsWithoutRef<'caption'>>(
  ({ className, ...props }, ref) => (
    <caption
      ref={ref}
      data-slot="table-caption"
      className={cn('px-5 py-3 text-start text-caption font-medium text-ink-2', className)}
      {...props}
    />
  ),
);
TableCaption.displayName = 'TableCaption';
