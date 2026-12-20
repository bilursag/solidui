'use client';

import * as React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Avatar, Button, Card, Switch } from '@bilursag/solidui-react';
import { DemoStatusBar } from '../marketing/demos';
import { money, type Order, type OrderStatus } from './demo-data';

const today = [12, 18, 15, 24, 21, 30, 27, 36, 41, 38, 46, 52];

/** A small sparkline in the text color of the card it sits on. Presentation only. */
function Sparkline() {
  const w = 120;
  const h = 32;
  const max = Math.max(...today);
  const d = today.map((v, i) => `${i ? 'L' : 'M'}${((i / (today.length - 1)) * w).toFixed(1)} ${(h - (v / max) * h + 2).toFixed(1)}`).join(' ');
  return (
    <svg viewBox={`0 0 ${w} ${h + 4}`} aria-hidden className="h-6 w-full overflow-visible">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" opacity="0.85" />
    </svg>
  );
}

/**
 * Halden's phone app, the same shop as the dashboard: today's revenue, the
 * orders waiting to ship (shipping one here updates the dashboard) and the
 * new-order alerts.
 */
export function DemoMobile({ orders, onStatus }: { orders: Order[]; onStatus: (id: string, status: OrderStatus) => void }) {
  const [alerts, setAlerts] = React.useState(true);
  const toShip = orders.filter((o) => o.status === 'paid');
  const id = React.useId();
  return (
    <div className="relative flex h-full flex-col gap-3 bg-canvas pb-(--sui-phone-safe-bottom) pt-(--sui-phone-safe-top) text-ink">
      <DemoStatusBar />
      <div className="flex items-center justify-between px-[6cqw]">
        <div className="flex flex-col">
          <span className="text-caption text-ink-2">Halden</span>
          <span className="font-heading text-title font-bold">Today</span>
        </div>
        <Avatar name="Maya Lind" size="sm" />
      </div>

      <Card variant="brand" padding="sm" className="mx-[6cqw] gap-1">
        <span className="text-caption">Revenue today</span>
        <div className="flex items-baseline justify-between gap-2">
          <span className="font-heading text-title font-bold tabular-nums">{money(1284)}</span>
          <span className="text-caption">+12%</span>
        </div>
        <Sparkline />
      </Card>

      <div className="flex min-h-0 flex-col gap-2 px-[6cqw]">
        <span className="text-label font-semibold">
          To ship <span className="font-medium text-ink-2">· {toShip.length}</span>
        </span>
        {toShip.length === 0 ? (
          <p className="flex items-center gap-2 py-2 text-caption text-ink-2">
            <CheckCircle2 aria-hidden className="size-4 text-success" /> All caught up.
          </p>
        ) : (
          <ul className="flex flex-col">
            {toShip.slice(0, 2).map((o) => (
              <li key={o.id} className="flex items-center gap-2 border-b border-line py-2 last:border-b-0">
                <div className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate text-label font-semibold">{o.customer}</span>
                  <span className="truncate text-caption text-ink-2">{o.item}</span>
                </div>
                <Button size="xs" variant="tinted" onClick={() => onStatus(o.id, 'shipped')} aria-label={`Ship order ${o.id} to ${o.customer}`}>
                  Ship
                </Button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mx-[6cqw] mt-auto flex items-center justify-between gap-3 rounded-row bg-fill px-3 py-2.5">
        <label htmlFor={id} className="truncate text-label font-semibold">Order alerts</label>
        <Switch id={id} size="sm" checked={alerts} onCheckedChange={setAlerts} />
      </div>
    </div>
  );
}
