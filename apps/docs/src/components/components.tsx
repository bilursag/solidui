'use client';

import * as React from 'react';
import { ArrowRight, Eye, EyeOff, Heart, Mail, Minus, Plus, Search, Share2, ShoppingBag, Trash2 } from 'lucide-react';
import {
  Badge, Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, Field, Input,
} from '@bilursag/solidui-react';
import { CodeBlock } from './code';
import { DemoRow, PropsTable, Section, Showcase } from './parts';

// ── Button ───────────────────────────────────────────────────────────────────
export function ButtonSection() {
  return (
    <Section
      id="button"
      eyebrow="Components"
      title="Button"
      description="A pill button. When pressed it gives on a spring and barely bounces back; round ones give more. Try pressing them."
      importLine="import { Button } from '@bilursag/solidui-react'"
    >
      <Showcase>
        <DemoRow label="Variants">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="surface">Surface</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive"><Trash2 /> Delete</Button>
          <Button variant="link">Link</Button>
        </DemoRow>
        <DemoRow label="Sizes (36 · 44 · 52 · 56 px)">
          <Button size="xs">xs</Button>
          <Button size="sm">sm</Button>
          <Button size="md">md</Button>
          <Button size="lg">lg <ArrowRight /></Button>
          <Button size="icon" variant="secondary" aria-label="Share"><Share2 /></Button>
          <Button size="icon-sm" variant="surface" aria-label="Save"><Heart /></Button>
        </DemoRow>
        <DemoRow label="States">
          <Button loading>Paying</Button>
          <Button variant="secondary" loading>Loading</Button>
          <Button disabled>Disabled</Button>
          <Button variant="surface" disabled>Disabled</Button>
        </DemoRow>
        <DemoRow label="Full width (block)">
          <Button block size="lg"><ShoppingBag /> Checkout</Button>
        </DemoRow>
      </Showcase>
      <PropsTable
        rows={[
          { name: 'variant', type: "'primary' | 'secondary' | 'surface' | 'ghost' | 'destructive' | 'link'", default: "'primary'", description: 'Visual style. One primary action per view.' },
          { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'icon' | 'icon-sm'", default: "'md'", description: 'Control height. icon and icon-sm are round and need an aria-label.' },
          { name: 'block', type: 'boolean', default: 'false', description: 'Takes the full available width.' },
          { name: 'loading', type: 'boolean', default: 'false', description: 'Spinner, disabled and aria-busy, without changing the width.' },
          { name: 'asChild', type: 'boolean', default: 'false', description: 'Applies the styles to the child (a router <Link>, for instance).' },
        ]}
      />
      <CodeBlock
        code={`
<Button size="lg" block loading={paying} onClick={pay}>
  <ShoppingBag /> Checkout
</Button>

<Button asChild variant="surface">
  <Link href="/orders">View orders</Link>
</Button>

// React Native (@bilursag/solidui-native): icons are components
<Button size="lg" block leftIcon={ShoppingBagIcon} loading={paying} onPress={pay}>
  Checkout
</Button>
`}
      />
    </Section>
  );
}

// ── Input and Field ──────────────────────────────────────────────────────────
function PasswordInput() {
  const [show, setShow] = React.useState(false);
  return (
    <Input
      type={show ? 'text' : 'password'}
      defaultValue="correct-horse"
      trailing={
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          className="rounded-item p-1 text-ink-2 hover:text-ink focus-visible:focus-ring"
          aria-label={show ? 'Hide password' : 'Show password'}
        >
          {show ? <EyeOff /> : <Eye />}
        </button>
      }
    />
  );
}

export function InputSection() {
  return (
    <Section
      id="input"
      eyebrow="Components"
      title="Input and Field"
      description="A gray fill with no border; on focus it becomes a raised surface with a focus ring. Field wires the label, hint and error to screen readers."
      importLine="import { Input, Field } from '@bilursag/solidui-react'"
    >
      <Showcase className="grid gap-5 sm:grid-cols-2">
        <Field label="Name">
          <Input placeholder="Ada Lovelace" />
        </Field>
        <Field label="Search">
          <Input placeholder="Products or orders" leading={<Search />} />
        </Field>
        <Field label="Password" hint="At least 8 characters.">
          <PasswordInput />
        </Field>
        <Field label="VAT number" error="That number is not valid.">
          <Input defaultValue="GB 123 4567 89" />
        </Field>
        <Field label="Promo code" optional>
          <Input size="sm" className="font-mono uppercase" defaultValue="summer25" />
        </Field>
        <Field label="Disabled">
          <Input disabled defaultValue="Read only" />
        </Field>
      </Showcase>
      <PropsTable
        rows={[
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Height: 44 · 52 · 56 px.' },
          { name: 'leading / trailing', type: 'ReactNode', description: 'An icon or small button at the start or end (show password, for instance).' },
          { name: 'invalid', type: 'boolean', description: 'Error ring. Inside <Field error> it turns on by itself.' },
          { name: 'className', type: 'string', description: 'Goes to the wrapper; the <input> inherits its typography (font-mono, uppercase…).' },
          { name: 'Field.label / hint / error', type: 'ReactNode', description: 'Label, hint and error, connected through id and aria-describedby.' },
          { name: 'Field.optional', type: 'boolean | ReactNode', description: 'true shows "(optional)" next to the label; pass text to translate it.' },
        ]}
      />
      <CodeBlock
        code={`
<Field label="Email" hint="We'll send the receipt here." error={errors.email}>
  <Input type="email" leading={<Mail />} {...register('email')} />
</Field>

<Field label="Código" optional="(opcional)">
  <Input />
</Field>
`}
      />
    </Section>
  );
}

// ── Card ─────────────────────────────────────────────────────────────────────
export function CardSection() {
  return (
    <Section
      id="card"
      eyebrow="Components"
      title="Card"
      description="A surface with a large radius and a soft shadow, no border. muted groups things inside another card; brand highlights; interactive lifts and gives when pressed."
      importLine="import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@bilursag/solidui-react'"
    >
      <Showcase className="grid gap-4 sm:grid-cols-2">
        <Card padding="sm">
          <CardHeader><CardTitle>Default</CardTitle><CardDescription>Surface with a soft shadow.</CardDescription></CardHeader>
        </Card>
        <Card padding="sm" variant="muted">
          <CardHeader><CardTitle>Muted</CardTitle><CardDescription>For grouping inside another card.</CardDescription></CardHeader>
        </Card>
        <Card padding="sm" variant="brand">
          <CardHeader><CardTitle>Brand</CardTitle><CardDescription>Highlights in the brand color.</CardDescription></CardHeader>
        </Card>
        <Card padding="sm" interactive asChild>
          <a href="#card">
            <CardHeader><CardTitle>Interactive</CardTitle><CardDescription>Hover and press it.</CardDescription></CardHeader>
          </a>
        </Card>
      </Showcase>
      <PropsTable
        rows={[
          { name: 'variant', type: "'default' | 'muted' | 'brand'", default: "'default'", description: 'Surface with shadow, gray fill, or brand color.' },
          { name: 'padding', type: "'none' | 'sm' | 'md' | 'lg'", default: "'md'", description: 'Padding and gap between children: 16 · 24 · 32 px.' },
          { name: 'interactive', type: 'boolean', default: 'false', description: 'Lifts on hover and gives when pressed. Use it with asChild + a link.' },
          { name: 'asChild', type: 'boolean', default: 'false', description: 'Renders the child with the card styles.' },
        ]}
      />
      <CodeBlock
        code={`
<Card interactive asChild>
  <Link href={\`/products/\${product.id}\`}>
    <CardHeader>
      <CardTitle>{product.name}</CardTitle>
      <CardDescription>{product.price}</CardDescription>
    </CardHeader>
  </Link>
</Card>

// React Native: pass onPress and the card becomes pressable
<Card onPress={() => router.push(\`/products/\${product.id}\`)}>…</Card>
`}
      />
    </Section>
  );
}

// ── Badge ────────────────────────────────────────────────────────────────────
export function BadgeSection() {
  return (
    <Section
      id="badge"
      eyebrow="Components"
      title="Badge"
      description="Status pills. States use the token's tint + ink, never raw Tailwind colors, so they work in light and dark."
      importLine="import { Badge } from '@bilursag/solidui-react'"
    >
      <Showcase>
        <DemoRow label="Neutral">
          <Badge>Featured</Badge>
          <Badge variant="brand">Music</Badge>
          <Badge variant="secondary">Draft</Badge>
          <Badge variant="outline">Archived</Badge>
        </DemoRow>
        <DemoRow label="States">
          <Badge variant="success">Paid</Badge>
          <Badge variant="warning">Pending</Badge>
          <Badge variant="danger">Cancelled</Badge>
        </DemoRow>
        <DemoRow label="With an icon">
          <Badge variant="brand"><ShoppingBag /> 2 items</Badge>
          <Badge variant="success"><Mail /> Sent</Badge>
        </DemoRow>
      </Showcase>
      <PropsTable
        rows={[
          { name: 'variant', type: "'default' | 'brand' | 'secondary' | 'outline' | 'success' | 'warning' | 'danger'", default: "'default'", description: "Color. 'destructive' is an alias of 'danger' (shadcn compatibility)." },
          { name: 'asChild', type: 'boolean', default: 'false', description: 'Applies the styles to the child (a link, for instance).' },
        ]}
      />
      <CodeBlock
        code={`
<Badge variant={order.status === 'PAID' ? 'success' : 'warning'}>{label}</Badge>

// React Native: same variants, icon as a component
<Badge variant="brand" icon={ShoppingBagIcon}>2 items</Badge>
`}
      />
    </Section>
  );
}

// ── Pattern: checkout ────────────────────────────────────────────────────────
function QuantityStepper() {
  const [qty, setQty] = React.useState(2);
  return (
    <div className="flex items-center gap-3">
      <Button variant="secondary" size="icon-sm" aria-label="Remove one" disabled={qty <= 1} onClick={() => setQty((q) => q - 1)}><Minus /></Button>
      <span className="w-8 text-center text-title font-semibold tabular-nums" aria-live="polite">{qty}</span>
      <Button variant="secondary" size="icon-sm" aria-label="Add one" disabled={qty >= 10} onClick={() => setQty((q) => q + 1)}><Plus /></Button>
    </div>
  );
}

export function CheckoutPattern() {
  const [loading, setLoading] = React.useState(false);
  return (
    <Section
      id="checkout"
      eyebrow="Patterns"
      title="Checkout"
      description="The components together, the way a product page would use them: a card with media, a quantity stepper, a form and a total."
    >
      <div className="grid gap-5 md:grid-cols-[1.1fr_1fr]">
        <Card padding="none" className="overflow-hidden">
          <div className="relative h-44 bg-brand-gradient">
            <Badge variant="secondary" className="absolute bottom-4 left-5 bg-surface/90 text-ink backdrop-blur">Only 24 left</Badge>
            <Button variant="surface" size="icon-sm" className="absolute right-4 top-4" aria-label="Save product"><Heart /></Button>
          </div>
          <div className="flex flex-col gap-4 p-6">
            <CardHeader>
              <CardTitle className="font-heading text-title font-bold">Cloud Lamp</CardTitle>
              <CardDescription>Hand-blown glass · Ships in 2 days</CardDescription>
            </CardHeader>
            <Card variant="muted" padding="sm" className="flex-row items-center justify-between">
              <div className="flex flex-col">
                <span className="text-body font-semibold">Warm white</span>
                <span className="text-label font-medium text-ink-2">$48 each</span>
              </div>
              <QuantityStepper />
            </Card>
            <Button size="lg" block loading={loading} onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 1800); }}>
              <ShoppingBag /> Checkout
            </Button>
          </div>
        </Card>
        <Card padding="lg">
          <CardHeader>
            <CardTitle>Your details</CardTitle>
            <CardDescription>We&apos;ll send the receipt to this email.</CardDescription>
          </CardHeader>
          <CardContent className="gap-4">
            <Field label="Email" hint="Only used for your receipt.">
              <Input type="email" placeholder="you@example.com" leading={<Mail />} />
            </Field>
            <Field label="Promo code" optional error="This code expired on November 30.">
              <Input defaultValue="SUMMER25" />
            </Field>
          </CardContent>
          <CardFooter className="justify-between">
            <span className="text-label font-medium text-ink-2">Total</span>
            <span className="text-title font-bold tabular-nums">$96.00</span>
          </CardFooter>
        </Card>
      </div>
    </Section>
  );
}
