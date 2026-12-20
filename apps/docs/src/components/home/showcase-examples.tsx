'use client';

import * as React from 'react';
import { Check, Coffee, Copy, ImagePlus, MoreHorizontal, Send, Sofa, Trash2 } from 'lucide-react';
import {
  Alert, AlertDescription, AlertTitle, Avatar, Badge, Button, Calendar, Checkbox, DropdownMenu, DropdownMenuContent,
  DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger, Field, Fieldset, FileUpload, Input, Progress,
  QuantityStepper, RadioGroup, RadioGroupItem, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Switch,
  cn, toast, type AvatarStatus, type DateRange, type FileRejectReason,
} from '@bilursag/solidui-react';

/*
 * The homepage component showcase: six small, working compositions of core
 * components. Everything is local state with mock data; nothing is sent.
 */

const demoNote = 'Demo data: nothing is sent.';
const money = (n: number) => `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

/** Runs `fn` after `ms`, unless the component has gone by then. */
function useLater() {
  const timers = React.useRef(new Set<ReturnType<typeof setTimeout>>());
  React.useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);
  return React.useCallback((fn: () => void, ms: number) => {
    const t = setTimeout(() => {
      timers.current.delete(t);
      fn();
    }, ms);
    timers.current.add(t);
  }, []);
}

const subscribeNothing = () => () => {};
/** False on the server and in the first client render, true after: for what depends on today's date. */
function useHydrated() {
  return React.useSyncExternalStore(subscribeNothing, () => true, () => false);
}

/** The title and the line under it at the top of an example, in the core type. */
function ExampleHeader({ title, description, children }: { title: string; description?: string; children?: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="flex min-w-0 flex-col gap-0.5">
        <h3 className="truncate text-heading font-semibold text-ink">{title}</h3>
        {description && <p className="text-body-sm font-medium text-ink-2">{description}</p>}
      </div>
      {children}
    </div>
  );
}

// ── 1. Account settings ─────────────────────────────────────────────────────

const savedProfile = { name: 'Maya Lind', email: 'maya@halden.app' };
const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export function AccountSettings() {
  const later = useLater();
  const [profile, setProfile] = React.useState(savedProfile);
  const [name, setName] = React.useState(savedProfile.name);
  const [email, setEmail] = React.useState(savedProfile.email);
  const [saving, setSaving] = React.useState(false);

  const nameError = name.trim() ? undefined : 'Your name can’t be empty.';
  const emailError = isEmail(email.trim()) ? undefined : 'Enter an email like name@example.com.';
  const dirty = name.trim() !== profile.name || email.trim() !== profile.email;
  const verified = email.trim() === savedProfile.email;

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dirty || nameError || emailError) return;
    setSaving(true);
    later(() => {
      setProfile({ name: name.trim(), email: email.trim() });
      setSaving(false);
      toast.success('Profile saved', { description: verified ? demoNote : 'We’d send a link to confirm the new email. ' + demoNote });
    }, 900);
  };
  const reset = () => {
    setName(profile.name);
    setEmail(profile.email);
  };

  return (
    <form onSubmit={save} noValidate className="flex flex-1 flex-col gap-5">
      <div className="flex items-center gap-3">
        <Avatar size="lg" name={name.trim() || profile.name} />
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <div className="flex min-w-0 items-center gap-2">
            <h3 className="truncate text-heading font-semibold text-ink">{name.trim() || profile.name}</h3>
            <Badge variant="brand" className="shrink-0">Pro</Badge>
          </div>
          <div className="flex min-w-0 items-center gap-2">
            <span className="truncate text-caption font-medium text-ink-2">{email.trim() || profile.email}</span>
            <Badge variant={verified ? 'success' : 'warning'} className="shrink-0">{verified ? 'Verified' : 'Unverified'}</Badge>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <Field label="Name" error={name !== profile.name ? nameError : undefined}>
          <Input size="sm" value={name} onChange={(e) => setName(e.target.value)} autoComplete="off" />
        </Field>
        <Field label="Email" error={email !== profile.email ? emailError : undefined}>
          <Input size="sm" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="off" />
        </Field>
      </div>
      <div className="mt-auto flex justify-end gap-2">
        <Button type="button" variant="ghost" size="sm" disabled={!dirty || saving} onClick={reset}>
          Cancel
        </Button>
        <Button type="submit" size="sm" loading={saving} disabled={!dirty || !!nameError || !!emailError}>
          Save changes
        </Button>
      </div>
    </form>
  );
}

// ── 2. Calendar and date selection ──────────────────────────────────────────

const nightly = 180;
const dayMs = 86_400_000;
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
// Rounded: a night across a daylight-saving change is 23 or 25 hours.
const nightsOf = (r: DateRange | null) => (r?.from && r.to ? Math.round((r.to.getTime() - r.from.getTime()) / dayMs) : 0);
const shortDate = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' });

export function StayBooking() {
  const hydrated = useHydrated();
  const later = useLater();
  const today = React.useMemo(() => (hydrated ? addDays(new Date(), 0) : null), [hydrated]);
  // Until the visitor picks, a stay is suggested once their own today is known: the
  // second weekend of next month, Friday to Monday, so the month shown is all open.
  const suggested = React.useMemo<DateRange | null>(() => {
    if (!today) return null;
    const first = new Date(today.getFullYear(), today.getMonth() + 1, 1);
    const friday = addDays(first, ((5 - first.getDay() + 7) % 7) + 7);
    return { from: friday, to: addDays(friday, 3) };
  }, [today]);
  const [picked, setPicked] = React.useState<DateRange | null>(null);
  const stay = picked ?? suggested;
  const [state, setState] = React.useState<'idle' | 'holding' | 'held'>('idle');

  const nights = nightsOf(stay);
  const choose = (range: DateRange) => {
    setPicked(range);
    setState('idle');
  };
  const reserve = () => {
    if (!stay?.from || !stay.to) return;
    const dates = `${shortDate.format(stay.from)} – ${shortDate.format(stay.to)}`;
    setState('holding');
    later(() => {
      setState('held');
      toast.success('Fjord cabin held for you', { description: `${dates}. ${demoNote}` });
    }, 800);
  };

  return (
    <div className="flex flex-1 flex-col gap-4">
      <ExampleHeader title="Fjord cabin" description={`${money(nightly).replace('.00', '')} a night · Sleeps 4`}>
        {state === 'held' && <Badge variant="success">Held</Badge>}
      </ExampleHeader>
      <div className="flex justify-center">
        {today ? (
          <Calendar mode="range" value={stay} onValueChange={choose} min={today} locale="en-US" />
        ) : (
          // The calendar's size, until the visitor's today is known.
          <div aria-hidden className="h-[19.5rem] w-full" />
        )}
      </div>
      <div className="mt-auto flex items-center justify-between gap-3">
        <div className="flex min-w-0 flex-col" aria-live="polite">
          <span className="font-heading text-body font-bold tabular-nums text-ink">{nights ? money(nights * nightly) : '—'}</span>
          <span className="text-caption font-medium text-ink-2">
            {nights ? `${nights} ${nights === 1 ? 'night' : 'nights'}, before taxes` : 'Pick your check-out day'}
          </span>
        </div>
        <Button size="sm" onClick={reserve} disabled={!nights || state === 'held'} loading={state === 'holding'}>
          {state === 'held' ? 'Reserved' : 'Reserve'}
        </Button>
      </div>
    </div>
  );
}

// ── 3. Notification preferences ─────────────────────────────────────────────

const topicsList = [
  { id: 'mentions', label: 'Mentions and replies' },
  { id: 'orders', label: 'New orders' },
  { id: 'stock', label: 'Low stock' },
  { id: 'product', label: 'Product updates' },
] as const;
type Topic = (typeof topicsList)[number]['id'];

const deliveries = [
  { value: 'instant', label: 'As they happen', summary: 'as they happen' },
  { value: 'daily', label: 'Daily digest', summary: 'in a daily digest' },
  { value: 'weekly', label: 'Weekly digest', summary: 'in a weekly digest' },
] as const;

function OptionLabel({ control, children }: { control: React.ReactNode; children: React.ReactNode }) {
  return (
    <label className="flex cursor-pointer items-center gap-3 text-body-sm font-medium text-ink has-disabled:cursor-not-allowed has-disabled:text-ink-3">
      {control}
      {children}
    </label>
  );
}

export function NotificationPreferences() {
  const switchId = React.useId();
  const [enabled, setEnabled] = React.useState(true);
  const [topics, setTopics] = React.useState<Record<Topic, boolean>>({ mentions: true, orders: true, stock: false, product: false });
  const [delivery, setDelivery] = React.useState<string>('daily');

  const chosen = topicsList.filter((t) => topics[t.id]).map((t) => t.label.toLowerCase());
  const when = deliveries.find((d) => d.value === delivery)?.summary;
  const summary = !enabled
    ? 'Paused. Nothing reaches you until you turn them back on.'
    : chosen.length === 0
      ? 'No topics chosen: you won’t hear from us.'
      : `${chosen.join(', ').replace(/^./, (c) => c.toUpperCase())}, ${when}.`;

  return (
    <div className="flex flex-1 flex-col gap-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-0.5">
          <h3 className="text-heading font-semibold text-ink">
            <label htmlFor={switchId} className="cursor-pointer">Notifications</label>
          </h3>
          <p className="text-body-sm font-medium text-ink-2">Choose what reaches you, and when.</p>
        </div>
        <Switch id={switchId} size="sm" checked={enabled} onCheckedChange={setEnabled} />
      </div>
      <Fieldset legend="Notify me about" disabled={!enabled} className="gap-2.5">
        {topicsList.map((t) => (
          <OptionLabel
            key={t.id}
            control={<Checkbox size="sm" checked={topics[t.id]} onCheckedChange={(on) => setTopics((all) => ({ ...all, [t.id]: on }))} />}
          >
            {t.label}
          </OptionLabel>
        ))}
      </Fieldset>
      <Field label="Delivery">
        <RadioGroup size="sm" value={delivery} onValueChange={setDelivery} disabled={!enabled} className="gap-2.5">
          {deliveries.map((d) => (
            <OptionLabel key={d.value} control={<RadioGroupItem value={d.value} />}>
              {d.label}
            </OptionLabel>
          ))}
        </RadioGroup>
      </Field>
      <p aria-live="polite" className="mt-auto rounded-item bg-fill px-3 py-2 text-caption font-medium text-ink-2">
        {summary}
      </p>
    </div>
  );
}

// ── 4. Team management ──────────────────────────────────────────────────────

type Role = 'owner' | 'admin' | 'member' | 'viewer';
const roleLabel: Record<Role, string> = { owner: 'Owner', admin: 'Admin', member: 'Member', viewer: 'Viewer' };
interface Member {
  id: string;
  name: string;
  email: string;
  role: Role;
  status?: AvatarStatus;
  invited?: boolean;
  you?: boolean;
}
const initialTeam: Member[] = [
  { id: 'maya', name: 'Maya Lind', email: 'maya@halden.app', role: 'owner', status: 'online', you: true },
  { id: 'jonas', name: 'Jonas Weber', email: 'jonas@halden.app', role: 'admin', status: 'away' },
  { id: 'sofia', name: 'Sofía Marín', email: 'sofia@halden.app', role: 'member', status: 'online' },
  { id: 'lee', name: 'lee@studio.jp', email: 'lee@studio.jp', role: 'viewer', invited: true },
];
const seats = 5;

export function TeamManagement({ portal }: { portal: HTMLElement | null }) {
  const [team, setTeam] = React.useState(initialTeam);
  const [invite, setInvite] = React.useState('');
  const [inviteError, setInviteError] = React.useState<string>();
  const errorId = React.useId();
  const full = team.length >= seats;

  const update = (id: string, patch: Partial<Member>) => setTeam((all) => all.map((m) => (m.id === id ? { ...m, ...patch } : m)));
  const remove = (member: Member) => {
    const index = team.findIndex((m) => m.id === member.id);
    setTeam((all) => all.filter((m) => m.id !== member.id));
    toast({
      title: member.invited ? `Invite for ${member.name} canceled` : `${member.name} removed`,
      description: demoNote,
      action: {
        label: 'Undo',
        altText: `Undo removing ${member.name}`,
        onClick: () => setTeam((all) => (all.some((m) => m.id === member.id) ? all : [...all.slice(0, index), member, ...all.slice(index)])),
      },
    });
  };
  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const email = invite.trim().toLowerCase();
    if (!isEmail(email)) return setInviteError('Enter an email like name@example.com.');
    if (team.some((m) => m.email === email)) return setInviteError('They’re already on the team.');
    setTeam((all) => [...all, { id: email, name: email, email, role: 'member', invited: true }]);
    setInvite('');
    setInviteError(undefined);
    toast.success(`Invite sent to ${email}`, { description: demoNote });
  };

  return (
    <div className="flex flex-1 flex-col gap-4">
      <ExampleHeader title="Team" description={`${team.length} of ${seats} seats used`} />
      <form onSubmit={send} noValidate className="flex flex-col gap-1.5">
        <div className="flex gap-2">
          <Input
            size="sm"
            type="email"
            value={invite}
            onChange={(e) => {
              setInvite(e.target.value);
              setInviteError(undefined);
            }}
            placeholder={full ? 'All seats are taken' : 'name@company.com'}
            aria-label="Email to invite"
            aria-invalid={!!inviteError || undefined}
            aria-describedby={inviteError ? errorId : undefined}
            disabled={full}
            className="min-w-0 flex-1"
          />
          <Button type="submit" size="sm" variant="secondary" disabled={full}>
            Invite
          </Button>
        </div>
        {inviteError && (
          <p id={errorId} className="px-1 text-caption font-medium text-danger-ink">
            {inviteError}
          </p>
        )}
      </form>
      <ul className="-mx-1 flex flex-col" aria-label="Team members">
        {team.map((m) => (
          <li key={m.id} className="flex items-center gap-2 rounded-item px-1 py-2 @[22rem]/tile:gap-3">
            <Avatar size="sm" name={m.invited ? undefined : m.name} alt={m.name} status={m.status} fallback={m.invited ? <Send className="size-3.5" /> : undefined} />
            <div className="flex min-w-0 flex-1 flex-col">
              {/*
                Where the tile has room, at the desktop type size, "(you)" sits
                by the name and the email shows whole. Elsewhere "You ·" comes
                before the email, which may then be cut: the full address stays
                in the text read out and in title (and in Copy email for others).
              */}
              <span className="flex min-w-0 items-baseline gap-1.5">
                <span className="truncate text-body-sm font-semibold text-ink">{m.name}</span>
                {m.you && <span className="hidden shrink-0 text-caption font-medium text-ink-2 sm:@[22rem]/tile:inline">(you)</span>}
              </span>
              {m.invited ? (
                <Badge variant="warning" className="mt-0.5 self-start">Invited</Badge>
              ) : (
                <span title={m.email} className="truncate text-caption font-medium text-ink-2">
                  {m.you && <span className="sm:@[22rem]/tile:hidden">You · </span>}
                  {m.email}
                </span>
              )}
            </div>
            <Select
              value={m.role}
              onValueChange={(role) => {
                update(m.id, { role: role as Role });
                toast({
                  title: `${m.invited ? m.email : m.name.split(' ')[0]} is now ${role === 'admin' ? 'an' : 'a'} ${roleLabel[role as Role].toLowerCase()}`,
                  description: demoNote,
                });
              }}
              disabled={m.role === 'owner'}
            >
              <SelectTrigger size="sm" aria-label={`Role of ${m.name}`} className="w-[7.25rem] shrink-0 px-3 @[22rem]/tile:w-[7.5rem] @[22rem]/tile:pl-4">
                <SelectValue />
              </SelectTrigger>
              <SelectContent container={portal} align="end">
                {m.role === 'owner' && <SelectItem value="owner">Owner</SelectItem>}
                <SelectItem value="admin">Admin</SelectItem>
                <SelectItem value="member">Member</SelectItem>
                <SelectItem value="viewer">Viewer</SelectItem>
              </SelectContent>
            </Select>
            {m.you ? (
              <span aria-hidden className="size-control-sm shrink-0" />
            ) : (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon-sm" aria-label={`Actions for ${m.name}`} className="shrink-0">
                    <MoreHorizontal />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent container={portal} align="end">
                  {m.invited && (
                    <DropdownMenuItem leading={<Send />} onSelect={() => toast.success(`Invite sent again to ${m.email}`, { description: demoNote })}>
                      Resend invite
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem
                    leading={<Copy />}
                    onSelect={() => {
                      void navigator.clipboard?.writeText(m.email).catch(() => {});
                      toast({ title: `Copied ${m.email}` });
                    }}
                  >
                    Copy email
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem variant="danger" leading={<Trash2 />} onSelect={() => remove(m)}>
                    {m.invited ? 'Cancel invite' : 'Remove from team'}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

// ── 5. Checkout ─────────────────────────────────────────────────────────────

const bag = [
  { id: 'throw', name: 'Linen throw', variant: 'Oat', price: 68, icon: Sofa },
  { id: 'mugs', name: 'Stoneware mugs', variant: 'Set of 2', price: 42, icon: Coffee },
] as const;
const promoCode = 'SOLID10';
const freeShippingFrom = 150;

export function Checkout() {
  const later = useLater();
  const [qty, setQty] = React.useState<Record<string, number>>({ throw: 1, mugs: 1 });
  const [code, setCode] = React.useState('');
  const [promo, setPromo] = React.useState(false);
  const [codeError, setCodeError] = React.useState<string>();
  const [state, setState] = React.useState<'cart' | 'paying' | 'paid'>('cart');

  const subtotal = bag.reduce((sum, item) => sum + item.price * qty[item.id], 0);
  const discount = promo ? Math.round(subtotal * 10) / 100 : 0;
  const shipping = subtotal >= freeShippingFrom ? 0 : 8;
  const total = subtotal - discount + shipping;

  const apply = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.trim().toUpperCase() === promoCode) {
      setPromo(true);
      setCodeError(undefined);
    } else setCodeError(code.trim() ? 'That code isn’t valid.' : 'Enter a code first.');
  };
  const pay = () => {
    setState('paying');
    later(() => {
      setState('paid');
      toast.success('Payment complete', { description: `${money(total)} · ${demoNote}` });
    }, 1200);
  };
  const restart = () => {
    setQty({ throw: 1, mugs: 1 });
    setCode('');
    setPromo(false);
    setState('cart');
  };

  const paid = state === 'paid';
  return (
    // Both views share one cell, so the card keeps its height when the order is placed.
    <div className="grid flex-1 [&>*]:col-start-1 [&>*]:row-start-1">
      <div className={cn('flex flex-col gap-4', paid && 'invisible')} aria-hidden={paid || undefined}>
        <ExampleHeader title="Your bag" description={shipping ? `Free shipping from ${money(freeShippingFrom).replace('.00', '')}` : 'Free shipping included'} />
        <ul className="flex flex-col gap-3">
          {bag.map((item) => (
            <li key={item.id} className="flex items-center gap-3">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-item bg-brand-tint text-brand-ink">
                <item.icon className="size-5" />
              </span>
              <div className="flex min-w-0 flex-1 flex-col">
                <span className="truncate text-body-sm font-semibold text-ink">{item.name}</span>
                <span className="truncate text-caption font-medium text-ink-2">
                  {item.variant} · {money(item.price)}
                </span>
              </div>
              <QuantityStepper
                size="sm"
                min={1}
                max={9}
                value={qty[item.id]}
                onValueChange={(n) => setQty((all) => ({ ...all, [item.id]: n }))}
                decrementLabel={`One less ${item.name}`}
                incrementLabel={`One more ${item.name}`}
                disabled={state !== 'cart'}
              />
            </li>
          ))}
        </ul>
        {promo ? (
          <div className="flex items-center justify-between gap-2">
            <Badge variant="success">
              <Check /> {promoCode} · 10% off
            </Badge>
            <Button variant="link" size="xs" onClick={() => setPromo(false)} disabled={state !== 'cart'}>
              Remove
            </Button>
          </div>
        ) : (
          <form onSubmit={apply} noValidate className="flex flex-col gap-1.5">
            <div className="flex gap-2">
              <Input
                size="sm"
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  setCodeError(undefined);
                }}
                placeholder={`Try ${promoCode}`}
                aria-label="Promo code"
                aria-invalid={!!codeError || undefined}
                className="min-w-0 flex-1"
                disabled={state !== 'cart'}
              />
              <Button type="submit" size="sm" variant="secondary" disabled={state !== 'cart'}>
                Apply
              </Button>
            </div>
            {codeError && <p role="alert" className="px-1 text-caption font-medium text-danger-ink">{codeError}</p>}
          </form>
        )}
        <dl className="flex flex-col gap-1.5 text-body-sm font-medium text-ink-2 tabular-nums">
          <div className="flex justify-between"><dt>Subtotal</dt><dd>{money(subtotal)}</dd></div>
          {promo && <div className="flex justify-between"><dt>Discount</dt><dd className="text-success-ink">−{money(discount)}</dd></div>}
          <div className="flex justify-between"><dt>Shipping</dt><dd>{shipping ? money(shipping) : 'Free'}</dd></div>
          <div className="flex justify-between pt-1 font-heading text-body font-bold text-ink"><dt>Total</dt><dd>{money(total)}</dd></div>
        </dl>
        <Button className="mt-auto" block onClick={pay} loading={state === 'paying'}>
          Pay {money(total)}
        </Button>
      </div>
      {paid && (
        <div className="flex flex-col items-center justify-center gap-4 text-center" role="status">
          <span className="flex size-14 items-center justify-center rounded-full bg-success-tint text-success-ink">
            <Check className="size-7" strokeWidth={2.5} />
          </span>
          <div className="flex flex-col gap-1">
            <h3 className="text-heading font-semibold text-ink">Payment complete</h3>
            <p className="text-body-sm font-medium text-ink-2">Order #3208 · {money(total)}. A receipt is on its way.</p>
          </div>
          <Button variant="secondary" size="sm" onClick={restart}>
            Start over
          </Button>
        </div>
      )}
    </div>
  );
}

// ── 6. File upload ──────────────────────────────────────────────────────────

const maxFiles = 3;
const maxSize = 5_000_000;
const rejectMessage: Record<FileRejectReason, (name: string) => string> = {
  type: (name) => `${name} isn’t an image. Try a PNG, JPG, WebP or SVG.`,
  size: (name) => `${name} is over 5 MB.`,
  duplicate: (name) => `${name} is already on the list.`,
  max: () => `Up to ${maxFiles} images at a time.`,
};

/** A small picture drawn on the spot, so the demo can be tried without picking a file. */
function sampleImage(name: string, background: string, shape: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="360" viewBox="0 0 480 360"><rect width="480" height="360" fill="${background}"/><circle cx="300" cy="150" r="80" fill="${shape}"/><rect x="90" y="200" width="200" height="90" rx="12" fill="${shape}" opacity=".55"/></svg>`;
  return new File([svg], name, { type: 'image/svg+xml' });
}

/** Pretends to upload each file: a bit more every few hundred milliseconds. */
function useFakeUpload(files: File[]) {
  const [sent, setSent] = React.useState(() => new Map<File, number>());
  React.useEffect(() => {
    if (files.every((f) => (sent.get(f) ?? 0) >= 100)) return;
    const timer = setTimeout(() => {
      setSent((prev) => {
        const next = new Map(prev);
        for (const f of files) next.set(f, Math.min(100, (prev.get(f) ?? 0) + 12 + Math.random() * 18));
        return next;
      });
    }, 300);
    return () => clearTimeout(timer);
  }, [files, sent]);
  return sent;
}

export function AssetUpload() {
  const [files, setFiles] = React.useState<File[]>([]);
  const [rejected, setRejected] = React.useState<string>();
  const sent = useFakeUpload(files);
  const progressOf = (f: File) => sent.get(f) ?? 0;
  const total = files.length ? files.reduce((sum, f) => sum + progressOf(f), 0) / files.length : 0;
  const done = files.length > 0 && total >= 100;

  // One toast per finished batch.
  const announced = React.useRef('');
  React.useEffect(() => {
    const batch = files.map((f) => `${f.name}:${f.size}`).join('|');
    if (done && announced.current !== batch) {
      announced.current = batch;
      toast.success(`${files.length} ${files.length === 1 ? 'image' : 'images'} uploaded`, {
        description: 'Demo: the files never leave your browser.',
      });
    }
  }, [done, files]);

  const addSamples = () => {
    setRejected(undefined);
    const samples = [
      sampleImage('storefront.svg', '#e8e2d6', '#b08a5a'),
      sampleImage('mug-set.svg', '#dfe6e2', '#4f7a68'),
    ].filter((s) => !files.some((f) => f.name === s.name));
    setFiles((all) => [...all, ...samples].slice(0, maxFiles));
  };

  return (
    <div className="flex flex-1 flex-col gap-4">
      <ExampleHeader title="Upload images" description="For your storefront’s gallery." />
      <FileUpload
        role="group"
        aria-label="Images"
        accept="image/*"
        maxFiles={maxFiles}
        maxSize={maxSize}
        value={files}
        onValueChange={(next) => {
          setFiles(next);
          setRejected(undefined);
        }}
        onReject={(file, reason) => setRejected(rejectMessage[reason](file.name))}
        progress={progressOf}
        description={`Images up to 5 MB, ${maxFiles} at most.`}
      />
      {files.length === 0 && (
        <p className="-mt-1 flex items-center justify-center gap-1.5 text-caption font-medium text-ink-2">
          No images at hand?
          <Button variant="link" size="xs" onClick={addSamples}>
            <ImagePlus /> Use two samples
          </Button>
        </p>
      )}
      {rejected && (
        <Alert variant="danger" onDismiss={() => setRejected(undefined)}>
          <AlertTitle>Not added</AlertTitle>
          <AlertDescription>{rejected}</AlertDescription>
        </Alert>
      )}
      {files.length > 0 &&
        (done ? (
          <Alert variant="success">
            <AlertTitle>Ready to publish</AlertTitle>
            <AlertDescription>
              {files.length} {files.length === 1 ? 'image is' : 'images are'} on your storefront draft.
            </AlertDescription>
          </Alert>
        ) : (
          <Progress
            value={total}
            label={`Uploading ${files.length} ${files.length === 1 ? 'image' : 'images'}`}
            showValue
          />
        ))}
    </div>
  );
}
