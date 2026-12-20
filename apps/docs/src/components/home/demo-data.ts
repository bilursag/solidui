/*
 * Mock data for the homepage demo: "Halden", a fictional shop for home goods.
 * Nothing here is real: names, orders and figures are made up for the picture.
 */

export type OrderStatus = 'paid' | 'pending' | 'shipped' | 'refunded';

export type Order = {
  id: string;
  customer: string;
  city: string;
  item: string;
  total: number;
  status: OrderStatus;
  placed: string;
};

export const initialOrders: Order[] = [
  { id: '3207', customer: 'Lena Fischer', city: 'Berlin', item: 'Oak desk lamp', total: 189, status: 'paid', placed: '2 min ago' },
  { id: '3206', customer: 'Tomás Rivera', city: 'Valparaíso', item: 'Linen throw × 2', total: 128, status: 'pending', placed: '18 min ago' },
  { id: '3205', customer: 'Aiko Tanaka', city: 'Osaka', item: 'Ceramic vase', total: 64, status: 'paid', placed: '1 h ago' },
  { id: '3204', customer: 'Noah Bennett', city: 'Leeds', item: 'Walnut shelf', total: 240, status: 'shipped', placed: '2 h ago' },
  { id: '3203', customer: 'Priya Shah', city: 'Pune', item: 'Wool rug', total: 410, status: 'shipped', placed: '3 h ago' },
  { id: '3202', customer: 'Marco Ricci', city: 'Turin', item: 'Stoneware set', total: 96, status: 'refunded', placed: 'Yesterday' },
];

export const statusLabel: Record<OrderStatus, string> = {
  paid: 'Paid',
  pending: 'Pending',
  shipped: 'Shipped',
  refunded: 'Refunded',
};

/** Badge variants: the brand tint for the orders that need a hand, the status colors for the rest. */
export const statusVariant = {
  paid: 'brand',
  pending: 'warning',
  shipped: 'success',
  refunded: 'secondary',
} as const satisfies Record<OrderStatus, string>;

export type Period = '7d' | '30d' | '12m';

export const periods: Record<
  Period,
  { label: string; revenue: number; revenueDelta: number; orders: number; ordersDelta: number; aov: number; aovDelta: number; axis: string[]; series: number[] }
> = {
  '7d': {
    label: 'Last 7 days',
    revenue: 12480,
    revenueDelta: 8.2,
    orders: 96,
    ordersDelta: 4.1,
    aov: 130,
    aovDelta: 3.9,
    axis: ['Mon', 'Wed', 'Fri', 'Sun'],
    series: [1420, 1610, 1380, 1890, 1760, 2120, 2300],
  },
  '30d': {
    label: 'Last 30 days',
    revenue: 48920,
    revenueDelta: 12.6,
    orders: 371,
    ordersDelta: 9.4,
    aov: 132,
    aovDelta: 2.9,
    axis: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    series: [1310, 1450, 1390, 1580, 1520, 1700, 1660, 1810, 1750, 1930, 1880, 2050],
  },
  '12m': {
    label: 'Last 12 months',
    revenue: 512300,
    revenueDelta: 21.3,
    orders: 3874,
    ordersDelta: 17.8,
    aov: 132,
    aovDelta: 3.0,
    axis: ['Jan', 'Apr', 'Jul', 'Oct'],
    series: [31, 33, 35, 34, 38, 41, 40, 44, 46, 45, 49, 54],
  },
};

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
export const money = (n: number) => usd.format(n);
export const count = (n: number) => n.toLocaleString('en-US');
