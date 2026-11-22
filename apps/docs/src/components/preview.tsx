'use client';

import * as React from 'react';
import { useTheme } from 'next-themes';
import { Bell, Heart, Mail, ShoppingBag } from 'lucide-react';
import {
  Badge, Button, Card, CardDescription, CardFooter, CardHeader, CardTitle, Field, Input, cn,
} from '@bilursag/solidui-react';
import { themeVars, type ColorScheme, type Theme } from '@bilursag/solidui-tokens';

/** The page's resolved scheme, or null before hydration (so server and client render the same). */
export function useScheme(): ColorScheme | null {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return resolvedTheme === 'dark' ? 'dark' : 'light';
}

/**
 * An area painted with `theme` in `scheme`: the scheme class picks the base
 * variables and the inline style overrides the brand ones.
 */
export function Themed({
  theme, scheme, className, children,
}: { theme?: Theme; scheme: ColorScheme | null; className?: string; children: React.ReactNode }) {
  return (
    <div
      className={cn(scheme ?? undefined, 'bg-canvas text-ink', className)}
      style={theme && scheme ? (themeVars(theme, scheme) as React.CSSProperties) : undefined}
    >
      {children}
    </div>
  );
}

/** A small app screen made only of SolidUI components. */
export function Preview({ compact }: { compact?: boolean }) {
  const [liked, setLiked] = React.useState(false);
  const [paying, setPaying] = React.useState(false);
  return (
    <div className="flex flex-col gap-4 font-rounded">
      <div className="flex items-center justify-between gap-3 overflow-hidden rounded-card bg-brand-gradient p-5 text-on-brand shadow-soft">
        <div className="flex min-w-0 flex-col">
          <span className="text-caption font-semibold opacity-85">Good evening</span>
          <span className="truncate font-heading text-title font-bold">Your orders</span>
        </div>
        <Button variant="surface" size="icon-sm" aria-label="Notifications" className="shrink-0">
          <Bell />
        </Button>
      </div>

      <Card padding="sm" className="gap-4">
        <CardHeader>
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-col gap-1">
              <CardTitle>Cloud Lamp</CardTitle>
              <CardDescription>Warm white · 2 items</CardDescription>
            </div>
            <Badge variant="success">Paid</Badge>
          </div>
        </CardHeader>
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            loading={paying}
            onClick={() => { setPaying(true); setTimeout(() => setPaying(false), 1400); }}
          >
            <ShoppingBag /> Buy again
          </Button>
          <Button
            size="icon-sm"
            variant="secondary"
            aria-label={liked ? 'Remove from favorites' : 'Add to favorites'}
            aria-pressed={liked}
            onClick={() => setLiked((l) => !l)}
          >
            <Heart className={cn(liked && 'fill-current text-danger')} />
          </Button>
          {!compact && <Button size="sm" variant="ghost">Details</Button>}
        </div>
      </Card>

      {!compact && (
        <Card padding="sm">
          <Field label="Email" hint="We'll send the receipt here.">
            <Input type="email" placeholder="you@example.com" leading={<Mail />} />
          </Field>
          <Field label="Promo code" optional error="This code has expired.">
            <Input size="sm" defaultValue="SUMMER25" className="font-mono uppercase" />
          </Field>
        </Card>
      )}

      <Card variant="brand" padding="sm">
        <CardHeader>
          <CardTitle>Free shipping</CardTitle>
          <CardDescription>On every order over $40 this week.</CardDescription>
        </CardHeader>
        <CardFooter className="pt-0">
          <Button variant="surface" size="xs">Shop now</Button>
          <Button variant="link" size="xs" className="text-on-brand">Terms</Button>
        </CardFooter>
      </Card>

      <div className="flex flex-wrap gap-2">
        <Badge>New</Badge>
        <Badge variant="brand">Lighting</Badge>
        <Badge variant="warning">Pending</Badge>
        <Badge variant="danger">Cancelled</Badge>
        <Badge variant="outline">Archived</Badge>
      </div>
    </div>
  );
}
