'use client';

import * as React from 'react';
import { LayoutGrid, ListFilter, MoreHorizontal, Package, RotateCcw, Search, Store, Truck, UsersRound } from 'lucide-react';
import {
  Avatar, Badge, Button, Card, DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger, Input, NavItem, SegmentedControl, SegmentedControlItem,
  Table, TableBody, TableCell, TableEmpty, TableHead, TableHeader, TableRow, cn,
} from '@bilursag/solidui-react';
import {
  count, money, periods, statusLabel, statusVariant, type Order, type OrderStatus, type Period,
} from './demo-data';

export type View = 'overview' | 'orders' | 'customers';

const views: { id: View; label: string; icon: React.ReactNode }[] = [
  { id: 'overview', label: 'Overview', icon: <LayoutGrid /> },
  { id: 'orders', label: 'Orders', icon: <Package /> },
  { id: 'customers', label: 'Customers', icon: <UsersRound /> },
];

const allStatuses: OrderStatus[] = ['paid', 'pending', 'shipped', 'refunded'];

export interface DashboardProps {
  orders: Order[];
  onStatus: (id: string, status: OrderStatus) => void;
  period: Period;
  onPeriod: (p: Period) => void;
  view: View;
  onView: (v: View) => void;
  /** Where menus mount: inside the demo, so they take its brand and the core look. */
  portal: HTMLElement | null;
}

/** Halden's admin: a sidebar, then the overview (numbers, revenue, latest orders), the orders or the customers. */
export function DemoDashboard({ orders, onStatus, period, onPeriod, view, onView, portal }: DashboardProps) {
  const [query, setQuery] = React.useState('');
  const [shown, setShown] = React.useState<OrderStatus[]>(allStatuses);
  const q = query.trim().toLowerCase();
  const matches = (o: Order) => !q || `${o.customer} ${o.item} ${o.id} ${o.city}`.toLowerCase().includes(q);
  const toShip = orders.filter((o) => o.status === 'paid').length;
  const title = views.find((v) => v.id === view)!.label;

  return (
    <div className="@container/dash flex h-[30rem] bg-canvas text-ink">
      <aside className="hidden w-52 shrink-0 flex-col gap-6 bg-panel p-3 @2xl/dash:flex">
        <div className="flex items-center gap-2.5 px-2 pt-1">
          <span aria-hidden className="flex size-7 items-center justify-center rounded-row bg-brand text-on-brand [&_svg]:size-4">
            <Store />
          </span>
          <span className="text-label font-semibold">Halden</span>
        </div>
        <nav aria-label="Halden demo" className="flex flex-col gap-0.5">
          {views.map((v) => (
            <NavItem
              key={v.id}
              asChild
              size="sm"
              active={view === v.id}
              leading={v.icon}
              badge={v.id === 'orders' && toShip > 0 ? toShip : undefined}
            >
              <button type="button" onClick={() => onView(v.id)} className="w-full">
                {v.label}
              </button>
            </NavItem>
          ))}
        </nav>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col gap-4 overflow-hidden p-4 @3xl/dash:p-6">
        <div className="flex flex-wrap items-center gap-3">
          <div className="mr-auto flex min-w-0 flex-col">
            <span className="text-heading font-semibold">{title}</span>
            <span className="text-caption text-ink-2">
              {view === 'overview' ? periods[period].label : view === 'orders' ? `${toShip} to ship` : 'Your best customers first'}
            </span>
          </div>
          <Input
            size="sm"
            type="search"
            aria-label={`Search ${view === 'customers' ? 'customers' : 'orders'}`}
            placeholder={view === 'customers' ? 'Search customers' : 'Search orders'}
            leading={<Search />}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-44 @3xl/dash:w-52"
          />
          {view === 'overview' && (
            <SegmentedControl size="sm" aria-label="Period" value={period} onValueChange={(v) => onPeriod(v as Period)}>
              <SegmentedControlItem value="7d">7D</SegmentedControlItem>
              <SegmentedControlItem value="30d">30D</SegmentedControlItem>
              <SegmentedControlItem value="12m">12M</SegmentedControlItem>
            </SegmentedControl>
          )}
          {view === 'orders' && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button size="sm" variant="secondary">
                  <ListFilter /> Status{shown.length < allStatuses.length ? ` · ${shown.length}` : ''}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" container={portal} className="min-w-44">
                <DropdownMenuLabel>Show</DropdownMenuLabel>
                {allStatuses.map((s) => (
                  <DropdownMenuCheckboxItem
                    key={s}
                    checked={shown.includes(s)}
                    onCheckedChange={(on) => setShown((cur) => (on ? [...cur, s] : cur.filter((x) => x !== s)))}
                    onSelect={(e) => e.preventDefault()}
                  >
                    {statusLabel[s]}
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>

        {view === 'overview' && (
          <Overview period={period} orders={orders.filter(matches)} onStatus={onStatus} portal={portal} />
        )}
        {view === 'orders' && (
          <OrdersTable
            orders={orders.filter((o) => matches(o) && shown.includes(o.status))}
            onStatus={onStatus}
            portal={portal}
            full
          />
        )}
        {view === 'customers' && <Customers orders={orders.filter(matches)} />}
      </div>
    </div>
  );
}

function Delta({ value }: { value: number }) {
  return (
    <Badge variant="success" className="tabular-nums">
      +{value.toFixed(1)}%
    </Badge>
  );
}

function Overview({ period, orders, onStatus, portal }: { period: Period; orders: Order[]; onStatus: DashboardProps['onStatus']; portal: HTMLElement | null }) {
  const p = periods[period];
  const kpis = [
    { label: 'Revenue', value: money(p.revenue), delta: p.revenueDelta },
    { label: 'Orders', value: count(p.orders), delta: p.ordersDelta },
    { label: 'Average order', value: money(p.aov), delta: p.aovDelta },
  ];
  return (
    <div className="flex min-h-0 flex-col gap-3">
      <div className="grid grid-cols-3 gap-3">
        {kpis.map((k) => (
          <Card key={k.label} padding="sm" className="gap-1.5">
            <span className="text-caption text-ink-2">{k.label}</span>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="font-heading text-title font-bold tabular-nums">{k.value}</span>
              <Delta value={k.delta} />
            </div>
          </Card>
        ))}
      </div>
      <div className="grid min-h-0 gap-3 @4xl/dash:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <Card padding="sm" className="gap-2">
          <div className="flex items-center justify-between">
            <span className="text-label font-semibold">Revenue</span>
            <span className="text-caption text-ink-2">{p.label}</span>
          </div>
          <RevenueChart data={p.series} axis={p.axis} summary={`Revenue, ${p.label.toLowerCase()}: ${money(p.revenue)}, up ${p.revenueDelta}%`} />
        </Card>
        <OrdersTable orders={orders.slice(0, 4)} onStatus={onStatus} portal={portal} className="hidden @4xl/dash:block" />
      </div>
    </div>
  );
}

/** A presentation-only area chart in the brand color. Not a charting library: a path and a gradient. */
function RevenueChart({ data, axis, summary }: { data: number[]; axis: string[]; summary: string }) {
  const id = React.useId().replace(/:/g, '');
  const w = 400;
  const h = 150;
  const max = Math.max(...data) * 1.08;
  const min = Math.min(...data) * 0.8;
  const pts = data.map((v, i) => [(i / (data.length - 1)) * w, h - ((v - min) / (max - min)) * h] as const);
  const line = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
  const [lx, ly] = pts[pts.length - 1];
  return (
    <figure className="flex flex-col gap-2">
      <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" role="img" aria-label={summary} className="h-36 w-full overflow-visible">
        <defs>
          <linearGradient id={`${id}f`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--sui-brand)" stopOpacity="0.2" />
            <stop offset="1" stopColor="var(--sui-brand)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((f) => (
          <line key={f} x1="0" x2={w} y1={h * f} y2={h * f} stroke="var(--sui-line)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        ))}
        <path d={`${line} L${w} ${h} L0 ${h} Z`} fill={`url(#${id}f)`} />
        <path d={line} fill="none" stroke="var(--sui-brand)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        <circle cx={lx} cy={ly} r="3.5" fill="var(--sui-surface)" stroke="var(--sui-brand)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
      <figcaption aria-hidden className="flex justify-between text-caption text-ink-2">
        {axis.map((a) => <span key={a}>{a}</span>)}
      </figcaption>
    </figure>
  );
}

function OrdersTable({
  orders, onStatus, portal, full, className,
}: { orders: Order[]; onStatus: DashboardProps['onStatus']; portal: HTMLElement | null; full?: boolean; className?: string }) {
  return (
    <Table size="sm" aria-label={full ? 'Orders' : 'Latest orders'} containerProps={{ className }}>
      <TableHeader>
        <TableRow>
          {full && <TableHead className="w-20">Order</TableHead>}
          <TableHead>Customer</TableHead>
          {full && <TableHead className="hidden @3xl/dash:table-cell">Placed</TableHead>}
          <TableHead>Status</TableHead>
          <TableHead align="end">Total</TableHead>
          <TableHead className="w-px"><span className="sr-only">Actions</span></TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {orders.length === 0 && <TableEmpty colSpan={full ? 6 : 4}>No orders match.</TableEmpty>}
        {orders.map((o) => (
          <TableRow key={o.id}>
            {full && <TableCell className="tabular-nums text-ink-2">#{o.id}</TableCell>}
            <TableCell>
              <div className="flex items-center gap-2.5">
                <Avatar name={o.customer} size="xs" className="hidden @xl/dash:inline-flex" />
                <div className="flex min-w-0 flex-col">
                  <span className="truncate font-semibold">{o.customer}</span>
                  <span className="truncate text-caption text-ink-2">{o.item}</span>
                </div>
              </div>
            </TableCell>
            {full && <TableCell className="hidden text-ink-2 @3xl/dash:table-cell">{o.placed}</TableCell>}
            <TableCell>
              <Badge variant={statusVariant[o.status]}>{statusLabel[o.status]}</Badge>
            </TableCell>
            <TableCell align="end" className="tabular-nums">{money(o.total)}</TableCell>
            <TableCell className="pe-2">
              <OrderMenu order={o} onStatus={onStatus} portal={portal} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

function OrderMenu({ order, onStatus, portal }: { order: Order; onStatus: DashboardProps['onStatus']; portal: HTMLElement | null }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon-sm" className="size-8" aria-label={`Actions for order ${order.id}`}>
          <MoreHorizontal />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" container={portal} className="min-w-48">
        <DropdownMenuLabel>Order #{order.id}</DropdownMenuLabel>
        <DropdownMenuItem leading={<Truck />} disabled={order.status !== 'paid'} onSelect={() => onStatus(order.id, 'shipped')}>
          Mark as shipped
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="danger" leading={<RotateCcw />} disabled={order.status === 'refunded'} onSelect={() => onStatus(order.id, 'refunded')}>
          Refund
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function Customers({ orders }: { orders: Order[] }) {
  const rows = [...orders].sort((a, b) => b.total - a.total);
  return (
    <Table size="sm" aria-label="Customers">
      <TableHeader>
        <TableRow>
          <TableHead>Customer</TableHead>
          <TableHead className="hidden @3xl/dash:table-cell">City</TableHead>
          <TableHead align="end">Spent</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.length === 0 && <TableEmpty colSpan={3}>No customers match.</TableEmpty>}
        {rows.map((o) => (
          <TableRow key={o.id}>
            <TableCell>
              <div className="flex items-center gap-2.5">
                <Avatar name={o.customer} size="xs" />
                <span className="truncate font-semibold">{o.customer}</span>
              </div>
            </TableCell>
            <TableCell className={cn('hidden text-ink-2 @3xl/dash:table-cell')}>{o.city}</TableCell>
            <TableCell align="end" className="tabular-nums">{money(o.total)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
