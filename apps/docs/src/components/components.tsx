'use client';

import * as React from 'react';
import {
  AlignCenter, AlignLeft, AlignRight, ArrowRight, Bell, Bike, Calendar as CalendarIcon, Car, ChevronDown, Copy, Ellipsis, Eye, EyeOff, Folder, Footprints, Globe, Heart,
  Inbox, LayoutGrid, List, LogOut, Mail, Menu, Pencil, Plus, Search, Settings, Share2, ShoppingBag, SlidersHorizontal, Trash2, Undo2, User, Users,
  Archive, FileDown, Package, Receipt, Send, UserPlus, Bold, Italic, Underline, Link2, House, FileText,
} from 'lucide-react';
import {
  Avatar, AvatarGroup, Badge, Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, Field, Fieldset, Input,
  Checkbox, QuantityStepper, RadioGroup, RadioGroupItem, Switch, cn,
  SegmentedControl, SegmentedControlItem, Textarea,
  Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
  Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectSeparator, SelectTrigger, SelectValue,
  Tabs, TabsContent, TabsList, TabsTrigger, toast, NavItem,
  Navbar, NavbarActions, NavbarBrand, NavbarLinks, NavbarMenu,
  SidebarLayout, Sidebar, SidebarHeader, SidebarContent, SidebarGroup, SidebarFooter, SidebarInset, SidebarTrigger,
  Tooltip, TooltipContent, TooltipProvider, TooltipTrigger,
  DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel,
  DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuTrigger,
  Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator,
  Kbd, useShortcut, Spinner, Skeleton, SkeletonText,
  Popover, PopoverClose, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger,
  Accordion, AccordionContent, AccordionItem, AccordionTrigger, Progress, Slider,
  Alert, AlertActions, AlertDescription, AlertTitle,
  Breadcrumb, BreadcrumbEllipsis, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator,
  Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious, paginationRange,
  Table, TableBody, TableCaption, TableCell, TableEmpty, TableFooter, TableHead, TableHeader, TableRow, type TableSort,
  Calendar, DatePicker, type DateRange, Separator, Toggle, ToggleGroup, ToggleGroupItem,
  Empty, EmptyActions, EmptyDescription, EmptyMedia, EmptyTitle,
  Combobox, ComboboxContent, ComboboxEmpty, ComboboxGroup, ComboboxInput, ComboboxItem, ComboboxList, ComboboxTrigger, ComboboxValue,
  InputOTP, TimePicker, TagInput, type TagRejectReason, FileUpload, type FileRejectReason,
} from '@bilursag/solidui-react';
import { CodeBlock } from './docs/code-block';
import { Mark } from './site-header';
import { DemoRow, PropsTable, Section, Showcase } from './parts';

// ── Button ───────────────────────────────────────────────────────────────────
export function ButtonSection() {
  return (
    <Section
      id="button"
      eyebrow="Components"
      title="Button"
      description='A pill button, or rounded corners with shape="rounded". When pressed it gives on a spring and barely bounces back; icon-only ones give more. Try pressing them.'
      importLine="import { Button } from '@bilursag/solidui-react'"
    >
      <Showcase>
        <DemoRow label="Variants">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="surface">Surface</Button>
          <Button variant="tinted">Tinted</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive"><Trash2 /> Delete</Button>
          <Button variant="link">Link</Button>
        </DemoRow>
        <DemoRow label="Sizes (36 · 44 · 52 · 56 px on touch, 32 · 36 · 40 · 44 on a desktop)">
          <Button size="xs">xs</Button>
          <Button size="sm">sm</Button>
          <Button size="md">md</Button>
          <Button size="lg">lg <ArrowRight /></Button>
          <Button size="icon" variant="secondary" aria-label="Share"><Share2 /></Button>
          <Button size="icon-sm" variant="surface" aria-label="Save"><Heart /></Button>
        </DemoRow>
        <DemoRow label="Shape rounded (radius 10 · 16 px, grows with the size)">
          <Button shape="rounded" size="icon" aria-label="Add"><Plus /></Button>
          <Button shape="rounded" size="icon" variant="tinted" aria-label="Like"><Heart /></Button>
          <Button shape="rounded" size="icon" variant="secondary" aria-label="Settings"><Settings /></Button>
          <Button shape="rounded" size="icon-sm" variant="surface" aria-label="Notifications"><Bell /></Button>
          <Button shape="rounded" size="sm" variant="tinted"><Share2 /> Share</Button>
          <Button shape="rounded">Continue</Button>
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
          { name: 'variant', type: "'primary' | 'secondary' | 'surface' | 'tinted' | 'ghost' | 'destructive' | 'link'", default: "'primary'", description: 'Visual style. One primary action per view; tinted (brand tint + brand ink) is a softer brand action.' },
          { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'icon' | 'icon-sm'", default: "'md'", description: 'Control height. icon and icon-sm are icon-only (round, or square with shape="rounded") and need an aria-label.' },
          { name: 'shape', type: "'pill' | 'rounded'", default: "'pill'", description: 'pill: fully round ends. rounded: corners of 10 px (xs, sm, icon-sm) or 16 px (md, lg, icon).' },
          { name: 'block', type: 'boolean', default: 'false', description: 'Takes the full available width.' },
          { name: 'loading', type: 'boolean', default: 'false', description: 'Spinner, disabled and aria-busy, without changing the width. The label fades out as the spinner grows in.' },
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

<Button shape="rounded" size="icon" variant="tinted" aria-label="Like">
  <Heart />
</Button>

// React Native (@bilursag/solidui-native): icons are components
<Button size="lg" block leftIcon={ShoppingBagIcon} loading={paying} onPress={pay}>
  Checkout
</Button>
<Button shape="rounded" size="icon" variant="tinted" icon={HeartIcon} accessibilityLabel="Like" />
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
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Height: 44 · 52 · 56 px on touch, 36 · 40 · 44 on a desktop.' },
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

// ── InputOTP ─────────────────────────────────────────────────────────────────
function InputOTPDemos() {
  const [code, setCode] = React.useState('');
  const [wrong, setWrong] = React.useState(false);
  const [licence, setLicence] = React.useState('');
  return (
    <>
      <DemoRow label="In a Field: onComplete checks the code once the last slot is filled (try 424242)">
        <Field
          label="Verification code"
          hint="We sent a 6-digit code to ada@example.com."
          error={wrong ? 'That code is not right. Check the message and try again.' : undefined}
        >
          <InputOTP
            value={code}
            onValueChange={(v) => { setCode(v); setWrong(false); }}
            onComplete={(v) => {
              if (v === '424242') toast.success('Email verified');
              else setWrong(true);
            }}
          />
        </Field>
      </DemoRow>
      <DemoRow label="groups={[3, 3]} and size=&quot;lg&quot;: paste 123-456 and the dash is dropped">
        <InputOTP groups={[3, 3]} size="lg" aria-label="Sign-in code" />
      </DemoRow>
      <DemoRow label="pattern=&quot;alphanumeric&quot;, 8 characters in groups of 4, uppercased in onValueChange">
        <InputOTP
          length={8}
          groups={[4, 4]}
          pattern="alphanumeric"
          value={licence}
          onValueChange={(v) => setLicence(v.toUpperCase())}
          aria-label="Licence key"
        />
      </DemoRow>
      <DemoRow label="A 4-digit PIN, size=&quot;sm&quot;, and disabled">
        <InputOTP length={4} size="sm" aria-label="PIN" />
        <InputOTP length={4} size="sm" disabled defaultValue="12" aria-label="PIN, disabled" />
      </DemoRow>
    </>
  );
}

export function InputOTPSection() {
  return (
    <Section
      id="input-otp"
      eyebrow="Components"
      title="InputOTP"
      description="A one-time code, one character per slot. Underneath it is a single text field, so pasting the whole code, the code the phone suggests from a text message, screen readers and forms work as with any input. Typing fills the next slot and Backspace clears the last one; only the characters the pattern takes get in, so a pasted 123-456 becomes 123456. Inside a Field it takes the label, the hint and the error."
      importLine="import { InputOTP } from '@bilursag/solidui-react'"
    >
      <Showcase stacked>
        <InputOTPDemos />
      </Showcase>
      <PropsTable
        rows={[
          { name: 'length', type: 'number', default: '6', description: 'How many characters the code has: one slot each.' },
          { name: 'value / defaultValue', type: 'string', default: '—', description: 'The code so far, controlled or starting. onValueChange gets it after every change.' },
          { name: 'onComplete', type: '(value: string) => void', default: '—', description: 'Called when the last slot is filled, with the whole code: check or submit it here.' },
          { name: 'pattern', type: "'digits' | 'alphanumeric' | RegExp", default: "'digits'", description: 'Which characters it takes. A RegExp tests one character. Digits also bring up the number pad on phones.' },
          { name: 'groups', type: 'number[]', default: '—', description: 'Splits the slots with a dash: [3, 3] shows 123–456.' },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Slot height, as Input’s: 44 · 52 · 56 px on touch, 36 · 40 · 44 on a desktop.' },
          { name: 'invalid', type: 'boolean', default: '—', description: 'Red ring on every slot. Inside <Field error> it turns on by itself.' },
          { name: 'name / autoFocus / required…', type: 'input props', default: '—', description: 'Go to the input under the slots, so forms get the code. className goes to the row of slots.' },
        ]}
      />
      <CodeBlock
        code={`
<Field label="Verification code" hint="We sent a code to your email." error={error}>
  <InputOTP name="code" autoFocus onComplete={(code) => verify(code)} />
</Field>

<InputOTP length={8} groups={[4, 4]} pattern="alphanumeric" aria-label="Licence key" />

// React Native: the same props; iOS and Android offer the code from a text message
<Field label="Verification code">
  <InputOTP groups={[3, 3]} onComplete={verify} />
</Field>
`}
      />
    </Section>
  );
}

// ── Field and Fieldset ───────────────────────────────────────────────────────
function FieldDemos() {
  const [pane, setPane] = React.useState<HTMLDivElement | null>(null);
  const [errors, setErrors] = React.useState(false);
  const [locked, setLocked] = React.useState(false);
  return (
    <>
      <div ref={setPane} className="contents" />
      <DemoRow label="Show the errors">
        <Switch checked={errors} onCheckedChange={setErrors} aria-label="Show the errors" />
      </DemoRow>
      <DemoRow label="Every control takes the Field’s label, hint and error" className="block">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Country" hint="Where we ship the order." error={errors ? 'Choose a country.' : undefined}>
            <Select>
              <SelectTrigger leading={<Globe />}>
                <SelectValue placeholder="Choose one" />
              </SelectTrigger>
              <SelectContent container={pane}>
                <SelectItem value="cl">Chile</SelectItem>
                <SelectItem value="ar">Argentina</SelectItem>
                <SelectItem value="pe">Peru</SelectItem>
              </SelectContent>
            </Select>
          </Field>
          <Field label="Tickets" hint="Up to 6 per order." error={errors ? 'Only 4 are left.' : undefined}>
            <QuantityStepper defaultValue={2} max={6} size="sm" />
          </Field>
          <Field label="Delivery" error={errors ? 'Express isn’t available for this address.' : undefined}>
            <RadioGroup defaultValue="express">
              <Option control={<RadioGroupItem value="standard" />} title="Standard" description="3 to 5 days, free." />
              <Option control={<RadioGroupItem value="express" />} title="Express" description="Tomorrow, $9." />
            </RadioGroup>
          </Field>
          <div className="flex flex-col gap-5">
            <Field label="Size" hint="It runs small: take one up.">
              <SegmentedControl defaultValue="m" block>
                {['S', 'M', 'L', 'XL'].map((t) => (
                  <SegmentedControlItem key={t} value={t.toLowerCase()}>{t}</SegmentedControlItem>
                ))}
              </SegmentedControl>
            </Field>
            <Field label="Gift note" optional error={errors ? 'Keep it under 120 characters.' : undefined}>
              <Textarea placeholder="Happy birthday!" rows={2} />
            </Field>
          </div>
        </div>
      </DemoRow>
      <DemoRow label="Fieldset: a titled group of controls that each have their own label" className="block">
        <div className="grid gap-8 sm:grid-cols-2">
          <Fieldset
            legend="Notify me about"
            hint="We never send more than one email a week."
            error={errors ? 'Choose at least one.' : undefined}
            disabled={locked}
          >
            <Option control={<Checkbox defaultChecked />} title="Orders and deliveries" />
            <Option control={<Checkbox />} title="Offers" />
            <Option control={<Checkbox />} title="News from the shop" />
          </Fieldset>
          <Fieldset legend="Shipping address" disabled={locked}>
            <Field label="Street">
              <Input placeholder="Av. Providencia 1234" />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="City">
                <Input placeholder="Santiago" />
              </Field>
              <Field label="Postcode">
                <Input placeholder="7500000" />
              </Field>
            </div>
          </Fieldset>
        </div>
      </DemoRow>
      <DemoRow label="disabled on the Fieldset disables everything inside">
        <Switch checked={locked} onCheckedChange={setLocked} aria-label="Disable the fieldsets" />
      </DemoRow>
    </>
  );
}

export function FieldSection() {
  return (
    <Section
      id="field"
      eyebrow="Components"
      title="Field and Fieldset"
      description="Field puts a label over a control and a hint or an error under it, and wires them up: the label names the control, the message describes it, and an error turns the control’s ring red. It works the same with every control: Input, Textarea, Select, RadioGroup, SegmentedControl, QuantityStepper, Switch and Checkbox. Fieldset titles a group of controls that each have their own label, like a few checkboxes or an address."
      importLine="import { Field, Fieldset } from '@bilursag/solidui-react'"
    >
      <Showcase stacked>
        <FieldDemos />
      </Showcase>
      <PropsTable
        rows={[
          { name: 'label', type: 'ReactNode', default: '—', description: 'On <Field>: names the control. For one input it’s a <label for>; a group (RadioGroup, SegmentedControl, QuantityStepper) takes it by aria-labelledby.' },
          { name: 'hint / error', type: 'ReactNode', default: '—', description: 'On <Field> and <Fieldset>: the message under it, linked with aria-describedby. An error replaces the hint, is announced, and marks the controls inside as invalid.' },
          { name: 'optional', type: 'boolean | ReactNode', default: '—', description: 'On <Field> and <Fieldset>: true shows “(optional)”; pass text to translate it.' },
          { name: 'id', type: 'string', default: 'generated', description: 'On <Field>: the control’s id.' },
          { name: 'legend', type: 'ReactNode', default: '—', description: 'On <Fieldset>: the group’s title, a <legend> that screen readers read before each control inside.' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'On <Fieldset>: disables every control inside, and forms skip their values. Web only; on React Native disable each control.' },
          { name: 'orientation', type: "'vertical' | 'horizontal'", default: "'vertical'", description: 'On <Fieldset>: a column, or a row that wraps.' },
        ]}
      />
      <CodeBlock
        code={`
<Field label="Country" hint="Where we ship the order." error={errors.country}>
  <Select value={country} onValueChange={setCountry}>
    <SelectTrigger><SelectValue placeholder="Choose one" /></SelectTrigger>
    <SelectContent>…</SelectContent>
  </Select>
</Field>

<Field label="Tickets" hint="Up to 6 per order.">
  <QuantityStepper value={tickets} onValueChange={setTickets} max={6} />
</Field>

<Fieldset legend="Notify me about" error={errors.topics}>
  <label><Checkbox name="topics" value="orders" /> Orders and deliveries</label>
  <label><Checkbox name="topics" value="offers" /> Offers</label>
</Fieldset>

// React Native: the same parts. The label and the message become the
// control's accessibilityLabel and accessibilityHint; the legend is a header.
<Field label="Tickets"><QuantityStepper /></Field>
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

// ── Spinner ──────────────────────────────────────────────────────────────────
export function SpinnerSection() {
  return (
    <Section
      id="spinner"
      eyebrow="Components"
      title="Spinner"
      description="A spinning ring for work in progress. It takes the text color, so it matches whatever it sits in, and it’s announced as “Loading” unless you make it decorative. Button’s loading prop uses it. When you know the shape of what’s coming, use Skeleton instead."
      importLine="import { Spinner } from '@bilursag/solidui-react'"
    >
      <Showcase>
        <DemoRow label="Sizes: sm (16), md (20), lg (32)">
          <Spinner size="sm" />
          <Spinner />
          <Spinner size="lg" />
        </DemoRow>
        <DemoRow label="It takes the text color">
          <Spinner className="text-ink-3" />
          <Spinner className="text-brand-ink" />
          <Spinner className="text-success-ink" />
          <span className="inline-flex items-center gap-2 rounded-pill bg-brand px-3 py-1.5 text-label font-semibold text-on-brand">
            <Spinner size="sm" label={null} /> Uploading
          </span>
        </DemoRow>
        <DemoRow label="Next to text that already says it: label={null}">
          <div className="flex items-center gap-2.5 text-label font-semibold text-ink-2">
            <Spinner size="sm" label={null} /> Loading your orders…
          </div>
        </DemoRow>
        <DemoRow label="In a Button, through loading">
          <Button loading>Pay</Button>
          <Button variant="secondary" loading>Save</Button>
        </DemoRow>
      </Showcase>
      <PropsTable
        rows={[
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'The ring’s size: 16, 20 or 32 px.' },
          { name: 'label', type: 'string | null', default: "'Loading'", description: 'What screen readers announce (role="status"); translate it here. null makes it decorative (aria-hidden).' },
          { name: 'className', type: 'string', default: '—', description: 'A text color class sets its color (it uses currentColor).' },
          { name: 'color', type: 'string', default: 'ink-2', description: 'React Native: the ring’s color.' },
        ]}
      />
      <CodeBlock
        code={`
{isLoading ? <Spinner /> : <OrderList />}

// Next to text that already says it
<p><Spinner size="sm" label={null} /> Loading your orders…</p>

// React Native: the same ring. Under Reduce Motion it turns slower
<Spinner size="lg" color={colors['brand-ink']} label="Cargando" />
`}
      />
    </Section>
  );
}

// ── Skeleton ─────────────────────────────────────────────────────────────────
function SkeletonDemo() {
  const [loading, setLoading] = React.useState(true);
  return (
    <>
      <DemoRow label="Toggle it to see what it stands in for">
        <Switch checked={loading} onCheckedChange={setLoading} aria-label="Loading" />
        <span className="text-label font-semibold text-ink-2">Loading</span>
      </DemoRow>
      <DemoRow label="A profile and a card" className="items-start">
        <div aria-busy={loading} className="flex w-64 items-center gap-3">
          {loading ? (
            <>
              <Skeleton shape="circle" className="size-10" />
              <div className="flex-1">
                <SkeletonText lines={2} className="text-label" />
              </div>
            </>
          ) : (
            <>
              <Avatar name={people[0].name} src={people[0].src} />
              <div className="min-w-0 flex-1">
                <p className="text-label font-semibold text-ink">{people[0].name}</p>
                <p className="text-label text-ink-2">Product designer</p>
              </div>
            </>
          )}
        </div>
        <Card className="w-72" aria-busy={loading}>
          <CardContent className="flex flex-col gap-3 pt-5">
            {loading ? (
              <>
                <Skeleton className="h-32 w-full" />
                <SkeletonText lines={1} className="w-2/3 text-heading" />
                <SkeletonText lines={2} />
              </>
            ) : (
              <>
                <div className="h-32 w-full rounded-item bg-brand-gradient" />
                <p className="font-heading text-heading font-bold text-ink">Weekend in the hills</p>
                <p className="text-body text-ink-2">Two nights, a lake and no signal. Bring a jacket for the evenings.</p>
              </>
            )}
          </CardContent>
        </Card>
      </DemoRow>
    </>
  );
}

export function SkeletonSection() {
  return (
    <Section
      id="skeleton"
      eyebrow="Components"
      title="Skeleton"
      description="Gray placeholders in the shape of content that’s still loading, so the layout doesn’t jump when it arrives. You size them with classes; SkeletonText takes the height of real lines of text. They pulse softly, hold still under reduced motion and are hidden from screen readers: put aria-busy on the region instead."
      importLine="import { Skeleton, SkeletonText } from '@bilursag/solidui-react'"
    >
      <Showcase>
        <SkeletonDemo />
      </Showcase>
      <PropsTable
        rows={[
          { name: 'shape', type: "'rounded' | 'pill' | 'circle'", default: "'rounded'", description: 'On <Skeleton>: 10 px corners for cards and images, pill for lines and buttons, circle for avatars.' },
          { name: 'className', type: 'string', default: '—', description: 'On <Skeleton>: its size, h-4 w-40 or size-10.' },
          { name: 'lines', type: 'number', default: '3', description: 'On <SkeletonText>: how many lines; the last is shorter. Each is one line of the text size around it (text-label, text-body…).' },
        ]}
      />
      <CodeBlock
        code={`
<div aria-busy={isLoading} className="flex items-center gap-3">
  {isLoading ? (
    <>
      <Skeleton shape="circle" className="size-10" />
      <SkeletonText lines={2} className="flex-1 text-label" />
    </>
  ) : (
    <Profile user={user} />
  )}
</div>

// React Native: the same parts; mark the region with aria-busy
<Skeleton shape="circle" className="size-10" />
<SkeletonText lines={2} />
`}
      />
    </Section>
  );
}

// ── Progress ─────────────────────────────────────────────────────────────────
function ProgressDemo() {
  const total = 12;
  const [done, setDone] = React.useState(5);
  const [running, setRunning] = React.useState(false);
  React.useEffect(() => {
    if (!running) return;
    const t = setInterval(() => {
      setDone((d) => {
        if (d + 1 >= total) setRunning(false);
        return Math.min(d + 1, total);
      });
    }, 450);
    return () => clearInterval(t);
  }, [running]);
  return (
    <>
      <DemoRow label="With a label and the value; the bar fills on the spring">
        <div className="flex w-full max-w-md flex-col gap-4">
          <Progress
            value={done}
            max={total}
            label={done === total ? 'Photos uploaded' : 'Uploading photos'}
            showValue
            formatValue={(v, max) => `${v} of ${max}`}
            tone={done === total ? 'success' : 'brand'}
          />
          <div className="flex gap-2">
            <Button
              size="sm"
              disabled={running}
              onClick={() => {
                if (done === total) setDone(0);
                setRunning(true);
              }}
            >
              {done === total ? 'Upload again' : 'Upload'}
            </Button>
            <Button size="sm" variant="ghost" onClick={() => { setRunning(false); setDone(0); }}>
              Reset
            </Button>
          </div>
        </div>
      </DemoRow>
      <DemoRow label="Without a value: indeterminate, a segment sweeps across">
        <Progress aria-label="Loading your library" className="max-w-md" />
      </DemoRow>
      <DemoRow label="size: sm (4 px), md (8 px), lg (12 px)">
        <div className="flex w-full max-w-md flex-col gap-4">
          <Progress value={30} size="sm" aria-label="Small" />
          <Progress value={55} aria-label="Medium" />
          <Progress value={80} size="lg" aria-label="Large" />
        </div>
      </DemoRow>
      <DemoRow label="tone: brand, success, warning, danger">
        <div className="flex w-full max-w-md flex-col gap-4">
          <Progress value={40} label="Profile" showValue />
          <Progress value={100} tone="success" label="Backup" showValue formatValue={() => 'Done'} />
          <Progress value={86} tone="warning" label="Storage" showValue formatValue={(v) => `${(v / 10).toFixed(1)} of 10 GB`} />
          <Progress value={97} tone="danger" label="Monthly quota" showValue />
        </div>
      </DemoRow>
    </>
  );
}

export function ProgressSection() {
  return (
    <Section
      id="progress"
      eyebrow="Components"
      title="Progress"
      description="How far a task has got: an upload, a setup, the steps of an onboarding. The bar fills on the spring as the value changes. Without a value it’s indeterminate and a segment sweeps across, more slowly under reduced motion. Screen readers hear a progress bar with its value, as a percentage or as your own text (“5 of 12”). For a short wait in a small space, use Spinner."
      importLine="import { Progress } from '@bilursag/solidui-react'"
    >
      <Showcase stacked>
        <ProgressDemo />
      </Showcase>
      <PropsTable
        rows={[
          { name: 'value', type: 'number | null', default: '—', description: 'From 0 to max. Left out or null, it’s indeterminate.' },
          { name: 'max', type: 'number', default: '100', description: 'The value when it’s complete.' },
          { name: 'label', type: 'ReactNode (string on React Native)', default: '—', description: 'A label above the bar. It also names the bar; without one, pass aria-label (accessibilityLabel on React Native).' },
          { name: 'showValue', type: 'boolean', default: 'false', description: 'Shows the value at the end of the label row.' },
          { name: 'formatValue', type: '(value, max) => string', default: 'a percentage', description: 'The value as text, shown with showValue and read by screen readers: “5 of 12”, “2.4 of 10 GB”.' },
          { name: 'tone', type: "'brand' | 'success' | 'warning' | 'danger'", default: "'brand'", description: 'The bar’s color.' },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: '4, 8 or 12 px tall.' },
        ]}
      />
      <CodeBlock
        code={`
<Progress
  value={uploaded}
  max={files.length}
  label="Uploading photos"
  showValue
  formatValue={(v, max) => \`\${v} of \${max}\`}
/>

// Indeterminate: no value
<Progress aria-label="Loading your library" />

// React Native: the same props (accessibilityLabel instead of aria-label)
<Progress value={uploaded} max={files.length} label="Uploading photos" showValue />
`}
      />
    </Section>
  );
}

// ── Avatar ───────────────────────────────────────────────────────────────────
/** Small illustrations in place of photos, so the demo loads nothing from other sites. */
function art(from: string, to: string, shape: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="80" height="80" fill="url(#g)"/>${shape}</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
const people = [
  { name: 'Ana Pérez', src: art('#fbc2a4', '#f28c6b', '<circle cx="40" cy="32" r="14" fill="#fff" fill-opacity=".85"/><path d="M12 80c2-18 14-28 28-28s26 10 28 28z" fill="#fff" fill-opacity=".85"/>') },
  { name: 'Tomás Rivas', src: art('#a5d8ff', '#4c8bf5', '<circle cx="40" cy="32" r="14" fill="#fff" fill-opacity=".85"/><path d="M12 80c2-18 14-28 28-28s26 10 28 28z" fill="#fff" fill-opacity=".85"/>') },
  { name: 'Lucía Mendoza', src: art('#b2f2bb', '#2f9e6b', '<circle cx="40" cy="32" r="14" fill="#fff" fill-opacity=".85"/><path d="M12 80c2-18 14-28 28-28s26 10 28 28z" fill="#fff" fill-opacity=".85"/>') },
  { name: 'Diego Fuentes' },
  { name: 'Sofía Herrera' },
];

export function AvatarSection() {
  return (
    <Section
      id="avatar"
      eyebrow="Components"
      title="Avatar"
      description="A person's picture, or their initials on the brand tint while it loads, when there is none or when it fails. A dot can show their status, and AvatarGroup stacks a few with a +N for the rest."
      importLine="import { Avatar, AvatarGroup } from '@bilursag/solidui-react'"
    >
      <Showcase>
        <DemoRow label="Sizes · xs, sm, md, lg, xl">
          {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((size) => (
            <Avatar key={size} size={size} name="Ana Pérez" src={people[0].src} />
          ))}
        </DemoRow>
        <DemoRow label="Picture, initials, a picture that fails, no name">
          <Avatar size="lg" name="Tomás Rivas" src={people[1].src} />
          <Avatar size="lg" name="Diego Fuentes" />
          <Avatar size="lg" name="Sofía Herrera" src="data:image/png;base64,broken" />
          <Avatar size="lg" />
        </DemoRow>
        <DemoRow label="Status">
          <Avatar size="lg" name="Ana Pérez" src={people[0].src} status="online" />
          <Avatar size="lg" name="Tomás Rivas" src={people[1].src} status="away" />
          <Avatar size="lg" name="Lucía Mendoza" src={people[2].src} status="busy" />
          <Avatar size="lg" name="Diego Fuentes" status="offline" />
        </DemoRow>
        <DemoRow label='shape="rounded"'>
          <Avatar shape="rounded" name="Lucía Mendoza" src={people[2].src} />
          <Avatar shape="rounded" size="lg" name="Diego Fuentes" status="online" />
          <Avatar shape="rounded" size="xl" name="Sofía Herrera" />
        </DemoRow>
        <DemoRow label="AvatarGroup · max={3}">
          <AvatarGroup max={3}>
            {people.map((p) => <Avatar key={p.name} name={p.name} src={p.src} />)}
          </AvatarGroup>
          <AvatarGroup size="sm">
            {people.slice(0, 4).map((p) => <Avatar key={p.name} name={p.name} src={p.src} />)}
          </AvatarGroup>
        </DemoRow>
      </Showcase>
      <PropsTable
        rows={[
          { name: 'src', type: 'string', default: '—', description: 'The picture. Until it loads, or if it fails, the initials show instead. On React Native it also takes a local image (require(...)).' },
          { name: 'name', type: 'string', default: '—', description: 'Gives the initials (first and last word: “María José Rojas” → MR) and the accessible name. Without it, a silhouette.' },
          { name: 'alt', type: 'string', default: 'name', description: 'The accessible name, when it should differ from name.' },
          { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: "'md'", description: '24, 32, 40, 48 or 64 px.' },
          { name: 'shape', type: "'circle' | 'rounded'", default: "'circle'", description: 'A circle, or corners that grow with the size.' },
          { name: 'status / statusLabel', type: "'online' | 'away' | 'busy' | 'offline' / string", default: "— / 'Online'…", description: 'A dot in the corner (green, amber, red, gray). Screen readers hear it after the name; translate it with statusLabel.' },
          { name: 'fallback', type: 'ReactNode', default: 'initials', description: 'Shown instead of the initials (an icon, for instance).' },
          { name: 'max / moreLabel', type: 'number / (count) => string', default: "— / '3 more'", description: 'On <AvatarGroup>: show at most max, the rest as one +N avatar, and its accessible name. size and shape apply to every avatar in it.' },
        ]}
      />
      <CodeBlock
        code={`
<Avatar src={user.photo} name={user.name} status="online" />

<AvatarGroup max={3} moreLabel={(n) => \`\${n} más\`}>
  {members.map((m) => <Avatar key={m.id} src={m.photo} name={m.name} />)}
</AvatarGroup>

// React Native: the same props; src also takes require('./photo.png')
<Avatar src={user.photo} name={user.name} size="lg" />
`}
      />
    </Section>
  );
}

// ── QuantityStepper ──────────────────────────────────────────────────────────
export function QuantityStepperSection() {
  const [qty, setQty] = React.useState(2);
  return (
    <Section
      id="quantity-stepper"
      eyebrow="Components"
      title="QuantityStepper"
      description="A − value + control. The number rolls up or down with the change. At a limit the button looks disabled but still answers with a short shake (and a warning buzz on phones), so people see why the number stops. Try going past 1 or 10."
      importLine="import { QuantityStepper } from '@bilursag/solidui-react'"
    >
      <Showcase>
        <DemoRow label="1 to 10">
          <QuantityStepper value={qty} onValueChange={setQty} min={1} max={10} aria-label="Tickets" />
        </DemoRow>
        <DemoRow label="Small · step 5 · no limit">
          <QuantityStepper size="sm" defaultValue={0} step={5} aria-label="Minutes" />
        </DemoRow>
        <DemoRow label="Disabled">
          <QuantityStepper defaultValue={3} disabled aria-label="Seats" />
        </DemoRow>
      </Showcase>
      <PropsTable
        rows={[
          { name: 'value / defaultValue', type: 'number', default: 'min', description: 'Controlled or uncontrolled value.' },
          { name: 'onValueChange', type: '(value: number) => void', default: '—', description: 'Called with the new value after each change.' },
          { name: 'min / max', type: 'number', default: '0 / Infinity', description: 'Limits. At a limit the button shakes the number instead of changing it.' },
          { name: 'step', type: 'number', default: '1', description: 'How much each press adds or removes.' },
          { name: 'size', type: "'sm' | 'md'", default: "'md'", description: 'Button size icon-sm or icon, number in heading or title type.' },
          { name: 'variant', type: "'secondary' | 'surface'", default: "'secondary'", description: 'Button style. Use surface on gray backgrounds, such as a muted card.' },
          { name: 'decrementLabel / incrementLabel', type: 'string', default: "'Decrease' / 'Increase'", description: 'Accessible names of the buttons; translate them. Name the group with aria-label.' },
          { name: 'decrementIcon / incrementIcon', type: 'ReactNode', default: '− / +', description: 'Your own icons.' },
        ]}
      />
      <CodeBlock
        code={`
<QuantityStepper
  value={tickets}
  onValueChange={setTickets}
  min={1}
  max={10}
  aria-label="Tickets"
  decrementLabel="Remove one"
  incrementLabel="Add one"
/>

// React Native (@bilursag/solidui-native): one "adjustable" element for
// VoiceOver and TalkBack, with a selection tick on each change (haptics={false} to turn it off)
<QuantityStepper value={tickets} onValueChange={setTickets} min={1} max={10} accessibilityLabel="Tickets" />
`}
      />
    </Section>
  );
}

// ── Switch ───────────────────────────────────────────────────────────────────
/** A settings row: the whole label toggles the switch. Each pane needs its own id. */
function SettingRow({ title, description, defaultChecked }: { title: string; description: string; defaultChecked?: boolean }) {
  const id = React.useId();
  return (
    <div className="flex items-center justify-between gap-4 px-5 py-4">
      <label htmlFor={id} className="flex cursor-pointer flex-col gap-0.5">
        <span className="text-body font-semibold text-ink">{title}</span>
        <span className="text-caption font-medium text-ink-2">{description}</span>
      </label>
      <Switch id={id} defaultChecked={defaultChecked} />
    </div>
  );
}

export function SwitchSection() {
  const [wifi, setWifi] = React.useState(true);
  return (
    <Section
      id="switch"
      eyebrow="Components"
      title="Switch"
      description="On or off, applied at once. The thumb slides on the spring and stretches a little while you hold it. The off track is ink-3, so it stays at 3:1 against every surface, and the thumb is on-brand, so it reads on any brand color."
      importLine="import { Switch } from '@bilursag/solidui-react'"
    >
      <Showcase>
        <DemoRow label={`Off · on (controlled: ${wifi ? 'on' : 'off'})`}>
          <Switch aria-label="Bluetooth" />
          <Switch checked={wifi} onCheckedChange={setWifi} aria-label="Wi-Fi" />
        </DemoRow>
        <DemoRow label="Small (40 × 24) · medium (52 × 32)">
          <Switch size="sm" defaultChecked aria-label="Small example" />
          <Switch defaultChecked aria-label="Medium example" />
        </DemoRow>
        <DemoRow label="Disabled">
          <Switch disabled aria-label="Disabled off" />
          <Switch disabled defaultChecked aria-label="Disabled on" />
        </DemoRow>
        <DemoRow label="Settings list (the label toggles it too)" className="block">
          <div className="divide-y divide-line overflow-hidden rounded-card bg-surface shadow-soft">
            <SettingRow title="Order updates" description="Shipping and delivery, by push." defaultChecked />
            <SettingRow title="Offers" description="At most one email a week." />
          </div>
        </DemoRow>
        <DemoRow label="In a Field" className="block">
          <Field label="Accept the terms" error="You need to accept them to continue.">
            <Switch />
          </Field>
        </DemoRow>
      </Showcase>
      <PropsTable
        rows={[
          { name: 'checked / defaultChecked', type: 'boolean', default: 'false', description: 'Controlled or uncontrolled state.' },
          { name: 'onCheckedChange', type: '(checked: boolean) => void', default: '—', description: 'Called with the new state on each change.' },
          { name: 'size', type: "'sm' | 'md'", default: "'md'", description: 'Track of 40 × 24 or 52 × 32 px.' },
          { name: 'invalid', type: 'boolean', default: 'false', description: 'Red ring. Inside <Field error> it turns on by itself.' },
          { name: 'name / value', type: 'string', default: "— / 'on'", description: 'With a name, a checked switch sends value with its form, like a checkbox.' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'Dimmed; does not respond.' },
        ]}
      />
      <CodeBlock
        code={`
<label htmlFor="updates">Order updates</label>
<Switch id="updates" checked={updates} onCheckedChange={setUpdates} />

<Field label="Accept the terms" error={errors.terms}>
  <Switch name="terms" />
</Field>

// React Native (@bilursag/solidui-native): same props, a selection tick on each
// change (haptics={false} to turn it off) and a 44 px touch target
<Switch checked={updates} onCheckedChange={setUpdates} accessibilityLabel="Order updates" />
`}
      />
    </Section>
  );
}

// ── Checkbox ─────────────────────────────────────────────────────────────────
/** An option with its text: wrapping both in a <label> makes the text clickable too. */
function Option({ control, title, description }: { control: React.ReactNode; title: string; description?: string }) {
  return (
    <label className={cn('flex cursor-pointer gap-3 has-disabled:cursor-not-allowed', description ? 'items-start' : 'items-center')}>
      {control}
      <span className="flex flex-col gap-0.5">
        <span className="text-body font-medium leading-6 text-ink">{title}</span>
        {description && <span className="text-caption font-medium text-ink-2">{description}</span>}
      </span>
    </label>
  );
}

const toppings = ['Cheese', 'Mushrooms', 'Olives'];

function SelectAll() {
  const [picked, setPicked] = React.useState<string[]>(['Cheese']);
  const all = picked.length === toppings.length ? true : picked.length ? 'indeterminate' : false;
  return (
    <div className="flex flex-col gap-3 rounded-card bg-surface p-5 shadow-soft">
      <Option
        title="All toppings"
        control={<Checkbox checked={all} onCheckedChange={(on) => setPicked(on ? toppings : [])} />}
      />
      <div className="flex flex-col gap-3 pl-9">
        {toppings.map((t) => (
          <Option
            key={t}
            title={t}
            control={
              <Checkbox
                checked={picked.includes(t)}
                onCheckedChange={(on) => setPicked((p) => (on ? [...p, t] : p.filter((x) => x !== t)))}
              />
            }
          />
        ))}
      </div>
    </div>
  );
}

export function CheckboxSection() {
  return (
    <Section
      id="checkbox"
      eyebrow="Components"
      title="Checkbox"
      description="A real checkbox, styled: forms, labels and required work as usual. On, the box fills with the brand and the tick draws itself; while pressed it gives on the spring. Use it for choices that apply on submit; for a setting that applies at once, use Switch."
      importLine="import { Checkbox } from '@bilursag/solidui-react'"
    >
      <Showcase>
        <DemoRow label="Off · on · indeterminate · disabled">
          <Checkbox aria-label="Off example" />
          <Checkbox defaultChecked aria-label="On example" />
          <Checkbox checked="indeterminate" aria-label="Indeterminate example" />
          <Checkbox disabled aria-label="Disabled off example" />
          <Checkbox disabled defaultChecked aria-label="Disabled on example" />
        </DemoRow>
        <DemoRow label="Small (20 px) · medium (24 px)">
          <Checkbox size="sm" defaultChecked aria-label="Small example" />
          <Checkbox defaultChecked aria-label="Medium example" />
        </DemoRow>
        <DemoRow label="With a label and a description" className="block">
          <Option control={<Checkbox defaultChecked />} title="Remember me" description="For 30 days on this device." />
        </DemoRow>
        <DemoRow label="Select all (indeterminate while some are on)" className="block">
          <SelectAll />
        </DemoRow>
        <DemoRow label="In a Field" className="block">
          <Field label="Terms" error="You need to accept them to continue.">
            <Checkbox />
          </Field>
        </DemoRow>
      </Showcase>
      <PropsTable
        rows={[
          { name: 'checked', type: "boolean | 'indeterminate'", default: '—', description: "Controlled state. 'indeterminate' shows a dash; pressing it turns it on." },
          { name: 'defaultChecked', type: 'boolean', default: 'false', description: 'Starting state when uncontrolled.' },
          { name: 'onCheckedChange', type: '(checked: boolean) => void', default: '—', description: 'Called with the new state on each change.' },
          { name: 'size', type: "'sm' | 'md'", default: "'md'", description: 'Box of 20 or 24 px.' },
          { name: 'invalid', type: 'boolean', default: 'false', description: 'Red border while off. Inside <Field error> it turns on by itself.' },
          { name: 'name / value / required…', type: 'input props', default: '—', description: 'Everything else goes to the <input>. className goes to the box.' },
        ]}
      />
      <CodeBlock
        code={`
<label className="flex items-start gap-3">
  <Checkbox name="remember" defaultChecked />
  Remember me
</label>

<Checkbox
  checked={picked.length === all.length ? true : picked.length ? 'indeterminate' : false}
  onCheckedChange={(on) => setPicked(on ? all : [])}
/>

// React Native (@bilursag/solidui-native): there is no <label>, so the
// checkbox takes one and the whole row is pressable
<Checkbox label="Remember me" description="For 30 days on this device." checked={remember} onCheckedChange={setRemember} />
`}
      />
    </Section>
  );
}

// ── RadioGroup ───────────────────────────────────────────────────────────────
export function RadioGroupSection() {
  const [plan, setPlan] = React.useState('monthly');
  return (
    <Section
      id="radio-group"
      eyebrow="Components"
      title="RadioGroup"
      description="One choice out of a few, all visible. Real radio inputs sharing a name: Tab enters the group once and the arrow keys move the choice. The chosen circle fills with the brand and its dot springs in."
      importLine="import { RadioGroup, RadioGroupItem } from '@bilursag/solidui-react'"
    >
      <Showcase>
        <DemoRow label={`Vertical, with descriptions (controlled: ${plan})`} className="block">
          <RadioGroup value={plan} onValueChange={setPlan} aria-label="Plan" className="rounded-card bg-surface p-5 shadow-soft">
            <Option control={<RadioGroupItem value="monthly" />} title="Monthly" description="$9 a month, cancel any time." />
            <Option control={<RadioGroupItem value="yearly" />} title="Yearly" description="$90 a year: two months free." />
            <Option control={<RadioGroupItem value="lifetime" disabled />} title="Lifetime" description="Sold out." />
          </RadioGroup>
        </DemoRow>
        <DemoRow label="Horizontal · small" className="block">
          <RadioGroup orientation="horizontal" size="sm" defaultValue="m" aria-label="T-shirt size">
            {['S', 'M', 'L', 'XL'].map((t) => (
              <Option key={t} control={<RadioGroupItem value={t.toLowerCase()} />} title={t} />
            ))}
          </RadioGroup>
        </DemoRow>
        <DemoRow label="In a Field (its label names the group)" className="block">
          <Field label="Delivery" error="Choose how you want to get it.">
            <RadioGroup required>
              <Option control={<RadioGroupItem value="home" />} title="To my door" />
              <Option control={<RadioGroupItem value="store" />} title="Pick up in store" />
            </RadioGroup>
          </Field>
        </DemoRow>
      </Showcase>
      <PropsTable
        rows={[
          { name: 'value / defaultValue', type: 'string', default: '—', description: 'Controlled or uncontrolled choice (an item’s value).' },
          { name: 'onValueChange', type: '(value: string) => void', default: '—', description: 'Called with the chosen value.' },
          { name: 'name', type: 'string', default: 'generated', description: 'Form field name; every item shares it.' },
          { name: 'size', type: "'sm' | 'md'", default: "'md'", description: 'Circle of 20 or 24 px, for every item.' },
          { name: 'orientation', type: "'vertical' | 'horizontal'", default: "'vertical'", description: 'Stacked, or in a row that wraps.' },
          { name: 'required / disabled / invalid', type: 'boolean', default: 'false', description: 'For the whole group. Inside <Field error> invalid turns on by itself.' },
          { name: 'RadioGroupItem.value', type: 'string', default: '—', description: 'Required. Other props go to the <input>; className goes to the circle.' },
        ]}
      />
      <CodeBlock
        code={`
<Field label="Plan">
  <RadioGroup value={plan} onValueChange={setPlan} name="plan">
    <label className="flex items-center gap-3">
      <RadioGroupItem value="monthly" /> Monthly
    </label>
    <label className="flex items-center gap-3">
      <RadioGroupItem value="yearly" /> Yearly
    </label>
  </RadioGroup>
</Field>

// React Native (@bilursag/solidui-native): items take label and description
<RadioGroup value={plan} onValueChange={setPlan} accessibilityLabel="Plan">
  <RadioGroupItem value="monthly" label="Monthly" description="$9 a month" />
  <RadioGroupItem value="yearly" label="Yearly" description="$90 a year" />
</RadioGroup>
`}
      />
    </Section>
  );
}

// ── Pattern: checkout ────────────────────────────────────────────────────────
export function CheckoutPattern() {
  const [loading, setLoading] = React.useState(false);
  return (
    <Section
      id="checkout"
      eyebrow="Patterns"
      title="Checkout"
      description="The components together, the way a product page would use them: a card with media, a quantity stepper, a form and a total."
    >
      <div className="grid gap-5 md:grid-cols-[1.1fr_1fr] [&>*]:min-w-0">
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
              <QuantityStepper variant="surface" defaultValue={2} min={1} max={10} aria-label="Quantity" />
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

// ── SegmentedControl ─────────────────────────────────────────────────────────
export function SegmentedControlSection() {
  const [range, setRange] = React.useState('week');
  return (
    <Section
      id="segmented-control"
      eyebrow="Components"
      title="SegmentedControl"
      description="A few options side by side, one chosen, applied at once: a view, a filter, a unit. The white thumb slides on the spring to the chosen segment, and the segments share the width equally. They are radio inputs underneath, so Tab enters once, the arrow keys move the choice and forms get the value."
      importLine="import { SegmentedControl, SegmentedControlItem } from '@bilursag/solidui-react'"
    >
      <Showcase>
        <DemoRow label={`Controlled (${range})`}>
          <SegmentedControl value={range} onValueChange={setRange} aria-label="Range">
            <SegmentedControlItem value="day">Day</SegmentedControlItem>
            <SegmentedControlItem value="week">Week</SegmentedControlItem>
            <SegmentedControlItem value="month">Month</SegmentedControlItem>
            <SegmentedControlItem value="year">Year</SegmentedControlItem>
          </SegmentedControl>
        </DemoRow>
        <DemoRow label="Small (36 px, 32 on a desktop) · with icons · icon only">
          <SegmentedControl size="sm" defaultValue="list" aria-label="Layout">
            <SegmentedControlItem value="list"><List /> List</SegmentedControlItem>
            <SegmentedControlItem value="grid"><LayoutGrid /> Grid</SegmentedControlItem>
          </SegmentedControl>
          <SegmentedControl size="sm" defaultValue="left" aria-label="Alignment">
            <SegmentedControlItem value="left" aria-label="Left"><AlignLeft /></SegmentedControlItem>
            <SegmentedControlItem value="center" aria-label="Center"><AlignCenter /></SegmentedControlItem>
            <SegmentedControlItem value="right" aria-label="Right"><AlignRight /></SegmentedControlItem>
          </SegmentedControl>
        </DemoRow>
        <DemoRow label='Shape rounded · full width (block)' className="block space-y-3">
          <SegmentedControl shape="rounded" defaultValue="pickup" aria-label="Delivery" block>
            <SegmentedControlItem value="pickup">Pickup</SegmentedControlItem>
            <SegmentedControlItem value="delivery">Delivery</SegmentedControlItem>
          </SegmentedControl>
        </DemoRow>
        <DemoRow label="Disabled (one item · all)">
          <SegmentedControl size="sm" defaultValue="s" aria-label="Size">
            <SegmentedControlItem value="s">S</SegmentedControlItem>
            <SegmentedControlItem value="m">M</SegmentedControlItem>
            <SegmentedControlItem value="l" disabled>L</SegmentedControlItem>
          </SegmentedControl>
          <SegmentedControl size="sm" defaultValue="on" disabled aria-label="Disabled example">
            <SegmentedControlItem value="on">On</SegmentedControlItem>
            <SegmentedControlItem value="off">Off</SegmentedControlItem>
          </SegmentedControl>
        </DemoRow>
      </Showcase>
      <PropsTable
        rows={[
          { name: 'value / defaultValue', type: 'string', default: '—', description: "Controlled or uncontrolled choice (an item's value)." },
          { name: 'onValueChange', type: '(value: string) => void', default: '—', description: 'Called with the new value on each change.' },
          { name: 'size', type: "'sm' | 'md'", default: "'md'", description: 'Track of 36 or 44 px (32 or 36 on a desktop).' },
          { name: 'shape', type: "'pill' | 'rounded'", default: "'pill'", description: "Like Button's shape. With rounded, the segments' corners stay concentric with the track's." },
          { name: 'block', type: 'boolean', default: 'false', description: 'Takes the full available width.' },
          { name: 'name', type: 'string', default: 'generated', description: 'The form field name.' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'On the control or on one SegmentedControlItem.' },
        ]}
      />
      <CodeBlock
        code={`
<SegmentedControl value={range} onValueChange={setRange} aria-label="Range">
  <SegmentedControlItem value="day">Day</SegmentedControlItem>
  <SegmentedControlItem value="week">Week</SegmentedControlItem>
  <SegmentedControlItem value="month">Month</SegmentedControlItem>
</SegmentedControl>

// Icon-only segments need an aria-label
<SegmentedControlItem value="grid" aria-label="Grid"><LayoutGrid /></SegmentedControlItem>

// React Native (@bilursag/solidui-native): same API, a selection tick on each change
<SegmentedControl value={range} onValueChange={setRange} accessibilityLabel="Range">
  <SegmentedControlItem value="day">Day</SegmentedControlItem>
  <SegmentedControlItem value="week" icon={CalendarIcon}>Week</SegmentedControlItem>
</SegmentedControl>
`}
      />
    </Section>
  );
}

// ── Textarea ─────────────────────────────────────────────────────────────────
export function TextareaSection() {
  const [note, setNote] = React.useState('');
  const max = 140;
  return (
    <Section
      id="textarea"
      eyebrow="Components"
      title="Textarea"
      description="Multi-line text with the same look as Input: a gray fill that becomes a white surface with the focus ring. With autoResize it grows with its text up to maxRows, then scrolls."
      importLine="import { Textarea } from '@bilursag/solidui-react'"
    >
      <Showcase>
        <DemoRow label="Default (3 lines, resizable)" className="block">
          <Textarea aria-label="Comment" placeholder="Write a comment…" />
        </DemoRow>
        <DemoRow label="autoResize (2 to 6 lines)" className="block">
          <Textarea aria-label="Message" autoResize rows={2} maxRows={6} placeholder="Type, and it grows with the text…" />
        </DemoRow>
        <DemoRow label="In a Field, with a counter" className="block">
          <Field label="Delivery notes" optional hint={`${note.length} / ${max}`}>
            <Textarea value={note} onChange={(e) => setNote(e.target.value)} maxLength={max} placeholder="Leave it with the doorman." />
          </Field>
        </DemoRow>
        <DemoRow label="Error · disabled" className="grid items-start gap-4 sm:grid-cols-2">
          <Field label="Reason" error="Tell us what went wrong.">
            <Textarea rows={2} />
          </Field>
          <Field label="Locked">
            <Textarea rows={2} disabled defaultValue="Can't be changed." />
          </Field>
        </DemoRow>
      </Showcase>
      <PropsTable
        rows={[
          { name: 'rows', type: 'number', default: '3', description: 'Height in lines (the starting height with autoResize).' },
          { name: 'autoResize', type: 'boolean', default: 'false', description: 'Grows with the text (CSS field-sizing). Browsers without it keep the rows height and the resize handle.' },
          { name: 'maxRows', type: 'number', default: '—', description: 'With autoResize, the most lines before it scrolls.' },
          { name: 'invalid', type: 'boolean', default: 'false', description: 'Red ring. Inside <Field error> it turns on by itself.' },
        ]}
      />
      <CodeBlock
        code={`
<Field label="Delivery notes" optional>
  <Textarea autoResize rows={2} maxRows={6} placeholder="Leave it with the doorman." />
</Field>

// React Native: multiline TextInput that grows from rows to maxRows
<Textarea rows={2} maxRows={6} placeholder="Leave it with the doorman." />
`}
      />
    </Section>
  );
}

// ── Dialog ───────────────────────────────────────────────────────────────────
/**
 * The demo panes paint light and dark with the .light/.dark classes, so each
 * dialog is mounted inside its own pane (container) to take that pane's colors.
 */
function PaneDialogs() {
  const [pane, setPane] = React.useState<HTMLDivElement | null>(null);
  const [name, setName] = React.useState('Weekend trip');
  return (
    <>
      <div ref={setPane} className="contents" />
      <DemoRow label="Confirm (responsive: a bottom sheet on phones)">
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="destructive"><Trash2 /> Delete list</Button>
          </DialogTrigger>
          <DialogContent container={pane} size="sm">
            <DialogHeader>
              <DialogTitle>Delete this list?</DialogTitle>
              <DialogDescription>Its 12 items go with it. This can&apos;t be undone.</DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild><Button variant="secondary">Cancel</Button></DialogClose>
              <DialogClose asChild><Button variant="destructive">Delete</Button></DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </DemoRow>
      <DemoRow label='A form · placement="bottom" (a bottom sheet everywhere)'>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="surface"><Pencil /> Rename</Button>
          </DialogTrigger>
          <DialogContent container={pane}>
            <DialogHeader>
              <DialogTitle>Rename list</DialogTitle>
              <DialogDescription>Everyone it&apos;s shared with sees the new name.</DialogDescription>
            </DialogHeader>
            <Field label="Name">
              <Input value={name} onChange={(e) => setName(e.target.value)} />
            </Field>
            <DialogFooter>
              <DialogClose asChild><Button variant="secondary">Cancel</Button></DialogClose>
              <DialogClose asChild><Button>Save</Button></DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="tinted"><SlidersHorizontal /> Filters</Button>
          </DialogTrigger>
          <DialogContent container={pane} placement="bottom">
            <DialogHeader>
              <DialogTitle>Filters</DialogTitle>
            </DialogHeader>
            <Field label="Sort by">
              <SegmentedControl defaultValue="new" block>
                <SegmentedControlItem value="new">Newest</SegmentedControlItem>
                <SegmentedControlItem value="price">Price</SegmentedControlItem>
                <SegmentedControlItem value="rating">Rating</SegmentedControlItem>
              </SegmentedControl>
            </Field>
            <label className="flex items-center justify-between gap-4">
              <span className="text-body font-semibold">In stock only</span>
              <Switch defaultChecked />
            </label>
            <DialogClose asChild><Button block size="lg">Show 48 results</Button></DialogClose>
          </DialogContent>
        </Dialog>
      </DemoRow>
      <DemoRow label='A drawer · placement="left" or "right" (a menu, a cart)'>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="surface"><Menu /> Menu</Button>
          </DialogTrigger>
          <DialogContent container={pane} placement="left" size="sm">
            <DialogHeader>
              <DialogTitle>SolidUI</DialogTitle>
              <DialogDescription>Signed in as maria@example.com</DialogDescription>
            </DialogHeader>
            <nav className="-mx-2 flex flex-col gap-1" aria-label="Main">
              {[
                { icon: LayoutGrid, label: 'Dashboard' },
                { icon: Mail, label: 'Inbox' },
                { icon: Bell, label: 'Notifications' },
                { icon: Settings, label: 'Settings' },
              ].map(({ icon: Icon, label }) => (
                <DialogClose key={label} asChild>
                  <Button variant="ghost" shape="rounded" block className="justify-start">
                    <Icon /> {label}
                  </Button>
                </DialogClose>
              ))}
            </nav>
          </DialogContent>
        </Dialog>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="tinted"><ShoppingBag /> Cart</Button>
          </DialogTrigger>
          <DialogContent container={pane} placement="right">
            <DialogHeader>
              <DialogTitle>Your cart</DialogTitle>
              <DialogDescription>2 items · ships tomorrow</DialogDescription>
            </DialogHeader>
            <div className="flex items-center justify-between gap-3">
              <span className="text-body font-semibold">Linen shirt</span>
              <QuantityStepper size="sm" defaultValue={1} min={0} aria-label="Linen shirt quantity" />
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-body font-semibold">Canvas tote</span>
              <QuantityStepper size="sm" defaultValue={1} min={0} aria-label="Canvas tote quantity" />
            </div>
            <DialogFooter>
              <DialogClose asChild><Button block size="lg">Check out · $84</Button></DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </DemoRow>
    </>
  );
}

export function DialogSection() {
  return (
    <Section
      id="dialog"
      eyebrow="Components"
      title="Dialog"
      description="A window over a scrim, built on Radix Dialog: focus moves in and stays there, Escape or a click on the scrim closes it, the page stops scrolling and focus returns to the trigger. By default it's a bottom sheet on phones and grows in on the spring, centered, from 640 px up; it can also slide in from the left or right as a full-height drawer."
      importLine="import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from '@bilursag/solidui-react'"
    >
      <Showcase>
        <PaneDialogs />
      </Showcase>
      <PropsTable
        rows={[
          { name: 'open / defaultOpen', type: 'boolean', default: 'false', description: 'On <Dialog>: controlled or uncontrolled. Pair open with onOpenChange.' },
          { name: 'onOpenChange', type: '(open: boolean) => void', default: '—', description: 'On <Dialog>: called when it opens or closes (trigger, Escape, scrim, DialogClose).' },
          { name: 'placement', type: "'responsive' | 'center' | 'bottom' | 'left' | 'right'", default: "'responsive'", description: 'On <DialogContent>: a bottom sheet under 640 px and centered above, always centered, always a bottom sheet, or a full-height drawer from the left or right edge. In a drawer, a DialogFooter sits at the bottom.' },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'On <DialogContent>: most width when centered (384, 448 or 576 px), or a drawer’s width (320, 384 or 448 px, leaving 48 px of scrim on narrow screens).' },
          { name: 'showClose / closeLabel', type: 'boolean / string', default: "true / 'Close'", description: 'The round close button in the corner and its accessible name.' },
          { name: 'container', type: 'HTMLElement | null', default: 'document.body', description: 'Where it mounts. Inside a .dark/.light area it takes that area’s colors.' },
        ]}
      />
      <CodeBlock
        code={`
<Dialog open={open} onOpenChange={setOpen}>
  <DialogTrigger asChild>
    <Button variant="destructive">Delete list</Button>
  </DialogTrigger>
  <DialogContent size="sm">
    <DialogHeader>
      <DialogTitle>Delete this list?</DialogTitle>
      <DialogDescription>Its 12 items go with it.</DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <DialogClose asChild><Button variant="secondary">Cancel</Button></DialogClose>
      <Button variant="destructive" onClick={remove}>Delete</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>

// A drawer from the side: a menu, a cart, a details panel
<DialogContent placement="left" size="sm">…</DialogContent>

// React Native: the same parts. A bottom sheet by default (drag it down to
// close), placement="center" for a centered window, placement="left" or "right"
// for a drawer (drag it back to close); the back button closes it.
<DialogTrigger asChild><Button>Filters</Button></DialogTrigger>
`}
      />
    </Section>
  );
}

// ── Select ───────────────────────────────────────────────────────────────────
const countries = [
  ['ar', 'Argentina'], ['br', 'Brazil'], ['cl', 'Chile'], ['co', 'Colombia'], ['mx', 'Mexico'], ['pe', 'Peru'], ['uy', 'Uruguay'],
] as const;

/** Each pane mounts its lists inside itself (container), so they take that pane's colors. */
function PaneSelects() {
  const [pane, setPane] = React.useState<HTMLDivElement | null>(null);
  const [country, setCountry] = React.useState<string>('cl');
  return (
    <>
      <div ref={setPane} className="contents" />
      <DemoRow label={`In a Field, controlled (${country})`} className="grid gap-4 sm:grid-cols-2">
        <Field label="Country">
          <Select value={country} onValueChange={setCountry}>
            <SelectTrigger leading={<Globe />}>
              <SelectValue placeholder="Choose a country" />
            </SelectTrigger>
            <SelectContent container={pane}>
              {countries.map(([value, name]) => (
                <SelectItem key={value} value={value}>{name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <Field label="Getting there" hint="Groups, icons and a placeholder.">
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Pick one" />
            </SelectTrigger>
            <SelectContent container={pane}>
              <SelectGroup>
                <SelectLabel>Active</SelectLabel>
                <SelectItem value="walk" leading={<Footprints />}>Walking</SelectItem>
                <SelectItem value="bike" leading={<Bike />}>Cycling</SelectItem>
              </SelectGroup>
              <SelectSeparator />
              <SelectGroup>
                <SelectLabel>Motor</SelectLabel>
                <SelectItem value="car" leading={<Car />}>Driving</SelectItem>
                <SelectItem value="taxi" disabled>Taxi (unavailable)</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </Field>
      </DemoRow>
      <DemoRow label="Small · error · disabled" className="grid items-start gap-4 sm:grid-cols-3">
        <Select defaultValue="week">
          <SelectTrigger size="sm" aria-label="Range"><SelectValue /></SelectTrigger>
          <SelectContent container={pane}>
            <SelectItem value="day">Today</SelectItem>
            <SelectItem value="week">This week</SelectItem>
            <SelectItem value="month">This month</SelectItem>
          </SelectContent>
        </Select>
        <Field label="Size" error="Choose a size.">
          <Select>
            <SelectTrigger><SelectValue placeholder="Size" /></SelectTrigger>
            <SelectContent container={pane}>
              <SelectItem value="s">Small</SelectItem>
              <SelectItem value="m">Medium</SelectItem>
            </SelectContent>
          </Select>
        </Field>
        <Field label="Locked">
          <Select disabled defaultValue="a">
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent container={pane}>
              <SelectItem value="a">Can&apos;t be changed</SelectItem>
            </SelectContent>
          </Select>
        </Field>
      </DemoRow>
    </>
  );
}

export function SelectSection() {
  return (
    <Section
      id="select"
      eyebrow="Components"
      title="Select"
      description="One option from a list that opens over the page, built on Radix Select: typeahead, arrow keys, Home and End, and a hidden native select so forms get the value. The trigger looks like Input; the list grows in from it on the spring. For two to five options always in view, SegmentedControl or RadioGroup are quicker."
      importLine="import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@bilursag/solidui-react'"
    >
      <Showcase>
        <PaneSelects />
      </Showcase>
      <PropsTable
        rows={[
          { name: 'value / defaultValue', type: 'string', default: '—', description: "On <Select>: controlled or uncontrolled choice (an item's value)." },
          { name: 'onValueChange', type: '(value: string) => void', default: '—', description: 'On <Select>: called with the new value.' },
          { name: 'name / required / disabled', type: 'string / boolean', default: '—', description: 'On <Select>: for forms (a hidden native select carries the value).' },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'On <SelectTrigger>: 44, 52 or 56 px tall (36, 40 or 44 on a desktop), like Input.' },
          { name: 'invalid / leading', type: 'boolean / ReactNode', default: '—', description: 'On <SelectTrigger>: red ring (on by itself inside <Field error>) and an icon before the value.' },
          { name: 'placeholder', type: 'ReactNode', default: '—', description: 'On <SelectValue>: shown while nothing is chosen.' },
          { name: 'position', type: "'popper' | 'item-aligned'", default: "'popper'", description: 'On <SelectContent>: a list under the trigger, or over it with the chosen option on top (as on macOS).' },
          { name: 'container', type: 'HTMLElement | null', default: 'document.body', description: 'On <SelectContent>: where it mounts. Inside a .dark/.light area it takes that area’s colors.' },
          { name: 'leading / disabled', type: 'ReactNode / boolean', default: '—', description: 'On <SelectItem>: an icon before the text; an option that can’t be chosen.' },
        ]}
      />
      <CodeBlock
        code={`
<Field label="Country">
  <Select value={country} onValueChange={setCountry}>
    <SelectTrigger>
      <SelectValue placeholder="Choose a country" />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="cl">Chile</SelectItem>
      <SelectItem value="ar">Argentina</SelectItem>
    </SelectContent>
  </Select>
</Field>

// React Native: the same parts. The list opens in a bottom sheet with the
// chosen option ticked; pass a title to SelectContent for a heading.
<SelectContent title="Country">…</SelectContent>
`}
      />
    </Section>
  );
}

// ── DropdownMenu ─────────────────────────────────────────────────────────────
/** Each menu is mounted inside its own demo pane (container) to take that pane's colors. */
function PaneMenus() {
  const [pane, setPane] = React.useState<HTMLDivElement | null>(null);
  const [showDone, setShowDone] = React.useState(true);
  const [showArchived, setShowArchived] = React.useState(false);
  const [sort, setSort] = React.useState('new');
  return (
    <>
      <div ref={setPane} className="contents" />
      <DemoRow label="Actions · icons, shortcuts and a danger item">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="secondary" size="icon" aria-label="More actions"><Ellipsis /></Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent container={pane} align="start">
            <DropdownMenuItem leading={<Pencil />} shortcut="⌘R">Rename</DropdownMenuItem>
            <DropdownMenuItem leading={<Copy />} shortcut="⌘D">Duplicate</DropdownMenuItem>
            <DropdownMenuItem leading={<Share2 />}>Share</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="danger" leading={<Trash2 />} shortcut="⌘⌫">Delete</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="surface"><User /> María <ChevronDown /></Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent container={pane} align="start">
            <DropdownMenuLabel>maria@example.com</DropdownMenuLabel>
            <DropdownMenuItem leading={<User />}>Profile</DropdownMenuItem>
            <DropdownMenuItem leading={<Settings />} shortcut="⌘,">Settings</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="danger" leading={<LogOut />}>Sign out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </DemoRow>
      <DemoRow label="Options · checkbox and radio items">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="tinted"><SlidersHorizontal /> View</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent container={pane} align="start">
            <DropdownMenuLabel>Show</DropdownMenuLabel>
            <DropdownMenuCheckboxItem checked={showDone} onCheckedChange={setShowDone}>Completed tasks</DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem checked={showArchived} onCheckedChange={setShowArchived}>Archived lists</DropdownMenuCheckboxItem>
            <DropdownMenuSeparator />
            <DropdownMenuLabel>Sort by</DropdownMenuLabel>
            <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
              <DropdownMenuRadioItem value="new">Newest first</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="old">Oldest first</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="name">Name</DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </DemoRow>
    </>
  );
}

export function DropdownMenuSection() {
  return (
    <Section
      id="dropdown-menu"
      eyebrow="Components"
      title="DropdownMenu"
      description="A list of actions that opens from a button, built on Radix DropdownMenu: arrow keys and typeahead move through it, Escape closes it and focus goes back to the trigger. It grows in on the spring like Select's list. On React Native it opens as a bottom sheet, like an action sheet. To choose a value for a form, use Select."
      importLine="import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator } from '@bilursag/solidui-react'"
    >
      <Showcase>
        <PaneMenus />
      </Showcase>
      <PropsTable
        rows={[
          { name: 'open / defaultOpen', type: 'boolean', default: 'false', description: 'On <DropdownMenu>: controlled or uncontrolled. Pair open with onOpenChange.' },
          { name: 'align / side / sideOffset', type: "'start' | 'center' | 'end' / 'top' | 'right' | 'bottom' | 'left' / number", default: "'center' / 'bottom' / 6", description: 'On <DropdownMenuContent>: where the menu opens next to the trigger. It moves to stay on screen.' },
          { name: 'container', type: 'HTMLElement | null', default: 'document.body', description: 'On <DropdownMenuContent>: where it mounts. Inside a .dark/.light area it takes that area’s colors.' },
          { name: 'onSelect', type: '(event) => void', default: '—', description: 'On <DropdownMenuItem>: runs the action, then the menu closes (event.preventDefault() keeps it open). On React Native it runs once the sheet has closed.' },
          { name: 'leading / shortcut', type: 'ReactNode / string', default: '—', description: 'On items: an icon before the text, and a keyboard shortcut on the right as a hint (it doesn’t bind the keys; web only).' },
          { name: 'variant', type: "'default' | 'danger'", default: "'default'", description: "On <DropdownMenuItem>: red text and tint for deleting or leaving. 'destructive' is an alias." },
          { name: 'checked / onCheckedChange', type: 'boolean / (checked) => void', default: 'false', description: 'On <DropdownMenuCheckboxItem>: an on/off option, ticked on the right.' },
          { name: 'value / onValueChange', type: 'string / (value) => void', default: '—', description: 'On <DropdownMenuRadioGroup>: one choice out of its DropdownMenuRadioItems.' },
        ]}
      />
      <CodeBlock
        code={`
<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="secondary" size="icon" aria-label="More actions"><Ellipsis /></Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent align="end">
    <DropdownMenuItem leading={<Pencil />} onSelect={rename}>Rename</DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem variant="danger" leading={<Trash2 />} onSelect={remove}>Delete</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>

// React Native: the same parts in a bottom sheet; icons as components
<DropdownMenuItem icon={PencilIcon} onSelect={rename}>Rename</DropdownMenuItem>
`}
      />
    </Section>
  );
}

// ── Tabs ─────────────────────────────────────────────────────────────────────
export function TabsSection() {
  return (
    <Section
      id="tabs"
      eyebrow="Components"
      title="Tabs"
      description="Panels of content under a row of tabs, built on Radix Tabs: one panel shows at a time, the arrow keys move between tabs and Tab moves into the panel, which fades in. The list is SegmentedControl's track, so the thumb slides on the spring. Use SegmentedControl instead when the choice changes a value (a filter, a unit) rather than what is shown."
      importLine="import { Tabs, TabsList, TabsTrigger, TabsContent } from '@bilursag/solidui-react'"
    >
      <Showcase>
        <DemoRow label="Default" className="block">
          <Tabs defaultValue="overview">
            <TabsList aria-label="Order">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="items">Items</TabsTrigger>
              <TabsTrigger value="activity">Activity</TabsTrigger>
            </TabsList>
            <TabsContent value="overview">
              <Card padding="sm">
                <CardHeader>
                  <CardTitle>Order #1042</CardTitle>
                  <CardDescription>Paid · arriving Thursday</CardDescription>
                </CardHeader>
              </Card>
            </TabsContent>
            <TabsContent value="items">
              <Card padding="sm">
                <CardHeader>
                  <CardTitle>2 items</CardTitle>
                  <CardDescription>Cloud Lamp, Linen Throw</CardDescription>
                </CardHeader>
              </Card>
            </TabsContent>
            <TabsContent value="activity">
              <Card padding="sm">
                <CardHeader>
                  <CardTitle>Shipped</CardTitle>
                  <CardDescription>Left the warehouse this morning.</CardDescription>
                </CardHeader>
              </Card>
            </TabsContent>
          </Tabs>
        </DemoRow>
        <DemoRow label='Small · shape="rounded" · block · a disabled tab' className="block">
          <Tabs defaultValue="mail">
            <TabsList size="sm" shape="rounded" block aria-label="Inbox">
              <TabsTrigger value="mail"><Mail /> Mail</TabsTrigger>
              <TabsTrigger value="alerts"><Bell /> Alerts</TabsTrigger>
              <TabsTrigger value="settings" disabled><Settings /> Settings</TabsTrigger>
            </TabsList>
            <TabsContent value="mail" className="px-1 text-body-sm font-medium text-ink-2">3 unread messages.</TabsContent>
            <TabsContent value="alerts" className="px-1 text-body-sm font-medium text-ink-2">No new alerts.</TabsContent>
          </Tabs>
        </DemoRow>
      </Showcase>
      <PropsTable
        rows={[
          { name: 'value / defaultValue', type: 'string', default: '—', description: "On <Tabs>: controlled or uncontrolled (the shown tab's value)." },
          { name: 'onValueChange', type: '(value: string) => void', default: '—', description: 'On <Tabs>: called when another tab is chosen.' },
          { name: 'activationMode', type: "'automatic' | 'manual'", default: "'automatic'", description: 'On <Tabs>: arrow keys show the panel at once, or only move focus (Enter or Space shows it).' },
          { name: 'size / shape / block', type: "'sm' | 'md' / 'pill' | 'rounded' / boolean", default: "'md' / 'pill' / false", description: 'On <TabsList>: the same as SegmentedControl.' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'On <TabsTrigger>: a tab that can’t be chosen.' },
        ]}
      />
      <CodeBlock
        code={`
<Tabs defaultValue="overview">
  <TabsList aria-label="Order">
    <TabsTrigger value="overview">Overview</TabsTrigger>
    <TabsTrigger value="items">Items</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">…</TabsContent>
  <TabsContent value="items">…</TabsContent>
</Tabs>

// React Native: the same parts, with a selection tick; screen readers hear tabs.
<TabsList accessibilityLabel="Order">…</TabsList>
`}
      />
    </Section>
  );
}

// ── NavItem ──────────────────────────────────────────────────────────────────
const sideLinks = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutGrid },
  { id: 'inbox', label: 'Inbox', icon: Inbox, badge: 3 },
  { id: 'projects', label: 'Projects', icon: Folder },
  { id: 'calendar', label: 'Calendar', icon: CalendarIcon },
  { id: 'team', label: 'Team', icon: Users },
];
const topLinks = ['Overview', 'Projects', 'Team', 'Settings'];

function NavDemos() {
  const [side, setSide] = React.useState('dashboard');
  const [top, setTop] = React.useState('Overview');
  const [pill, setPill] = React.useState('Overview');
  return (
    <>
      <DemoRow label="A sidebar · size md, with icons and a count (click to move the current page)">
        <nav aria-label="Main" className="flex w-60 flex-col gap-1">
          {sideLinks.map(({ id, label, icon: Icon, badge }) => (
            <NavItem
              key={id}
              href={`#${id}`}
              active={side === id}
              leading={<Icon />}
              badge={badge}
              onClick={(e) => {
                e.preventDefault();
                setSide(id);
              }}
            >
              {label}
            </NavItem>
          ))}
          <NavItem href="#reports" leading={<Settings />} disabled>Reports</NavItem>
        </nav>
      </DemoRow>
      <DemoRow label='A navbar · size="sm"'>
        <nav aria-label="Sections" className="flex flex-wrap gap-1">
          {topLinks.map((label) => (
            <NavItem
              key={label}
              size="sm"
              href={`#${label.toLowerCase()}`}
              active={top === label}
              onClick={(e) => {
                e.preventDefault();
                setTop(label);
              }}
            >
              {label}
            </NavItem>
          ))}
        </nav>
      </DemoRow>
      <DemoRow label='shape="pill"'>
        <nav aria-label="Sections, pill" className="flex flex-wrap gap-1">
          {topLinks.map((label) => (
            <NavItem
              key={label}
              size="sm"
              shape="pill"
              href={`#${label.toLowerCase()}`}
              active={pill === label}
              onClick={(e) => {
                e.preventDefault();
                setPill(label);
              }}
            >
              {label}
            </NavItem>
          ))}
        </nav>
      </DemoRow>
    </>
  );
}

export function NavItemSection() {
  return (
    <Section
      id="nav-item"
      eyebrow="Components"
      title="NavItem"
      description='A link in a navigation: an icon, the label and an optional count. The current page sits on the gray fill in semibold and is marked aria-current="page", so screen readers say it. Put a few in a <nav>: in a row for a navbar, in a column for a sidebar or a menu drawer. With asChild it styles your router’s Link.'
      importLine="import { NavItem } from '@bilursag/solidui-react'"
    >
      <Showcase>
        <NavDemos />
      </Showcase>
      <PropsTable
        rows={[
          { name: 'active', type: 'boolean', default: 'false', description: 'The current page: gray fill, semibold and aria-current="page".' },
          { name: 'leading', type: 'ReactNode', default: '—', description: 'An icon before the label. Gray until hovered, ink when active. On React Native: icon, as a component.' },
          { name: 'badge', type: 'ReactNode', default: '—', description: 'A count or short text on the right. A number or string becomes a small pill on the brand tint; an element (a Badge) is shown as is.' },
          { name: 'size', type: "'sm' | 'md'", default: "'md'", description: '36 px for a navbar (32 on a desktop), or at least 44 px for a sidebar or a menu.' },
          { name: 'shape', type: "'rounded' | 'pill'", default: "'rounded'", description: 'Corners of 10 px, or fully round ends.' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'Dimmed, not clickable and out of the Tab order (aria-disabled).' },
          { name: 'asChild', type: 'boolean', default: 'false', description: 'Renders the child (a router Link) with the item’s styles, icon and badge.' },
        ]}
      />
      <CodeBlock
        code={`
// Next.js: the child Link gets the styles, icon and badge
<nav aria-label="Main" className="flex flex-col gap-1">
  <NavItem asChild active={pathname === '/inbox'} leading={<Inbox />} badge={unread}>
    <Link href="/inbox">Inbox</Link>
  </NavItem>
</nav>

// React Native + Expo Router: Link forwards the press
<Link href="/inbox" asChild>
  <NavItem icon={TrayIcon} active={pathname === '/inbox'} badge={unread}>Inbox</NavItem>
</Link>
`}
      />
    </Section>
  );
}

// ── Navbar ───────────────────────────────────────────────────────────────────
const shopLinks = ['Overview', 'Orders', 'Customers', 'Reports'];

/** One demo navbar. Its drawer mounts in the pane (container) to take the pane's colors. */
function DemoNavbar({ pane }: { pane: HTMLDivElement | null }) {
  const [page, setPage] = React.useState('Overview');
  const links = (
    <NavbarLinks aria-label="Demo">
      {shopLinks.map((label) => (
        <NavItem
          key={label}
          href={`#${label.toLowerCase()}`}
          active={page === label}
          onClick={(e) => {
            e.preventDefault();
            setPage(label);
          }}
        >
          {label}
        </NavItem>
      ))}
    </NavbarLinks>
  );
  return (
    <Navbar sticky={false} className="bg-transparent backdrop-blur-none" containerClassName="h-14 px-3 @min-[40rem]/navbar:px-4">
      <NavbarBrand href="#" onClick={(e) => e.preventDefault()}>
        <Mark className="size-7" />
        SolidUI
      </NavbarBrand>
      {links}
      <NavbarActions>
        <Button variant="ghost" size="icon-sm" aria-label="Search">
          <Search />
        </Button>
        <Avatar size="sm" name={people[0].name} src={people[0].src} />
      </NavbarActions>
      <NavbarMenu container={pane} title="SolidUI" description="Signed in as ana@example.com">
        {links}
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary"><LogOut /> Sign out</Button>
          </DialogClose>
        </DialogFooter>
      </NavbarMenu>
    </Navbar>
  );
}

function NavbarDemos() {
  const [pane, setPane] = React.useState<HTMLDivElement | null>(null);
  return (
    <>
      <div ref={setPane} className="contents" />
      <DemoRow label="Drag the corner to make it narrower: under 768 px the links fold into the menu" className="block">
        <div className="w-full min-w-[min(18rem,100%)] max-w-full resize-x overflow-hidden rounded-card bg-surface shadow-soft">
          <DemoNavbar pane={pane} />
          <div className="flex flex-col gap-2 px-4 pb-5 pt-2" aria-hidden>
            <div className="h-3 w-2/5 rounded-pill bg-fill" />
            <div className="h-3 w-4/5 rounded-pill bg-fill" />
            <div className="h-3 w-3/5 rounded-pill bg-fill" />
          </div>
        </div>
      </DemoRow>
      <DemoRow label="On a phone (360 px): the menu button opens a drawer with the same links" className="block">
        <div className="w-[22.5rem] max-w-full overflow-hidden rounded-card bg-surface shadow-soft">
          <DemoNavbar pane={pane} />
        </div>
      </DemoRow>
    </>
  );
}

export function NavbarSection() {
  return (
    <Section
      id="navbar"
      eyebrow="Components"
      title="Navbar"
      description="The bar at the top of a site or an app: the brand, the links, the actions and, on narrow screens, a menu button that opens a drawer with the links. It folds by its own width (a container query), not the window’s, so it also works in a narrow panel. Following a link in the drawer closes it, and so does widening past the fold."
      importLine="import { Navbar, NavbarBrand, NavbarLinks, NavbarActions, NavbarMenu, NavItem } from '@bilursag/solidui-react'"
    >
      <Showcase stacked>
        <NavbarDemos />
      </Showcase>
      <PropsTable
        rows={[
          { name: 'collapse', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'On <Navbar>: below which width of the navbar the links fold into the menu: 640, 768 or 1024 px.' },
          { name: 'sticky', type: 'boolean', default: 'true', description: 'On <Navbar>: stays at the top while the page scrolls, on the canvas color, slightly see-through and blurred.' },
          { name: 'containerClassName', type: 'string', default: '—', description: 'On <Navbar>: classes for the inner row (most width 1280 px, 64 px tall, centered).' },
          { name: 'asChild', type: 'boolean', default: 'false', description: 'On <NavbarBrand>: renders your router’s Link with the brand’s styles.' },
          { name: 'NavbarLinks', type: '<nav>', default: '—', description: 'NavItems in a row of size sm in the bar, or a column of size md inside NavbarMenu. Give it an aria-label.' },
          { name: 'NavbarActions', type: '<div>', default: '—', description: 'The buttons on the right. It stays in the bar at every width.' },
          { name: 'side / size', type: "'left' | 'right' / 'sm' | 'md' | 'lg'", default: "'right' / 'sm'", description: 'On <NavbarMenu>: the edge the drawer comes from and its width (320, 384 or 448 px).' },
          { name: 'title / description', type: 'ReactNode', default: "'Menu' / —", description: 'On <NavbarMenu>: the drawer’s heading and a line under it.' },
          { name: 'label / closeLabel', type: 'string', default: "'Open menu' / 'Close'", description: 'On <NavbarMenu>: the accessible names of the menu and close buttons; translate them here.' },
          { name: 'open / onOpenChange', type: 'boolean / (open) => void', default: '—', description: 'On <NavbarMenu>: controlled state, if you need it.' },
          { name: 'container', type: 'HTMLElement | null', default: 'document.body', description: 'On <NavbarMenu>: where the drawer mounts, as on DialogContent.' },
        ]}
      />
      <CodeBlock
        code={`
// Next.js: write the links once, use them in the bar and in the menu
const links = (
  <NavbarLinks aria-label="Main">
    <NavItem asChild active={pathname === '/docs'}><Link href="/docs">Docs</Link></NavItem>
    <NavItem asChild active={pathname === '/blog'}><Link href="/blog">Blog</Link></NavItem>
  </NavbarLinks>
);

<Navbar>
  <NavbarBrand asChild><Link href="/"><Logo /> Acme</Link></NavbarBrand>
  {links}
  <NavbarActions>
    <Button size="sm">Sign in</Button>
  </NavbarActions>
  <NavbarMenu>
    {links}
    <DialogFooter><Button>Sign in</Button></DialogFooter>
  </NavbarMenu>
</Navbar>

// React Native: the same parts. It sits under the status bar (safe area) and
// folds by its measured width. Inside NavbarMenu, pressing a NavItem closes it.
<Navbar>
  <NavbarBrand>Acme</NavbarBrand>
  <NavbarMenu>
    <NavbarLinks>
      <Link href="/orders" asChild><NavItem icon={ReceiptIcon}>Orders</NavItem></Link>
    </NavbarLinks>
  </NavbarMenu>
</Navbar>
`}
      />
    </Section>
  );
}

// ── Sidebar ──────────────────────────────────────────────────────────────────
const sidebarPages = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutGrid },
  { id: 'inbox', label: 'Inbox', icon: Inbox, badge: 3 },
  { id: 'orders', label: 'Orders', icon: Receipt },
  { id: 'customers', label: 'Customers', icon: Users },
];
const sidebarProjects = [
  { id: 'website', label: 'Website' },
  { id: 'mobile-app', label: 'Mobile app' },
];

/** One demo app. Its drawer mounts in the pane (container) to take the pane's colors. */
function DemoSidebarApp({
  pane,
  collapsible,
  defaultOpen,
}: {
  pane: HTMLDivElement | null;
  collapsible?: 'offcanvas' | 'icon';
  defaultOpen?: boolean;
}) {
  const [page, setPage] = React.useState('inbox');
  const all = [...sidebarPages, ...sidebarProjects];
  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setPage(id);
  };
  return (
    <SidebarLayout className="h-[34rem]" defaultOpen={defaultOpen}>
      <Sidebar container={pane} className="h-full" size="sm" collapsible={collapsible}>
        <SidebarHeader>
          <Mark className="size-7" />
          SolidUI
        </SidebarHeader>
        <SidebarContent aria-label="Demo">
          <SidebarGroup>
            {sidebarPages.map(({ id, label, icon: Icon, badge }) => (
              <NavItem key={id} href={`#${id}`} active={page === id} leading={<Icon />} badge={badge} onClick={go(id)}>
                {label}
              </NavItem>
            ))}
          </SidebarGroup>
          <SidebarGroup label="Projects">
            {sidebarProjects.map(({ id, label }) => (
              <NavItem key={id} href={`#${id}`} active={page === id} leading={<Folder />} onClick={go(id)}>
                {label}
              </NavItem>
            ))}
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <NavItem href="#settings" active={page === 'settings'} leading={<Settings />} onClick={go('settings')}>
            Settings
          </NavItem>
          {/* On the rail: the avatar centered (px-1.5) and the name hidden. */}
          <div className="flex items-center gap-2.5 px-3 py-2 group-data-[state=collapsed]/sidebar:px-1.5">
            <Avatar size="sm" name={people[0].name} src={people[0].src} />
            <span className="truncate text-label font-semibold text-ink group-data-[state=collapsed]/sidebar:hidden">
              {people[0].name}
            </span>
          </div>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset className="m-2 rounded-card bg-surface shadow-soft">
        <div className="flex h-14 shrink-0 items-center gap-2 px-3">
          <SidebarTrigger />
          <span className="text-label font-semibold text-ink">{all.find((p) => p.id === page)?.label ?? 'Settings'}</span>
        </div>
        <div className="flex flex-col gap-2 px-4 pt-2" aria-hidden>
          <div className="h-3 w-2/5 rounded-pill bg-fill" />
          <div className="h-3 w-4/5 rounded-pill bg-fill" />
          <div className="h-3 w-3/5 rounded-pill bg-fill" />
        </div>
      </SidebarInset>
    </SidebarLayout>
  );
}

function SidebarDemos() {
  const [pane, setPane] = React.useState<HTMLDivElement | null>(null);
  return (
    <>
      <div ref={setPane} className="contents" />
      <DemoRow label="The button folds the column away. Drag the corner to make it narrower: under 768 px it becomes a drawer" className="block">
        <div className="w-full min-w-[min(18rem,100%)] max-w-full resize-x overflow-hidden rounded-card bg-canvas shadow-soft">
          <DemoSidebarApp pane={pane} />
        </div>
      </DemoRow>
      <DemoRow label={'collapsible="icon": it folds to a rail of icons, with each label in a tooltip'} className="block">
        <div className="w-full min-w-[min(18rem,100%)] max-w-full resize-x overflow-hidden rounded-card bg-canvas shadow-soft">
          <DemoSidebarApp pane={pane} collapsible="icon" defaultOpen={false} />
        </div>
      </DemoRow>
      <DemoRow label="On a phone (360 px): the button opens the same content in a drawer" className="block">
        <div className="w-[22.5rem] max-w-full overflow-hidden rounded-card bg-canvas shadow-soft">
          <DemoSidebarApp pane={pane} />
        </div>
      </DemoRow>
    </>
  );
}

export function SidebarSection() {
  return (
    <Section
      id="sidebar"
      eyebrow="Components"
      title="Sidebar"
      description="A column of navigation beside the page, for apps and dashboards. You write its content once: when there’s room it’s a sticky column that SidebarTrigger folds away, or narrows to a rail of icons with their labels in tooltips, and below the collapse width the same content opens in a drawer. Like Navbar it goes by the layout’s own width, and following a link in the drawer closes it. Web only: on React Native, Expo Router and React Navigation already give you drawers and tabs."
      importLine="import { SidebarLayout, Sidebar, SidebarHeader, SidebarContent, SidebarGroup, SidebarFooter, SidebarInset, SidebarTrigger, NavItem } from '@bilursag/solidui-react'"
    >
      <Showcase stacked>
        <SidebarDemos />
      </Showcase>
      <PropsTable
        rows={[
          { name: 'collapse', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'On <SidebarLayout>: below which width of the layout the sidebar becomes a drawer: 640, 768 or 1024 px.' },
          { name: 'open / defaultOpen / onOpenChange', type: 'boolean / boolean / (open) => void', default: '— / true / —', description: 'On <SidebarLayout>: whether the column is shown when there’s room. Controlled or uncontrolled.' },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'On <Sidebar>: the column’s width, 240, 256 or 288 px. The drawer is 320 px.' },
          { name: 'collapsible', type: "'offcanvas' | 'icon'", default: "'offcanvas'", description: 'On <Sidebar>: what folding does. icon: it narrows to a 68 px rail of the NavItems’ icons, each label in a tooltip. Give every NavItem a leading icon and put the logo first in the header.' },
          { name: 'tooltip', type: 'ReactNode', default: 'the label', description: 'On <NavItem>: its tooltip on the rail.' },
          { name: 'side', type: "'left' | 'right'", default: "'left'", description: 'On <Sidebar>: the edge the drawer comes from. For a column on the right, also put the Sidebar after the SidebarInset.' },
          { name: 'label / closeLabel', type: 'string', default: "'Sidebar' / 'Close'", description: 'On <Sidebar>: the landmark’s and the drawer’s accessible name, and the close button’s. Translate them here.' },
          { name: 'className', type: 'string', default: 'sticky, 100dvh', description: 'On <Sidebar>: it sticks to the top at the viewport’s height. Under a sticky Navbar, use top-16 h-[calc(100dvh-4rem)].' },
          { name: 'container', type: 'HTMLElement | null', default: 'document.body', description: 'On <Sidebar>: where the drawer and the rail’s tooltips mount, as on DialogContent.' },
          { name: 'group label', type: 'ReactNode', default: '—', description: 'On <SidebarGroup>: a small heading over its links, which also names the group for screen readers.' },
          { name: 'trigger label', type: 'string', default: "'Toggle sidebar'", description: 'On <SidebarTrigger>: its accessible name. It says whether the sidebar is expanded.' },
          { name: 'useSidebar()', type: '{ open, narrow, toggle, … }', default: '—', description: 'The state, for your own trigger or a keyboard shortcut.' },
        ]}
      />
      <CodeBlock
        code={`
<SidebarLayout>
  <Sidebar>
    <SidebarHeader><Logo /> Acme</SidebarHeader>
    <SidebarContent aria-label="Main">
      <SidebarGroup>
        <NavItem asChild active={pathname === '/inbox'} leading={<Inbox />} badge={3}>
          <Link href="/inbox">Inbox</Link>
        </NavItem>
      </SidebarGroup>
      <SidebarGroup label="Projects">…</SidebarGroup>
    </SidebarContent>
    <SidebarFooter>…</SidebarFooter>
  </Sidebar>
  <SidebarInset>
    <header><SidebarTrigger /></header>
    <main>…</main>
  </SidebarInset>
</SidebarLayout>

// A rail of icons when folded. The aside is group/sidebar with data-state,
// so your own footer content can follow it:
<Sidebar collapsible="icon">…</Sidebar>
<span className="group-data-[state=collapsed]/sidebar:hidden">Ana Ruiz</span>

// ⌘B to fold it, with Kbd's useShortcut
const { toggle } = useSidebar();
useShortcut('mod+b', toggle);
`}
      />
    </Section>
  );
}

// ── Popover ──────────────────────────────────────────────────────────────────
/** Each popover mounts in the pane (container) to take the pane's colors. */
function PopoverDemos() {
  const [pane, setPane] = React.useState<HTMLDivElement | null>(null);
  const [sizes, setSizes] = React.useState<string[]>(['m']);
  const [inStock, setInStock] = React.useState(true);
  const [name, setName] = React.useState('Weekend in the hills');
  const [draft, setDraft] = React.useState(name);
  const [editing, setEditing] = React.useState(false);
  const toggleSize = (v: string) => setSizes((s) => (s.includes(v) ? s.filter((x) => x !== v) : [...s, v]));
  return (
    <>
      <div ref={setPane} className="contents" />
      <DemoRow label="Filters: fields inside, and a button that closes it">
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="secondary">
              <SlidersHorizontal /> Filters{sizes.length + (inStock ? 1 : 0) > 0 && ` · ${sizes.length + (inStock ? 1 : 0)}`}
            </Button>
          </PopoverTrigger>
          <PopoverContent container={pane} align="start">
            <PopoverHeader>
              <PopoverTitle>Filters</PopoverTitle>
              <PopoverDescription>The list updates as you choose.</PopoverDescription>
            </PopoverHeader>
            <Fieldset legend="Size" orientation="horizontal">
              {['s', 'm', 'l'].map((v) => (
                <Option key={v} control={<Checkbox checked={sizes.includes(v)} onCheckedChange={() => toggleSize(v)} />} title={v.toUpperCase()} />
              ))}
            </Fieldset>
            <label className="flex items-center justify-between gap-3 px-1 text-body font-medium text-ink">
              Only in stock
              <Switch checked={inStock} onCheckedChange={setInStock} />
            </label>
            <div className="flex justify-end gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSizes([]);
                  setInStock(false);
                }}
              >
                Reset
              </Button>
              <PopoverClose asChild>
                <Button size="sm">Done</Button>
              </PopoverClose>
            </div>
          </PopoverContent>
        </Popover>
      </DemoRow>
      <DemoRow label="A quick edit: focus goes to the field, Escape or a click outside closes it">
        <span className="text-body font-semibold text-ink">{name}</span>
        <Popover
          open={editing}
          onOpenChange={(open) => {
            if (open) setDraft(name);
            setEditing(open);
          }}
        >
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon-sm" aria-label="Rename">
              <Pencil />
            </Button>
          </PopoverTrigger>
          <PopoverContent container={pane} className="w-80">
            <form
              className="flex flex-col gap-4"
              onSubmit={(e) => {
                e.preventDefault();
                setName(draft.trim() || name);
                setEditing(false);
              }}
            >
              <Field label="Name">
                <Input value={draft} onChange={(e) => setDraft(e.target.value)} size="sm" />
              </Field>
              <div className="flex justify-end gap-2">
                <PopoverClose asChild>
                  <Button type="button" variant="ghost" size="sm">Cancel</Button>
                </PopoverClose>
                <Button type="submit" size="sm">Save</Button>
              </div>
            </form>
          </PopoverContent>
        </Popover>
      </DemoRow>
      <DemoRow label="side: bottom (default), top, right, left">
        {(['bottom', 'top', 'right', 'left'] as const).map((side) => (
          <Popover key={side}>
            <PopoverTrigger asChild>
              <Button variant="secondary" size="sm">{side}</Button>
            </PopoverTrigger>
            <PopoverContent container={pane} side={side} className="w-56">
              <PopoverHeader>
                <PopoverTitle>On the {side}</PopoverTitle>
                <PopoverDescription>It flips when there’s no room.</PopoverDescription>
              </PopoverHeader>
            </PopoverContent>
          </Popover>
        ))}
      </DemoRow>
    </>
  );
}

export function PopoverSection() {
  return (
    <Section
      id="popover"
      eyebrow="Components"
      title="Popover"
      description="A small panel that opens from a button and stays until you close it: filters, a quick edit, details. Built on Radix Popover: focus moves in, Escape and a click outside close it, and focus goes back to the button. It can hold fields and buttons, which a Tooltip can’t, and it isn’t a list of actions like a DropdownMenu. On React Native it opens as a bottom sheet."
      importLine="import { Popover, PopoverTrigger, PopoverContent, PopoverHeader, PopoverTitle, PopoverDescription, PopoverClose } from '@bilursag/solidui-react'"
    >
      <Showcase>
        <PopoverDemos />
      </Showcase>
      <PropsTable
        rows={[
          { name: 'side / align', type: "'top' | 'right' | 'bottom' | 'left' / 'start' | 'center' | 'end'", default: "'bottom' / 'center'", description: 'On <PopoverContent>: where it opens. It flips and shifts to stay on screen. Ignored on React Native.' },
          { name: 'sideOffset', type: 'number', default: '8', description: 'On <PopoverContent>: the gap to the trigger, in px.' },
          { name: 'className', type: 'string', default: 'w-72', description: 'On <PopoverContent>: its width (w-80, w-96…) and anything else. It scrolls when taller than the room there is.' },
          { name: 'container', type: 'HTMLElement | null', default: 'document.body', description: 'On <PopoverContent>: where it mounts. Inside a .dark/.light area it takes that area’s colors.' },
          { name: 'open / defaultOpen / onOpenChange', type: 'boolean / boolean / (open) => void', default: '—', description: 'On <Popover>: controlled or uncontrolled state.' },
          { name: 'PopoverTitle', type: 'component', default: '—', description: 'The title. It also names the panel for screen readers.' },
          { name: 'PopoverClose', type: 'component', default: '—', description: 'Closes it; with asChild, your own Button (“Done”, “Cancel”).' },
          { name: 'PopoverAnchor', type: 'component', default: '—', description: 'Web: positions it against another element than the trigger.' },
          { name: 'showClose / dismissible', type: 'boolean', default: 'true / true', description: 'React Native, on <PopoverContent>: the sheet’s close button, and whether the scrim and a drag close it.' },
        ]}
      />
      <CodeBlock
        code={`
<Popover>
  <PopoverTrigger asChild>
    <Button variant="secondary"><SlidersHorizontal /> Filters</Button>
  </PopoverTrigger>
  <PopoverContent align="start">
    <PopoverHeader>
      <PopoverTitle>Filters</PopoverTitle>
      <PopoverDescription>The list updates as you choose.</PopoverDescription>
    </PopoverHeader>
    …
    <PopoverClose asChild><Button size="sm">Done</Button></PopoverClose>
  </PopoverContent>
</Popover>

// React Native: the same parts, and it opens as a bottom sheet
<Popover>
  <PopoverTrigger><Button variant="secondary" leftIcon={SlidersIcon}>Filters</Button></PopoverTrigger>
  <PopoverContent>…</PopoverContent>
</Popover>
`}
      />
    </Section>
  );
}

// ── Tooltip ──────────────────────────────────────────────────────────────────
const formatting = [
  { label: 'Bold', keys: '⌘B', icon: Bold },
  { label: 'Italic', keys: '⌘I', icon: Italic },
  { label: 'Underline', keys: '⌘U', icon: Underline },
  { label: 'Link', keys: '⌘K', icon: Link2 },
];

/** Each tooltip mounts in the pane (container) to take the pane's colors. */
function TooltipDemos() {
  const [pane, setPane] = React.useState<HTMLDivElement | null>(null);
  return (
    <>
      <div ref={setPane} className="contents" />
      <DemoRow label="A toolbar in a TooltipProvider: once one is open, the next opens at once">
        <TooltipProvider>
          <div role="toolbar" aria-label="Formatting" className="flex gap-1 rounded-pill bg-surface p-1 shadow-soft">
            {formatting.map(({ label, keys, icon: Icon }) => (
              <Tooltip key={label}>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon-sm" aria-label={label}>
                    <Icon />
                  </Button>
                </TooltipTrigger>
                <TooltipContent container={pane}>
                  {label} <span className="ml-1 opacity-60">{keys}</span>
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
        </TooltipProvider>
      </DemoRow>
      <DemoRow label="side: top (default), right, bottom, left">
        {(['top', 'right', 'bottom', 'left'] as const).map((side) => (
          <Tooltip key={side}>
            <TooltipTrigger asChild>
              <Button variant="secondary" size="sm">{side}</Button>
            </TooltipTrigger>
            <TooltipContent container={pane} side={side}>
              On the {side}
            </TooltipContent>
          </Tooltip>
        ))}
      </DemoRow>
      <DemoRow label="On anything focusable: it opens with the keyboard too">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="icon-sm" aria-label="Copy link">
              <Copy />
            </Button>
          </TooltipTrigger>
          <TooltipContent container={pane}>Copy link</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <Badge variant="outline" tabIndex={0}>Beta</Badge>
          </TooltipTrigger>
          <TooltipContent container={pane} className="max-w-56">
            Still changing. Tell us what you think before it settles.
          </TooltipContent>
        </Tooltip>
      </DemoRow>
    </>
  );
}

export function TooltipSection() {
  return (
    <Section
      id="tooltip"
      eyebrow="Components"
      title="Tooltip"
      description="A short label over an element while it’s hovered or focused, built on Radix Tooltip: it waits a moment, follows the keyboard, closes with Escape and is announced as the element’s description. Use it to name icon-only buttons, never for something essential: touch screens don’t hover. On React Native it shows on a long press."
      importLine="import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from '@bilursag/solidui-react'"
    >
      <Showcase>
        <TooltipDemos />
      </Showcase>
      <PropsTable
        rows={[
          { name: 'side / align', type: "'top' | 'right' | 'bottom' | 'left' / 'start' | 'center' | 'end'", default: "'top' / 'center'", description: 'On <TooltipContent>: where it opens. It flips when there’s no room. On React Native, top or bottom.' },
          { name: 'sideOffset', type: 'number', default: '6', description: 'On <TooltipContent>: the gap to the trigger, in px.' },
          { name: 'container', type: 'HTMLElement | null', default: 'document.body', description: 'On <TooltipContent>: where it mounts. Inside a .dark/.light area it takes that area’s colors.' },
          { name: 'delayDuration', type: 'number', default: '300', description: 'On <Tooltip> or <TooltipProvider>: how long the pointer rests before it opens, in ms.' },
          { name: 'open / onOpenChange', type: 'boolean / (open) => void', default: '—', description: 'On <Tooltip>: controlled state.' },
          { name: 'TooltipProvider', type: 'component', default: 'optional', description: 'Around a toolbar or the app: its tooltips share the delay, so the next one opens at once.' },
          { name: 'duration', type: 'number', default: '1500', description: 'React Native, on <TooltipContent>: how long it stays after the long press. A tap closes it sooner.' },
        ]}
      />
      <CodeBlock
        code={`
<Tooltip>
  <TooltipTrigger asChild>
    <Button variant="ghost" size="icon-sm" aria-label="Copy link"><Copy /></Button>
  </TooltipTrigger>
  <TooltipContent>Copy link</TooltipContent>
</Tooltip>

// A toolbar: the tooltips share the delay
<TooltipProvider>…</TooltipProvider>

// React Native: the same parts. It shows on a long press (with a light haptic),
// and a text tooltip becomes the trigger's accessibilityHint.
<Tooltip>
  <TooltipTrigger>
    <Button variant="ghost" size="icon-sm" icon={CopyIcon} accessibilityLabel="Copy link" onPress={copy} />
  </TooltipTrigger>
  <TooltipContent>Copy link</TooltipContent>
</Tooltip>
`}
      />
    </Section>
  );
}

// ── Slider ───────────────────────────────────────────────────────────────────
function SliderDemos() {
  const [volume, setVolume] = React.useState(60);
  const [price, setPrice] = React.useState([40, 160]);
  const [committed, setCommitted] = React.useState([40, 160]);
  return (
    <>
      <DemoRow label="In a Field: the label names it; the bubble shows the value while hovered, focused or dragged">
        <div className="w-full max-w-md">
          <Field label="Volume" hint={`${volume}%`}>
            <Slider value={volume} onValueChange={(v) => setVolume(v as number)} formatValue={(v) => `${v}%`} showValue />
          </Field>
        </div>
      </DemoRow>
      <DemoRow label="A range: one name per thumb; onValueCommit runs once when it’s let go">
        <div className="flex w-full max-w-md flex-col gap-2">
          <Slider
            value={price}
            onValueChange={(v) => setPrice(v as number[])}
            onValueCommit={(v) => setCommitted(v as number[])}
            min={0}
            max={200}
            step={5}
            minStepsBetweenThumbs={2}
            thumbLabels={['Minimum price', 'Maximum price']}
            formatValue={(v) => `$${v}`}
            showValue
          />
          <p className="px-1 text-label font-medium text-ink-2">
            ${price[0]} – ${price[1]} · searched for ${committed[0]} – ${committed[1]}
          </p>
        </div>
      </DemoRow>
      <DemoRow label='size="sm", step={10}, and disabled'>
        <div className="flex w-full max-w-md flex-col gap-2">
          <Slider size="sm" defaultValue={30} step={10} aria-label="Brightness" />
          <Slider defaultValue={70} disabled aria-label="Locked" />
        </div>
      </DemoRow>
    </>
  );
}

export function SliderSection() {
  return (
    <Section
      id="slider"
      eyebrow="Components"
      title="Slider"
      description="Pick a number, or a range, by dragging along a track: volume, a price range, a distance. Built on Radix Slider: the arrow keys move it by a step, Page Up and Page Down by ten, Home and End jump to the ends, and each thumb is a slider for screen readers with its value as text. The thumb gives on the spring while pressed; a bubble can show the value. With name inside a form, it sends its value."
      importLine="import { Slider } from '@bilursag/solidui-react'"
    >
      <Showcase stacked>
        <SliderDemos />
      </Showcase>
      <PropsTable
        rows={[
          { name: 'value / defaultValue', type: 'number | number[]', default: 'min', description: 'A number for one thumb, or [from, to] for a range. Callbacks give back the same shape.' },
          { name: 'onValueChange', type: '(value) => void', default: '—', description: 'While the thumb moves.' },
          { name: 'onValueCommit', type: '(value) => void', default: '—', description: 'Once, when it’s let go or a key changes it: save or search here.' },
          { name: 'min / max / step', type: 'number', default: '0 / 100 / 1', description: 'The range and the step it snaps to.' },
          { name: 'minStepsBetweenThumbs', type: 'number', default: '0', description: 'Web: how many steps apart the thumbs of a range stay.' },
          { name: 'formatValue', type: '(value: number) => string', default: 'String', description: 'The value as text for screen readers and the bubble: “$40”, “3 km”.' },
          { name: 'showValue', type: 'boolean', default: 'false', description: 'A bubble with the value above the thumb while it’s hovered, focused or dragged (while dragged on React Native).' },
          { name: 'thumbLabels', type: 'string[]', default: '—', description: 'One name per thumb for a range. One thumb takes the Field’s label or aria-label.' },
          { name: 'size', type: "'sm' | 'md'", default: "'md'", description: 'Track of 4 px with an 18 px thumb, or 8 px with a 24 px thumb.' },
          { name: 'name', type: 'string', default: '—', description: 'Web: inside a form, it sends its value(s).' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'It can’t be moved.' },
        ]}
      />
      <CodeBlock
        code={`
<Field label="Volume">
  <Slider value={volume} onValueChange={setVolume} formatValue={(v) => \`\${v}%\`} showValue />
</Field>

// A range
<Slider
  defaultValue={[40, 160]}
  max={200}
  step={5}
  thumbLabels={['Minimum price', 'Maximum price']}
  formatValue={(v) => \`$\${v}\`}
  onValueCommit={search}
/>

// React Native: the same props (accessibilityLabel instead of aria-label)
<Slider value={volume} onValueChange={setVolume} accessibilityLabel="Volume" />
`}
      />
    </Section>
  );
}

// ── Accordion ────────────────────────────────────────────────────────────────
const faq = [
  {
    value: 'arrival',
    question: 'When will my order arrive?',
    answer: 'In two to four working days. You get an email with the tracking link as soon as it leaves the warehouse.',
  },
  {
    value: 'returns',
    question: 'Can I return something?',
    answer: 'Yes, within 30 days and for free. Start the return from your orders and drop the parcel at any pickup point.',
  },
  {
    value: 'payment',
    question: 'Which payment methods do you take?',
    answer: 'Cards, Apple Pay and Google Pay, and bank transfers for orders over $500.',
  },
];

function AccordionDemos() {
  const [alerts, setAlerts] = React.useState({ orders: true, offers: false });
  return (
    <>
      <DemoRow label='type="single" collapsible: one open at a time, and it can close again'>
        <Accordion type="single" collapsible defaultValue="arrival" className="w-full max-w-lg">
          {faq.map(({ value, question, answer }) => (
            <AccordionItem key={value} value={value}>
              <AccordionTrigger>{question}</AccordionTrigger>
              <AccordionContent>{answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </DemoRow>
      <DemoRow label='variant="plain" in a Card, type="multiple": each opens on its own'>
        <Card className="w-full max-w-lg py-2">
          <Accordion type="multiple" variant="plain" defaultValue={['notifications']}>
            <AccordionItem value="notifications">
              <AccordionTrigger leading={<Bell />}>Notifications</AccordionTrigger>
              <AccordionContent className="flex flex-col gap-3">
                <label className="flex items-center justify-between gap-4 text-body font-medium text-ink">
                  Order updates
                  <Switch checked={alerts.orders} onCheckedChange={(orders) => setAlerts((a) => ({ ...a, orders }))} />
                </label>
                <label className="flex items-center justify-between gap-4 text-body font-medium text-ink">
                  Offers and news
                  <Switch checked={alerts.offers} onCheckedChange={(offers) => setAlerts((a) => ({ ...a, offers }))} />
                </label>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="shipping">
              <AccordionTrigger leading={<Package />}>Shipping address</AccordionTrigger>
              <AccordionContent>Av. Providencia 1208, Santiago. Change it at checkout or in your profile.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="billing" disabled>
              <AccordionTrigger leading={<Receipt />}>Billing (disabled)</AccordionTrigger>
              <AccordionContent>Invoices for your company.</AccordionContent>
            </AccordionItem>
          </Accordion>
        </Card>
      </DemoRow>
    </>
  );
}

export function AccordionSection() {
  return (
    <Section
      id="accordion"
      eyebrow="Components"
      title="Accordion"
      description="Sections that open and close under their headings: questions and answers, settings, the details of an order. Built on Radix Accordion: each heading is a button that says whether it’s expanded, the arrow keys move between headings, and each panel is a region named by its heading. The panel’s height grows in and the chevron turns over on the spring, instantly under reduced motion. For panels that replace each other under a row of labels, use Tabs."
      importLine="import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@bilursag/solidui-react'"
    >
      <Showcase stacked>
        <AccordionDemos />
      </Showcase>
      <PropsTable
        rows={[
          { name: 'type', type: "'single' | 'multiple'", default: '—', description: 'On <Accordion>: one item open at a time, or each on its own. Required.' },
          { name: 'collapsible', type: 'boolean', default: 'false', description: 'On <Accordion type="single">: the open item can close again, leaving none open.' },
          { name: 'value / defaultValue / onValueChange', type: 'string (single) or string[] (multiple)', default: '—', description: 'On <Accordion>: the open item(s), controlled or uncontrolled. None open is \'\' for single.' },
          { name: 'variant', type: "'filled' | 'plain'", default: "'filled'", description: 'On <Accordion>: gray tiles with a gap, or no fill with a hairline between items (inside a Card).' },
          { name: 'headingLevel', type: '2 | 3 | 4 | 5 | 6', default: '3', description: 'Web, on <Accordion>: the heading each trigger sits in, to fit the page’s outline.' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'On <Accordion> or <AccordionItem>: it can’t be opened or closed.' },
          { name: 'value', type: 'string', default: '—', description: 'On <AccordionItem>: its unique value. Required.' },
          { name: 'leading', type: 'ReactNode', default: '—', description: 'On <AccordionTrigger>: an icon before the label. On React Native, icon (a component).' },
        ]}
      />
      <CodeBlock
        code={`
<Accordion type="single" collapsible defaultValue="arrival">
  <AccordionItem value="arrival">
    <AccordionTrigger>When will my order arrive?</AccordionTrigger>
    <AccordionContent>In two to four working days.</AccordionContent>
  </AccordionItem>
  <AccordionItem value="returns">…</AccordionItem>
</Accordion>

// In a Card: no fill, a hairline between items
<Card className="py-2">
  <Accordion type="multiple" variant="plain">…</Accordion>
</Card>

// React Native: the same parts and props; put Text in the content
<AccordionItem value="arrival">
  <AccordionTrigger icon={TruckIcon}>When will my order arrive?</AccordionTrigger>
  <AccordionContent><Text variant="body-sm">In two to four working days.</Text></AccordionContent>
</AccordionItem>
`}
      />
    </Section>
  );
}

// ── Alert ────────────────────────────────────────────────────────────────────
function AlertDemos() {
  const [shown, setShown] = React.useState(true);
  return (
    <>
      <DemoRow label="variant: default, brand, success, warning, danger">
        <div className="flex w-full max-w-xl flex-col gap-3">
          <Alert>
            <AlertTitle>Prices include taxes</AlertTitle>
            <AlertDescription>Shipping is added at checkout.</AlertDescription>
          </Alert>
          <Alert variant="brand">
            <AlertTitle>New: pay in three installments</AlertTitle>
            <AlertDescription>With no interest on orders over $100.</AlertDescription>
          </Alert>
          <Alert variant="success">
            <AlertTitle>Your order is on its way</AlertTitle>
            <AlertDescription>It should arrive on Thursday.</AlertDescription>
          </Alert>
          <Alert variant="warning">
            <AlertTitle>Your card expires soon</AlertTitle>
            <AlertDescription>
              Update it before 31 December to keep your plan. <a href="#alert">See how</a>
            </AlertDescription>
          </Alert>
          <Alert variant="danger">
            <AlertTitle>We couldn’t save your changes</AlertTitle>
            <AlertDescription>Check your connection and try again.</AlertDescription>
          </Alert>
        </div>
      </DemoRow>
      <DemoRow label="With actions, and onDismiss for a close button">
        <div className="flex w-full max-w-xl flex-col gap-3">
          {shown ? (
            <Alert variant="warning" onDismiss={() => setShown(false)}>
              <AlertTitle>Two-step sign-in is off</AlertTitle>
              <AlertDescription>Turn it on so nobody else can get into your account, even with your password.</AlertDescription>
              <AlertActions>
                <Button size="xs">Turn it on</Button>
                <Button size="xs" variant="ghost" onClick={() => setShown(false)}>Later</Button>
              </AlertActions>
            </Alert>
          ) : (
            <Button size="sm" variant="secondary" className="self-start" onClick={() => setShown(true)}>
              Show the alert again
            </Button>
          )}
        </div>
      </DemoRow>
      <DemoRow label="Your own icon, no icon, or only a title">
        <div className="flex w-full max-w-xl flex-col gap-3">
          <Alert variant="brand" icon={<Package />}>
            <AlertTitle>Free returns until 15 January</AlertTitle>
            <AlertDescription>For everything you buy in December.</AlertDescription>
          </Alert>
          <Alert icon={null}>
            <AlertDescription>You’re viewing an archived project. Changes are turned off.</AlertDescription>
          </Alert>
          <Alert variant="success">
            <AlertTitle>Saved</AlertTitle>
          </Alert>
        </div>
      </DemoRow>
    </>
  );
}

export function AlertSection() {
  return (
    <Section
      id="alert"
      eyebrow="Components"
      title="Alert"
      description="A message that stays in the page: a notice above a form, a warning in a card, an error after a failed save. It’s tinted with its variant’s color and has its mark in front: an i, a tick or a !. Danger alerts have role=“alert”, so screen readers read them at once when they appear; the rest have role=“status”. For a message that comes and goes, use a toast."
      importLine="import { Alert, AlertTitle, AlertDescription, AlertActions } from '@bilursag/solidui-react'"
    >
      <Showcase stacked>
        <AlertDemos />
      </Showcase>
      <PropsTable
        rows={[
          { name: 'variant', type: "'default' | 'brand' | 'success' | 'warning' | 'danger'", default: "'default'", description: 'The tint and the mark. destructive is an alias of danger.' },
          { name: 'icon', type: 'ReactNode | null', default: 'the mark', description: 'Your own icon instead of the mark, or null for none. On React Native, an icon component.' },
          { name: 'onDismiss', type: '() => void', default: '—', description: 'Shows a close button in the corner that calls it. On React Native, onDismiss too.' },
          { name: 'dismissLabel', type: 'string', default: "'Dismiss'", description: 'The close button’s name for screen readers.' },
          { name: 'AlertTitle / AlertDescription', type: 'component', default: '—', description: 'The title in semibold and the text under it. Links in the description are underlined.' },
          { name: 'AlertActions', type: 'component', default: '—', description: 'A row of buttons under the description; xs or sm Buttons fit best.' },
        ]}
      />
      <CodeBlock
        code={`
<Alert variant="warning" onDismiss={() => setShown(false)}>
  <AlertTitle>Two-step sign-in is off</AlertTitle>
  <AlertDescription>Turn it on so nobody else can get into your account.</AlertDescription>
  <AlertActions>
    <Button size="xs">Turn it on</Button>
  </AlertActions>
</Alert>

// React Native: the same parts and props
<Alert variant="danger">
  <AlertTitle>We couldn’t save your changes</AlertTitle>
  <AlertDescription>Check your connection and try again.</AlertDescription>
</Alert>
`}
      />
    </Section>
  );
}

// ── Separator ────────────────────────────────────────────────────────────────
export function SeparatorSection() {
  return (
    <Section
      id="separator"
      eyebrow="Components"
      title="Separator"
      description="A thin line in the theme’s line color between groups of content: the parts of a card, links in a footer, buttons in a toolbar. Give it text and the text sits in the middle, as in “or” between two ways to sign in. It’s decorative by default, so screen readers skip it; pass decorative={false} when it splits the content into parts."
      importLine="import { Separator } from '@bilursag/solidui-react'"
    >
      <Showcase stacked>
        <DemoRow label="Across, between the parts of a card">
          <Card className="w-full max-w-sm">
            <CardHeader>
              <CardTitle>Order #1042</CardTitle>
              <CardDescription>Placed on 14 December</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <Separator />
              <div className="flex justify-between text-body-sm font-medium text-ink-2">
                <span>2 items</span>
                <span className="font-semibold text-ink">$48.00</span>
              </div>
            </CardContent>
          </Card>
        </DemoRow>
        <DemoRow label="orientation=&quot;vertical&quot;, between items in a row">
          <div className="flex h-5 items-center gap-3 font-rounded text-body-sm font-semibold text-ink-2">
            <a href="#separator" className="hover:text-ink">Docs</a>
            <Separator orientation="vertical" />
            <a href="#separator" className="hover:text-ink">Components</a>
            <Separator orientation="vertical" />
            <a href="#separator" className="hover:text-ink">Changelog</a>
          </div>
        </DemoRow>
        <DemoRow label="With text in the middle">
          <div className="flex w-full max-w-sm flex-col gap-4">
            <Button variant="surface" block>
              <Mail />
              Continue with email
            </Button>
            <Separator>or</Separator>
            <Button variant="secondary" block>
              <Globe />
              Continue with Google
            </Button>
          </div>
        </DemoRow>
      </Showcase>
      <PropsTable
        rows={[
          { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'A line across, or up and down between items in a row (it stretches to the row’s height).' },
          { name: 'decorative', type: 'boolean', default: 'true', description: 'Screen readers skip it. Set it to false when it splits the content into parts, and it’s announced as a separator.' },
          { name: 'children', type: 'ReactNode', default: '—', description: 'Text in the middle of the line, such as “or”.' },
        ]}
      />
      <CodeBlock
        code={`
<Separator />

<div className="flex h-5 items-center gap-3">
  Docs <Separator orientation="vertical" /> Components
</div>

<Separator>or</Separator>

// React Native: the same props
<Separator decorative={false} />
`}
      />
    </Section>
  );
}

// ── Toggle ───────────────────────────────────────────────────────────────────
function ToggleDemos() {
  const [favorite, setFavorite] = React.useState(true);
  const [marks, setMarks] = React.useState<string[]>(['bold']);
  const [align, setAlign] = React.useState('left');
  const [view, setView] = React.useState('grid');
  return (
    <>
      <DemoRow label="A Toggle alone: ghost (default) and secondary, off and on">
        <Toggle aria-label="Bold"><Bold /></Toggle>
        <Toggle aria-label="Italic" defaultPressed><Italic /></Toggle>
        <Toggle variant="secondary" pressed={favorite} onPressedChange={setFavorite}>
          <Heart />
          {favorite ? 'Saved' : 'Save'}
        </Toggle>
        <Toggle variant="secondary" disabled>Disabled</Toggle>
      </DemoRow>
      <DemoRow label="type=&quot;multiple&quot;: any number on, as in a text editor’s toolbar">
        <ToggleGroup type="multiple" value={marks} onValueChange={setMarks} aria-label="Text style">
          <ToggleGroupItem value="bold" aria-label="Bold"><Bold /></ToggleGroupItem>
          <ToggleGroupItem value="italic" aria-label="Italic"><Italic /></ToggleGroupItem>
          <ToggleGroupItem value="underline" aria-label="Underline"><Underline /></ToggleGroupItem>
        </ToggleGroup>
        <Separator orientation="vertical" className="h-6 self-center" />
        <ToggleGroup type="single" value={align} onValueChange={setAlign} aria-label="Alignment">
          <ToggleGroupItem value="left" aria-label="Align left"><AlignLeft /></ToggleGroupItem>
          <ToggleGroupItem value="center" aria-label="Align center"><AlignCenter /></ToggleGroupItem>
          <ToggleGroupItem value="right" aria-label="Align right"><AlignRight /></ToggleGroupItem>
        </ToggleGroup>
      </DemoRow>
      <DemoRow label="type=&quot;single&quot; with text, variant=&quot;secondary&quot; and shape=&quot;rounded&quot;">
        <ToggleGroup type="single" variant="secondary" shape="rounded" value={view} onValueChange={(v) => v && setView(v)} aria-label="View">
          <ToggleGroupItem value="grid"><LayoutGrid />Grid</ToggleGroupItem>
          <ToggleGroupItem value="list"><List />List</ToggleGroupItem>
        </ToggleGroup>
      </DemoRow>
      <DemoRow label="size: sm, md (default), lg">
        {(['sm', 'md', 'lg'] as const).map((size) => (
          <ToggleGroup key={size} type="multiple" size={size} defaultValue={['bold']} aria-label={`Text style, ${size}`}>
            <ToggleGroupItem value="bold" aria-label="Bold"><Bold /></ToggleGroupItem>
            <ToggleGroupItem value="italic" aria-label="Italic"><Italic /></ToggleGroupItem>
            <ToggleGroupItem value="link" aria-label="Link"><Link2 /></ToggleGroupItem>
          </ToggleGroup>
        ))}
      </DemoRow>
    </>
  );
}

export function ToggleSection() {
  return (
    <Section
      id="toggle"
      eyebrow="Components"
      title="Toggle"
      description="A button that stays pressed until it’s pressed again: bold in an editor, a favorite, a grid view. The ghost variant is quiet while off and takes the brand tint while on; secondary sits on the gray fill and takes the brand color. ToggleGroup puts a few in a row that work as one: at most one on, or any number. Built on Radix Toggle and ToggleGroup, so screen readers hear whether each is pressed, and Tab enters a group once while the arrow keys move inside it. For a setting that applies at once, use a Switch; for exactly one choice always made, a SegmentedControl."
      importLine="import { Toggle, ToggleGroup, ToggleGroupItem } from '@bilursag/solidui-react'"
    >
      <Showcase stacked>
        <ToggleDemos />
      </Showcase>
      <PropsTable
        rows={[
          { name: 'pressed / defaultPressed', type: 'boolean', default: 'false', description: 'On <Toggle>: whether it’s on, controlled or starting. onPressedChange gets the new state.' },
          { name: 'variant', type: "'ghost' | 'secondary'", default: "'ghost'", description: 'ghost: quiet while off, the brand tint while on. secondary: the gray fill while off, the brand color while on.' },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: '36, 44 or 52 px tall (32, 36 or 40 on a desktop), and square with an icon alone.' },
          { name: 'shape', type: "'pill' | 'rounded'", default: "'pill'", description: 'Fully round ends, or rounded corners like Button’s shape="rounded".' },
          { name: 'type', type: "'single' | 'multiple'", default: '—', description: 'On <ToggleGroup>, required: at most one on (pressing it again turns it off), or any number.' },
          { name: 'value / defaultValue', type: 'string | string[]', default: '—', description: 'On <ToggleGroup>: the value that’s on (single, "" for none) or the values that are (multiple). onValueChange gets the new one.' },
          { name: 'ToggleGroupItem', type: 'component', default: '—', description: 'One toggle in the group, with its value. It takes the group’s variant, size and shape unless you give it its own.' },
          { name: 'icon', type: 'IconComponent', default: '—', description: 'React Native only: the icon before the text (or alone, with accessibilityLabel). On the web, put the icon inside.' },
        ]}
      />
      <CodeBlock
        code={`
<Toggle aria-label="Bold" pressed={bold} onPressedChange={setBold}>
  <Bold />
</Toggle>

<ToggleGroup type="multiple" value={marks} onValueChange={setMarks} aria-label="Text style">
  <ToggleGroupItem value="bold" aria-label="Bold"><Bold /></ToggleGroupItem>
  <ToggleGroupItem value="italic" aria-label="Italic"><Italic /></ToggleGroupItem>
</ToggleGroup>

// React Native: icons go in the icon prop
<ToggleGroup type="single" value={align} onValueChange={setAlign} accessibilityLabel="Alignment">
  <ToggleGroupItem value="left" icon={TextAlignLeftIcon} accessibilityLabel="Align left" />
  <ToggleGroupItem value="center" icon={TextAlignCenterIcon} accessibilityLabel="Align center" />
</ToggleGroup>
`}
      />
    </Section>
  );
}

// ── Empty ────────────────────────────────────────────────────────────────────
function EmptyDemos() {
  const [query, setQuery] = React.useState('desk lamp');
  return (
    <>
      <DemoRow label="In a card: an icon, a title, a line and the action that fixes it">
        <Card className="w-full max-w-md">
          <Empty>
            <EmptyMedia><Inbox /></EmptyMedia>
            <EmptyTitle>No messages yet</EmptyTitle>
            <EmptyDescription>When someone writes to you, their message shows up here.</EmptyDescription>
            <EmptyActions>
              <Button size="sm"><Send />Write a message</Button>
            </EmptyActions>
          </Empty>
        </Card>
      </DemoRow>
      <DemoRow label="variant=&quot;fill&quot;, to mark out an area of a page, with two actions">
        <Empty variant="fill" className="max-w-xl">
          <EmptyMedia><Folder /></EmptyMedia>
          <EmptyTitle>No projects yet</EmptyTitle>
          <EmptyDescription>Start one from scratch, or bring in the files you already have.</EmptyDescription>
          <EmptyActions>
            <Button size="sm"><Plus />New project</Button>
            <Button size="sm" variant="surface"><FileDown />Import</Button>
          </EmptyActions>
        </Empty>
      </DemoRow>
      <DemoRow label="No results: the description says how to get some">
        <div className="flex w-full max-w-md flex-col gap-2">
          <Input leading={<Search />} value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search products" />
          <Empty className="py-8">
            <EmptyMedia><Search /></EmptyMedia>
            <EmptyTitle>{query ? `Nothing found for “${query}”` : 'Search the shop'}</EmptyTitle>
            <EmptyDescription>
              {query ? (
                <>Check the spelling or try fewer words. <a href="#empty" onClick={(e) => { e.preventDefault(); setQuery(''); }}>Clear the search</a></>
              ) : (
                'Type a product name, a brand or a color.'
              )}
            </EmptyDescription>
          </Empty>
        </div>
      </DemoRow>
    </>
  );
}

export function EmptySection() {
  return (
    <Section
      id="empty"
      eyebrow="Components"
      title="Empty"
      description="What a list, a table or a page shows while it has nothing in it: an icon, a title that says what’s missing, a line on what to do about it, and the action that fixes it, centered with room around them. It works in a card, on the page, or on the gray fill to mark out an area. Inside a Command use CommandEmpty, and inside a Table, TableEmpty."
      importLine="import { Empty, EmptyMedia, EmptyTitle, EmptyDescription, EmptyActions } from '@bilursag/solidui-react'"
    >
      <Showcase stacked>
        <EmptyDemos />
      </Showcase>
      <PropsTable
        rows={[
          { name: 'variant', type: "'plain' | 'fill'", default: "'plain'", description: 'On <Empty>: on whatever is behind it, or on the gray fill with large corners.' },
          { name: 'EmptyMedia', type: 'component', default: '—', description: 'The icon on top, in a soft circle. variant="default" shows an illustration or an avatar as it is. On React Native, pass the icon component as icon.' },
          { name: 'EmptyTitle', type: 'component', default: '—', description: 'What’s missing, in semibold: an <h3>, like CardTitle. A heading for screen readers on React Native.' },
          { name: 'EmptyDescription', type: 'component', default: '—', description: 'A line or two on why it’s empty or what to do. Links in it are underlined.' },
          { name: 'EmptyActions', type: 'component', default: '—', description: 'The buttons that fix it, centered under the text; sm Buttons fit best.' },
        ]}
      />
      <CodeBlock
        code={`
<Empty>
  <EmptyMedia><Inbox /></EmptyMedia>
  <EmptyTitle>No messages yet</EmptyTitle>
  <EmptyDescription>When someone writes to you, their message shows up here.</EmptyDescription>
  <EmptyActions>
    <Button size="sm">Write a message</Button>
  </EmptyActions>
</Empty>

// React Native: the icon goes in EmptyMedia's icon prop
<Empty variant="fill">
  <EmptyMedia icon={FolderIcon} />
  <EmptyTitle>No projects yet</EmptyTitle>
  <EmptyDescription>Start one from scratch, or bring in your files.</EmptyDescription>
</Empty>
`}
      />
    </Section>
  );
}

// ── Combobox ─────────────────────────────────────────────────────────────────
const comboboxCountries = [
  ['ar', 'Argentina'], ['au', 'Australia'], ['br', 'Brazil'], ['ca', 'Canada'], ['cl', 'Chile'], ['co', 'Colombia'],
  ['de', 'Germany'], ['es', 'Spain'], ['fr', 'France'], ['gb', 'United Kingdom'], ['it', 'Italy'], ['jp', 'Japan'],
  ['mx', 'Mexico'], ['nl', 'Netherlands'], ['pe', 'Peru'], ['pt', 'Portugal'], ['se', 'Sweden'], ['us', 'United States'],
  ['uy', 'Uruguay'],
] as const;

const comboboxZones = [
  { region: 'Americas', zones: [['America/Santiago', 'Santiago', ['Chile']], ['America/Buenos_Aires', 'Buenos Aires', ['Argentina']], ['America/Mexico_City', 'Mexico City', ['México', 'CDMX']], ['America/New_York', 'New York', ['Eastern', 'EST']], ['America/Los_Angeles', 'Los Angeles', ['Pacific', 'PST']]] },
  { region: 'Europe', zones: [['Europe/London', 'London', ['GMT', 'UK']], ['Europe/Madrid', 'Madrid', ['España', 'CET']], ['Europe/Berlin', 'Berlin', ['Deutschland', 'CET']]] },
  { region: 'Asia and Pacific', zones: [['Asia/Tokyo', 'Tokyo', ['Japan', 'JST']], ['Australia/Sydney', 'Sydney', ['Australia', 'AEST']]] },
] as const;

/** The lists mount in the pane (container) to take the pane's colors. */
function ComboboxDemos() {
  const [pane, setPane] = React.useState<HTMLDivElement | null>(null);
  const [country, setCountry] = React.useState('cl');
  const [zone, setZone] = React.useState<string>();
  const [category, setCategory] = React.useState<string>();
  return (
    <>
      <div ref={setPane} className="contents" />
      <DemoRow label="In a Field: type to filter, ↑ ↓ and Enter to pick. Try “united” or a code like “jp”">
        <div className="w-full max-w-xs">
          <Field label="Country">
            <Combobox value={country} onValueChange={setCountry}>
              <ComboboxTrigger leading={<Globe />}>
                <ComboboxValue placeholder="Choose a country" />
              </ComboboxTrigger>
              <ComboboxContent container={pane} label="Countries">
                <ComboboxInput placeholder="Search countries…" />
                <ComboboxList>
                  <ComboboxEmpty>No country found</ComboboxEmpty>
                  {comboboxCountries.map(([code, name]) => (
                    <ComboboxItem key={code} value={code} keywords={[code]}>{name}</ComboboxItem>
                  ))}
                </ComboboxList>
              </ComboboxContent>
            </Combobox>
          </Field>
        </div>
      </DemoRow>
      <DemoRow label="Groups with headings, and keywords that find a city by its country or its zone’s short name">
        <div className="w-full max-w-xs">
          <Field label="Time zone" hint="Used for reminders and reports.">
            <Combobox value={zone} onValueChange={setZone}>
              <ComboboxTrigger>
                <ComboboxValue placeholder="Choose a time zone" />
              </ComboboxTrigger>
              <ComboboxContent container={pane} label="Time zones">
                <ComboboxInput placeholder="Search cities…" />
                <ComboboxList>
                  <ComboboxEmpty>No city found</ComboboxEmpty>
                  {comboboxZones.map(({ region, zones }) => (
                    <ComboboxGroup key={region} heading={region}>
                      {zones.map(([id, city, keywords]) => (
                        <ComboboxItem key={id} value={id} keywords={keywords}>{city}</ComboboxItem>
                      ))}
                    </ComboboxGroup>
                  ))}
                </ComboboxList>
              </ComboboxContent>
            </Combobox>
          </Field>
        </div>
      </DemoRow>
      <DemoRow label="With an error from Field, size=&quot;sm&quot;, and disabled">
        <div className="flex w-full max-w-xs flex-col gap-4">
          <Field label="Category" error={category ? undefined : 'Choose a category to publish.'}>
            <Combobox value={category} onValueChange={setCategory}>
              <ComboboxTrigger size="sm">
                <ComboboxValue placeholder="Choose a category" />
              </ComboboxTrigger>
              <ComboboxContent container={pane} label="Categories">
                <ComboboxInput placeholder="Search…" />
                <ComboboxList>
                  <ComboboxEmpty>Nothing found</ComboboxEmpty>
                  <ComboboxItem value="lighting" leading={<Package />}>Lighting</ComboboxItem>
                  <ComboboxItem value="furniture" leading={<Package />}>Furniture</ComboboxItem>
                  <ComboboxItem value="kitchen" leading={<Package />}>Kitchen</ComboboxItem>
                  <ComboboxItem value="garden" leading={<Package />} disabled>Garden (coming soon)</ComboboxItem>
                </ComboboxList>
              </ComboboxContent>
            </Combobox>
          </Field>
          <Combobox disabled defaultValue="cl">
            <ComboboxTrigger size="sm" aria-label="Country">
              <ComboboxValue>Chile</ComboboxValue>
            </ComboboxTrigger>
          </Combobox>
        </div>
      </DemoRow>
    </>
  );
}

export function ComboboxSection() {
  return (
    <Section
      id="combobox"
      eyebrow="Components"
      title="Combobox"
      description="Pick one option from a long list by typing: a field like Select’s, with a search box over the list. Typing filters it, ignoring case and accents, and an item’s keywords find it too; ↑ ↓ move through it and Enter picks. The chosen option is ticked, and highlighted when the list opens again. Built on Popover and Command. On React Native the list opens in a bottom sheet whose search box takes the keyboard. For a handful of options, Select is quicker."
      importLine="import { Combobox, ComboboxTrigger, ComboboxValue, ComboboxContent, ComboboxInput, ComboboxList, ComboboxEmpty, ComboboxItem } from '@bilursag/solidui-react'"
    >
      <Showcase stacked>
        <ComboboxDemos />
      </Showcase>
      <PropsTable
        rows={[
          { name: 'value / defaultValue', type: 'string', default: '—', description: 'On <Combobox>: the chosen item’s value, controlled or starting. onValueChange gets the new one.' },
          { name: 'name', type: 'string', default: '—', description: 'Adds a hidden input with the value, so forms get it. Web only.' },
          { name: 'search / onSearchChange', type: 'string', default: '—', description: 'The search text, controlled. Otherwise it starts empty each time the list opens.' },
          { name: 'shouldFilter', type: 'boolean', default: 'true', description: 'Turn it off to filter yourself, for instance with results from a server, and show only the items you want.' },
          { name: 'filter', type: '(value, search, keywords) => boolean', default: 'every word', description: 'Decides whether an item matches. By default every word of the search appears in its text or keywords.' },
          { name: 'ComboboxTrigger', type: 'component', default: '—', description: 'The field, like SelectTrigger: size, invalid and leading. Inside a Field it takes the label, the hint and the error.' },
          { name: 'ComboboxValue', type: 'component', default: '—', description: 'The chosen item’s text, or the placeholder. Children replace the text.' },
          { name: 'ComboboxContent', type: 'component', default: '—', description: 'The panel, as wide as the field. label names it for screen readers; align and container as on PopoverContent. On React Native, a title.' },
          { name: 'ComboboxItem', type: 'component', default: '—', description: 'One option: value, keywords, disabled, leading (icon on React Native) and onSelect. Its text is what the field shows.' },
          { name: 'ComboboxInput / List / Empty / Group / Separator', type: 'component', default: '—', description: 'The search box, the scrolling list, what shows when nothing matches, headed groups and a line between them, as in Command.' },
        ]}
      />
      <CodeBlock
        code={`
<Field label="Country">
  <Combobox value={country} onValueChange={setCountry}>
    <ComboboxTrigger>
      <ComboboxValue placeholder="Choose a country" />
    </ComboboxTrigger>
    <ComboboxContent label="Countries">
      <ComboboxInput placeholder="Search countries…" />
      <ComboboxList>
        <ComboboxEmpty>No country found</ComboboxEmpty>
        {countries.map((c) => (
          <ComboboxItem key={c.code} value={c.code} keywords={[c.code]}>
            {c.name}
          </ComboboxItem>
        ))}
      </ComboboxList>
    </ComboboxContent>
  </Combobox>
</Field>

// React Native: the same parts; the list opens in a bottom sheet
<ComboboxContent title="Country" label="Search countries">…</ComboboxContent>
`}
      />
    </Section>
  );
}

// ── Breadcrumb ───────────────────────────────────────────────────────────────
/** The dropdown mounts in the pane (container) to take the pane's colors. */
function BreadcrumbDemos() {
  const [pane, setPane] = React.useState<HTMLDivElement | null>(null);
  return (
    <>
      <div ref={setPane} className="contents" />
      <DemoRow label="A trail with an icon on the first level; the last item is the current page">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#breadcrumb"><House />Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="#breadcrumb">Orders</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>#1042</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </DemoRow>
      <DemoRow label="A long trail: the middle levels fold into a menu">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#breadcrumb">Projects</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <BreadcrumbEllipsis />
                </DropdownMenuTrigger>
                <DropdownMenuContent container={pane} align="start">
                  <DropdownMenuItem>Website redesign</DropdownMenuItem>
                  <DropdownMenuItem>Design system</DropdownMenuItem>
                  <DropdownMenuItem>Components</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="#breadcrumb">Forms</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Slider</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </DemoRow>
      <DemoRow label="Your own separator, and a long label cut short">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#breadcrumb">Docs</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator>/</BreadcrumbSeparator>
            <BreadcrumbItem>
              <BreadcrumbLink href="#breadcrumb">Guides</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator>/</BreadcrumbSeparator>
            <BreadcrumbItem>
              <BreadcrumbPage>Setting up payments, taxes and invoices for a new store</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </DemoRow>
    </>
  );
}

export function BreadcrumbSection() {
  return (
    <Section
      id="breadcrumb"
      eyebrow="Components"
      title="Breadcrumb"
      description="Where the current page sits in the site: Home › Orders › #1042. It’s a nav named “Breadcrumb” around an ordered list, so screen readers say how many levels there are. The last item is the current page (aria-current=“page”). Links highlight on hover. Long labels end in an ellipsis, and the middle of a long trail can fold into a menu."
      importLine="import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator, BreadcrumbEllipsis } from '@bilursag/solidui-react'"
    >
      <Showcase stacked>
        <BreadcrumbDemos />
      </Showcase>
      <PropsTable
        rows={[
          { name: 'aria-label', type: 'string', default: "'Breadcrumb'", description: 'On <Breadcrumb>: the nav’s name. Translate it here.' },
          { name: 'asChild', type: 'boolean', default: 'false', description: 'On <BreadcrumbLink>: renders your router’s Link (with its href) with these styles.' },
          { name: 'BreadcrumbPage', type: 'component', default: '—', description: 'The current page: ink, semibold, aria-current="page". Not a link.' },
          { name: 'children', type: 'ReactNode', default: 'a chevron', description: 'On <BreadcrumbSeparator>: your own separator (“/”, “·”). Hidden from screen readers.' },
          { name: 'label', type: 'string', default: "'More pages'", description: 'On <BreadcrumbEllipsis>: its name. It’s a button: put it in a DropdownMenuTrigger (asChild).' },
          { name: 'onPress', type: '() => void', default: '—', description: 'React Native, on <BreadcrumbLink> and <BreadcrumbEllipsis>. With Expo Router, wrap the link in <Link asChild>.' },
        ]}
      />
      <CodeBlock
        code={`
<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink asChild><Link href="/"><House /> Home</Link></BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbLink asChild><Link href="/orders">Orders</Link></BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbPage>#1042</BreadcrumbPage>
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>

// The middle levels in a menu
<BreadcrumbItem>
  <DropdownMenu>
    <DropdownMenuTrigger asChild><BreadcrumbEllipsis /></DropdownMenuTrigger>
    <DropdownMenuContent align="start">…</DropdownMenuContent>
  </DropdownMenu>
</BreadcrumbItem>

// React Native: the same parts; links take onPress (or <Link asChild> with Expo Router)
<BreadcrumbLink icon={HomeIcon} onPress={() => router.push('/')}>Home</BreadcrumbLink>
`}
      />
    </Section>
  );
}

// ── Pagination ───────────────────────────────────────────────────────────────
function PaginationDemos() {
  const [page, setPage] = React.useState(6);
  const [small, setSmall] = React.useState(1);
  const [compact, setCompact] = React.useState(3);
  const [parts, setParts] = React.useState(2);
  const perPage = 20;
  const total = 392;
  return (
    <>
      <DemoRow label="Twenty pages: the arrows stay put, and the control keeps its width as you page through">
        <div className="flex flex-col items-start gap-2">
          <Pagination page={page} count={Math.ceil(total / perPage)} onPageChange={setPage} />
          <p className="px-1 font-rounded text-body-sm font-medium text-ink-2 tabular-nums">
            Orders {(page - 1) * perPage + 1}–{Math.min(page * perPage, total)} of {total}
          </p>
        </div>
      </DemoRow>
      <DemoRow label="Small, and a few pages (no ellipsis)">
        <Pagination size="sm" page={small} count={5} onPageChange={setSmall} />
      </DemoRow>
      <DemoRow label="Compact, for narrow spaces: only the arrows and where you are">
        <Pagination compact page={compact} count={12} onPageChange={setCompact} />
      </DemoRow>
      <DemoRow label="From parts: links (your router’s Link with asChild), pages from paginationRange()">
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                href="#pagination"
                aria-disabled={parts <= 1 || undefined}
                onClick={(e) => { e.preventDefault(); setParts((p) => Math.max(1, p - 1)); }}
              >
                Previous
              </PaginationPrevious>
            </PaginationItem>
            {paginationRange({ page: parts, count: 8 }).map((p) => (
              <PaginationItem key={p}>
                {typeof p === 'number' ? (
                  <PaginationLink
                    href="#pagination"
                    isActive={p === parts}
                    onClick={(e) => { e.preventDefault(); setParts(p); }}
                  >
                    {p}
                  </PaginationLink>
                ) : (
                  <PaginationEllipsis />
                )}
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext
                href="#pagination"
                aria-disabled={parts >= 8 || undefined}
                onClick={(e) => { e.preventDefault(); setParts((p) => Math.min(8, p + 1)); }}
              >
                Next
              </PaginationNext>
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </DemoRow>
      <DemoRow label="Disabled (while the results load, say)">
        <Pagination disabled page={3} count={10} />
      </DemoRow>
    </>
  );
}

export function PaginationSection() {
  return (
    <Section
      id="pagination"
      eyebrow="Components"
      title="Pagination"
      description="Moves through pages of results: ‹ 1 … 5 6 7 … 20 ›. The current page sits on a dark pill (aria-current=“page”). The arrows stay in place and turn off at the ends but keep focus, and past the first pages the control keeps the same width, so nothing jumps under the pointer. Give it a count and it draws itself; for your router’s links, build it from parts."
      importLine="import { Pagination } from '@bilursag/solidui-react'"
    >
      <Showcase stacked>
        <PaginationDemos />
      </Showcase>
      <PropsTable
        rows={[
          { name: 'page / defaultPage', type: 'number', default: '— / 1', description: 'The current page, from 1. Controlled with onPageChange, or uncontrolled.' },
          { name: 'count', type: 'number', default: '—', description: 'How many pages. With it Pagination draws the whole control; without it, it’s the <nav> around your parts.' },
          { name: 'onPageChange', type: '(page: number) => void', default: '—', description: 'Called with the page chosen (by a number or an arrow).' },
          { name: 'getHref', type: '(page: number) => string', default: '—', description: 'Makes the pages plain links (<a href>) instead of buttons.' },
          { name: 'siblingCount / boundaryCount', type: 'number', default: '1 / 1', description: 'Pages shown on each side of the current one, and always shown at each end.' },
          { name: 'compact', type: 'boolean', default: 'false', description: 'Only the arrows and “3 of 20” (a polite live region), for narrow spaces.' },
          { name: 'size', type: "'sm' | 'md'", default: "'md'", description: 'Items of 36 or 44 px (32 or 36 on a desktop).' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'Turns every page and arrow off.' },
          { name: 'labels', type: 'Partial<PaginationLabels>', default: 'English', description: 'nav, previous, next, page(p) and status(page, count): what screen readers hear. Translate them here.' },
          { name: 'isActive / asChild', type: 'boolean', default: 'false', description: 'On <PaginationLink>: the current page, and your router’s Link as the element. Previous and Next take asChild and label too.' },
        ]}
      />
      <CodeBlock
        code={`
const [page, setPage] = useState(1)
<Pagination page={page} count={20} onPageChange={setPage} />
<Pagination compact page={page} count={20} onPageChange={setPage} />

// Links (a full page load per page)
<Pagination page={page} count={20} getHref={(p) => \`/orders?page=\${p}\`} />

// From parts, with your router's Link
<Pagination>
  <PaginationContent>
    <PaginationItem>
      <PaginationPrevious asChild aria-disabled={page === 1}><Link href={\`?page=\${page - 1}\`} /></PaginationPrevious>
    </PaginationItem>
    {paginationRange({ page, count }).map((p) => (
      <PaginationItem key={p}>
        {typeof p === 'number' ? (
          <PaginationLink asChild isActive={p === page}><Link href={\`?page=\${p}\`}>{p}</Link></PaginationLink>
        ) : (
          <PaginationEllipsis />
        )}
      </PaginationItem>
    ))}
    …
  </PaginationContent>
</Pagination>

// React Native: the same props (no getHref); pages give on the spring, with a selection haptic
<Pagination page={page} count={20} onPageChange={setPage} />
`}
      />
    </Section>
  );
}

// ── Table ────────────────────────────────────────────────────────────────────
const orders = [
  { id: '#1042', customer: 'Ana Rojas', status: 'Paid', date: '2026-12-09', total: 120 },
  { id: '#1043', customer: 'Diego Soto', status: 'Pending', date: '2026-12-10', total: 48.5 },
  { id: '#1044', customer: 'Camila Pérez', status: 'Paid', date: '2026-12-10', total: 310 },
  { id: '#1045', customer: 'Tomás Vidal', status: 'Refunded', date: '2026-12-11', total: 75.9 },
  { id: '#1046', customer: 'Isidora Muñoz', status: 'Paid', date: '2026-12-12', total: 19.99 },
] as const;

type Order = (typeof orders)[number];
type OrderKey = 'id' | 'customer' | 'date' | 'total';

const money = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
const statusBadge = { Paid: 'success', Pending: 'warning', Refunded: 'secondary' } as const;

function TableDemos() {
  const [sort, setSort] = React.useState<{ key: OrderKey; dir: TableSort }>({ key: 'date', dir: 'descending' });
  const [picked, setPicked] = React.useState<Set<string>>(() => new Set(['#1044']));

  const rows = [...orders].sort((a: Order, b: Order) => {
    const by = a[sort.key] < b[sort.key] ? -1 : a[sort.key] > b[sort.key] ? 1 : 0;
    return sort.dir === 'ascending' ? by : -by;
  });
  // Not sorted by this column → ascending → descending → ascending…
  const sortBy = (key: OrderKey) => () =>
    setSort((s) => ({ key, dir: s.key === key && s.dir === 'ascending' ? 'descending' : 'ascending' }));
  const sortOf = (key: OrderKey) => (sort.key === key ? sort.dir : false);
  const all = picked.size === orders.length ? true : picked.size > 0 ? 'indeterminate' : false;
  const toggle = (id: string, on: boolean) =>
    setPicked((p) => {
      const next = new Set(p);
      if (on) next.add(id);
      else next.delete(id);
      return next;
    });

  return (
    <>
      <DemoRow label="Sortable columns, row selection, badges, amounts lined up at the end and a total" className="block">
        <Table>
          <TableCaption>
            {picked.size > 0 ? `${picked.size} of ${orders.length} orders selected` : `${orders.length} orders this week`}
          </TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>
                <Checkbox
                  aria-label="Select all orders"
                  checked={all}
                  onCheckedChange={(on) => setPicked(on ? new Set(orders.map((o) => o.id)) : new Set())}
                />
              </TableHead>
              <TableHead sort={sortOf('id')} onSort={sortBy('id')}>Order</TableHead>
              <TableHead sort={sortOf('customer')} onSort={sortBy('customer')}>Customer</TableHead>
              <TableHead>Status</TableHead>
              <TableHead sort={sortOf('date')} onSort={sortBy('date')}>Date</TableHead>
              <TableHead align="end" sort={sortOf('total')} onSort={sortBy('total')}>Total</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((o) => (
              <TableRow key={o.id} selected={picked.has(o.id)}>
                <TableCell>
                  <Checkbox
                    aria-label={`Select order ${o.id}`}
                    checked={picked.has(o.id)}
                    onCheckedChange={(on) => toggle(o.id, on)}
                  />
                </TableCell>
                <TableCell className="font-semibold">{o.id}</TableCell>
                <TableCell className="whitespace-nowrap">{o.customer}</TableCell>
                <TableCell><Badge variant={statusBadge[o.status]}>{o.status}</Badge></TableCell>
                <TableCell className="whitespace-nowrap text-ink-2 tabular-nums">{o.date}</TableCell>
                <TableCell align="end">{money(o.total)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell colSpan={5}>Total</TableCell>
              <TableCell align="end">{money(orders.reduce((n, o) => n + o.total, 0))}</TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </DemoRow>
      <DemoRow label="Small, inside a Card (variant plain)" className="block">
        <Card padding="none" className="max-w-md overflow-hidden">
          <CardHeader className="px-5 pt-5 pb-1">
            <CardTitle>Shipping rates</CardTitle>
          </CardHeader>
          <Table variant="plain" size="sm">
            <TableHeader>
              <TableRow>
                <TableHead>Zone</TableHead>
                <TableHead>Arrives in</TableHead>
                <TableHead align="end">Price</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow><TableCell>Santiago</TableCell><TableCell>1 day</TableCell><TableCell align="end">$3.90</TableCell></TableRow>
              <TableRow><TableCell>North and south</TableCell><TableCell>2–4 days</TableCell><TableCell align="end">$6.90</TableCell></TableRow>
              <TableRow><TableCell>Easter Island</TableCell><TableCell>7 days</TableCell><TableCell align="end">$14.90</TableCell></TableRow>
            </TableBody>
          </Table>
        </Card>
      </DemoRow>
      <DemoRow label="No rows yet" className="block">
        <Table containerProps={{ className: 'max-w-md' }}>
          <TableHeader>
            <TableRow>
              <TableHead>Invoice</TableHead>
              <TableHead>Due</TableHead>
              <TableHead align="end">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableEmpty colSpan={3}>
              <span className="flex flex-col items-center gap-2">
                <Receipt className="size-6 text-ink-3" aria-hidden />
                No invoices yet. They show up here once you bill a customer.
              </span>
            </TableEmpty>
          </TableBody>
        </Table>
      </DemoRow>
    </>
  );
}

export function TableSection() {
  return (
    <Section
      id="table"
      eyebrow="Components"
      title="Table"
      description="Rows and columns of data in a real <table>, so screen readers announce each cell’s column. Rows are split by a hairline on a soft surface, amounts line up at the end in tabular figures, and the box scrolls sideways when the table is wider than the page. Heads can sort (aria-sort), rows can be selected, and a footer holds totals."
      importLine="import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@bilursag/solidui-react'"
    >
      <Showcase stacked>
        <TableDemos />
      </Showcase>
      <PropsTable
        rows={[
          { name: 'variant', type: "'card' | 'plain'", default: "'card'", description: 'On <Table>: on a surface with a soft shadow, or none (for a table already inside a Card).' },
          { name: 'size', type: "'sm' | 'md'", default: "'md'", description: 'On <Table>: compact or comfortable rows.' },
          { name: 'containerProps', type: 'div props', default: '—', description: 'On <Table>: for the box that scrolls sideways. Give it tabIndex={0} and an aria-label when the table is wider than the page, so the keyboard can scroll it.' },
          { name: 'align', type: "'start' | 'center' | 'end'", default: "'start'", description: 'On <TableHead> and <TableCell>: end for numbers and amounts (cells at the end get tabular figures).' },
          { name: 'sort', type: "'ascending' | 'descending' | false", default: 'false', description: 'On <TableHead>: how the column is sorted now. Sets aria-sort.' },
          { name: 'onSort', type: '() => void', default: '—', description: 'On <TableHead>: makes the label a button with an arrow. You choose the next order.' },
          { name: 'selected', type: 'boolean', default: 'false', description: 'On <TableRow>: a chosen row, on the brand tint (data-state="selected").' },
          { name: 'colSpan', type: 'number', default: '—', description: 'On <TableEmpty>: how many columns the message spans.' },
          { name: 'columns', type: 'TableColumn[]', default: '—', description: 'React Native: on <Table>, each column’s flex or width and align, in order, so heads and cells line up.' },
          { name: 'onPress / minWidth', type: '() => void / number', default: '—', description: 'React Native: a pressable row (with a selection haptic), and the width under which the table scrolls sideways.' },
        ]}
      />
      <CodeBlock
        code={`
const [sort, setSort] = useState<{ key: 'date' | 'total'; dir: TableSort }>({ key: 'date', dir: 'descending' })

<Table>
  <TableCaption>Orders this week</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead>Order</TableHead>
      <TableHead>Status</TableHead>
      <TableHead
        align="end"
        sort={sort.key === 'total' ? sort.dir : false}
        onSort={() => setSort((s) => ({ key: 'total', dir: s.dir === 'ascending' ? 'descending' : 'ascending' }))}
      >
        Total
      </TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    {orders.map((o) => (
      <TableRow key={o.id} selected={picked.has(o.id)}>
        <TableCell>{o.id}</TableCell>
        <TableCell><Badge variant="success">{o.status}</Badge></TableCell>
        <TableCell align="end">{money(o.total)}</TableCell>
      </TableRow>
    ))}
  </TableBody>
  <TableFooter>
    <TableRow>
      <TableCell colSpan={2}>Total</TableCell>
      <TableCell align="end">{money(sum)}</TableCell>
    </TableRow>
  </TableFooter>
</Table>

// No rows
<TableBody>
  <TableEmpty colSpan={3}>No invoices yet.</TableEmpty>
</TableBody>

// React Native: the same parts. Columns line up through \`columns\`; rows take onPress.
<Table columns={[{ flex: 2 }, { flex: 1 }, { width: 96, align: 'end' }]} minWidth={420}>
  <TableHeader>
    <TableRow>
      <TableHead>Order</TableHead>
      <TableHead>Status</TableHead>
      <TableHead sort="descending" onSort={toggleTotal}>Total</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow onPress={() => router.push('/orders/1042')}>
      <TableCell>#1042</TableCell>
      <TableCell><Badge variant="success">Paid</Badge></TableCell>
      <TableCell>$120.00</TableCell>
    </TableRow>
  </TableBody>
</Table>
`}
      />
    </Section>
  );
}

// ── DatePicker ───────────────────────────────────────────────────────────────
const isWeekend = (d: Date) => d.getDay() === 0 || d.getDay() === 6;
const nights = (r?: DateRange) => (r?.from && r.to ? Math.round((r.to.getTime() - r.from.getTime()) / 86_400_000) : 0);

function DatePickerDemos() {
  const today = React.useMemo(() => {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  }, []);
  const [delivery, setDelivery] = React.useState<Date | undefined>(undefined);
  const [trip, setTrip] = React.useState<DateRange | undefined>(undefined);
  const [day, setDay] = React.useState<Date | undefined>(today);
  const [stay, setStay] = React.useState<DateRange | undefined>(undefined);
  const long = new Intl.DateTimeFormat('en-US', { dateStyle: 'full' });

  return (
    <>
      <DemoRow label="In a Field, from today on (earlier days are off)" className="block">
        <div className="max-w-sm">
          <Field label="Delivery date" hint={delivery ? `Arrives ${long.format(delivery)}.` : 'We deliver every day.'}>
            <DatePicker value={delivery} onValueChange={setDelivery} min={today} />
          </Field>
        </div>
      </DemoRow>
      <DemoRow label="A range, in Spanish (es-CL: the week starts on Monday)" className="block">
        <div className="max-w-sm">
          <Field label="Fechas del viaje" hint={nights(trip) ? `${nights(trip)} noches` : 'Elige la ida y la vuelta.'}>
            <DatePicker
              mode="range"
              locale="es-CL"
              placeholder="Elige las fechas"
              value={trip}
              onValueChange={setTrip}
              min={today}
              labels={{ previousMonth: 'Mes anterior', nextMonth: 'Mes siguiente', dialog: 'Elige las fechas' }}
            />
          </Field>
        </div>
      </DemoRow>
      <DemoRow label="Calendar on its own: one day, and a range with weekends off">
        <Card className="w-fit" padding="sm">
          <Calendar value={day} onValueChange={setDay} />
        </Card>
        <Card className="w-fit" padding="sm">
          <Calendar mode="range" value={stay} onValueChange={setStay} disabledDates={isWeekend} min={today} />
        </Card>
      </DemoRow>
    </>
  );
}

export function DatePickerSection() {
  return (
    <Section
      id="date-picker"
      eyebrow="Components"
      title="DatePicker"
      description="A field that opens a calendar to pick a day or a range. It looks like Select, writes the date in the locale’s words, and takes the month names and the first day of the week from the locale too — no date library. The calendar works from the keyboard: arrows by day and week, Page Up/Down by month (with Shift, by year), Home/End to the week’s ends. Calendar is also there on its own."
      importLine="import { DatePicker, Calendar } from '@bilursag/solidui-react'"
    >
      <Showcase stacked>
        <DatePickerDemos />
      </Showcase>
      <PropsTable
        rows={[
          { name: 'mode', type: "'single' | 'range'", default: "'single'", description: 'One day, or a first and a last day ({ from, to }). A range closes when both are chosen.' },
          { name: 'value / defaultValue', type: 'Date | DateRange', default: '—', description: 'The chosen day or range, controlled (with onValueChange) or not. Days are local dates at midnight.' },
          { name: 'onValueChange', type: '(value) => void', default: '—', description: 'Called with the day, or the range so far (to is missing after the first pick).' },
          { name: 'min / max', type: 'Date', default: '—', description: 'The earliest and latest days that can be picked. The arrows stop at their months.' },
          { name: 'disabledDates', type: '(date: Date) => boolean', default: '—', description: 'Days that can’t be picked: weekends, booked nights, holidays.' },
          { name: 'locale', type: 'string', default: 'the browser’s', description: 'Names, date format and the first day of the week (Monday where the browser can’t tell).' },
          { name: 'weekStartsOn', type: '0–6', default: 'the locale’s', description: '0 = Sunday … 6 = Saturday.' },
          { name: 'formatOptions', type: 'Intl.DateTimeFormatOptions', default: "{ dateStyle: 'medium' }", description: 'On <DatePicker>: how the field writes the date.' },
          { name: 'placeholder', type: 'string', default: "'Pick a date'", description: 'On <DatePicker>: shown while nothing is chosen.' },
          { name: 'size / invalid / disabled', type: "'sm' | 'md' | 'lg' / boolean", default: "'md' / false", description: 'On <DatePicker>: like Select. Inside <Field error> it turns red by itself.' },
          { name: 'name', type: 'string', default: '—', description: 'On <DatePicker>: a hidden input with 2026-12-14 for forms (a range sends nameFrom and nameTo).' },
          { name: 'open / onOpenChange', type: 'boolean', default: '—', description: 'On <DatePicker>: the calendar’s open state, if you need it.' },
          { name: 'month / onMonthChange', type: 'Date', default: '—', description: 'On <Calendar>: the month shown, controlled. defaultMonth sets the first one.' },
          { name: 'showOutsideDays', type: 'boolean', default: 'true', description: 'On <Calendar>: the faint days of the months around it.' },
          { name: 'labels', type: 'Partial<DatePickerLabels>', default: 'English', description: 'previousMonth, nextMonth and (on DatePicker) dialog: what screen readers hear.' },
        ]}
      />
      <CodeBlock
        code={`
const [date, setDate] = useState<Date>()
<Field label="Delivery date">
  <DatePicker value={date} onValueChange={setDate} min={new Date()} />
</Field>

// A range, in Spanish
const [trip, setTrip] = useState<DateRange>()
<DatePicker mode="range" locale="es-CL" value={trip} onValueChange={setTrip} placeholder="Elige las fechas" />

// In a form: sends delivery=2026-12-14
<DatePicker name="delivery" defaultValue={new Date()} />

// The calendar on its own
<Calendar value={date} onValueChange={setDate} disabledDates={(d) => d.getDay() === 0} />

// React Native: the same props; the calendar opens in a bottom sheet, days give on the spring with a haptic
<DatePicker value={date} onValueChange={setDate} />
`}
      />
    </Section>
  );
}

// ── TimePicker ───────────────────────────────────────────────────────────────
function TimePickerDemos() {
  const [pickup, setPickup] = React.useState<string | undefined>(undefined);
  const [reserva, setReserva] = React.useState('20:30');
  return (
    <>
      <DemoRow label="In a Field, every 15 minutes between 9:00 and 18:00, on a 12-hour clock (en-US)" className="block">
        <div className="max-w-sm">
          <Field label="Pickup time" hint={pickup ? `The value is "${pickup}".` : 'We open from 9 AM to 6 PM.'}>
            <TimePicker locale="en-US" value={pickup} onValueChange={setPickup} min="09:00" max="18:00" minuteStep={15} />
          </Field>
        </div>
      </DemoRow>
      <DemoRow label="In Spanish (es-ES, a 24-hour clock), with translated labels" className="block">
        <div className="max-w-sm">
          <Field label="Hora de la reserva">
            <TimePicker
              locale="es-ES"
              placeholder="Elige una hora"
              value={reserva}
              onValueChange={setReserva}
              labels={{ dialog: 'Elige una hora', hours: 'Horas', minutes: 'Minutos', done: 'Listo' }}
            />
          </Field>
        </div>
      </DemoRow>
      <DemoRow label="hourCycle={24} with every minute, size=&quot;sm&quot;, and disabled" className="block">
        <div className="flex max-w-sm flex-col gap-3">
          <TimePicker locale="en-US" hourCycle={24} minuteStep={1} size="sm" aria-label="Alarm" />
          <TimePicker locale="en-US" defaultValue="07:45" disabled aria-label="Alarm, disabled" />
        </div>
      </DemoRow>
    </>
  );
}

export function TimePickerSection() {
  return (
    <Section
      id="time-picker"
      eyebrow="Components"
      title="TimePicker"
      description="A field that opens a panel to pick a time of day: a column of hours and one of minutes, plus AM/PM where the locale writes times that way. It looks like DatePicker and writes the time in the locale’s words, but the value is always “HH:mm” on a 24-hour clock, like <input type=&quot;time&quot;>. Picking in a column changes the time at once; Done, Enter, Escape or a click outside close it. From the keyboard, ↑ ↓ pick in a column and ← → move between columns. On React Native the columns open in a bottom sheet."
      importLine="import { TimePicker } from '@bilursag/solidui-react'"
    >
      <Showcase stacked>
        <TimePickerDemos />
      </Showcase>
      <PropsTable
        rows={[
          { name: 'value / defaultValue', type: 'string', default: '—', description: 'The time as "HH:mm", 24-hour: "14:30". onValueChange gets the new one each time a column changes.' },
          { name: 'minuteStep', type: 'number', default: '5', description: 'Minutes between the offered ones; 1 offers all 60. A value between them is offered too.' },
          { name: 'min / max', type: 'string', default: '—', description: 'The earliest and latest times that can be picked, as "HH:mm". Hours and minutes outside are off.' },
          { name: 'locale', type: 'string', default: 'the browser’s', description: 'How the time is written, the AM/PM words, and whether there is an AM/PM column. Rendering on a server? Pass one, so the server and the browser write the time alike.' },
          { name: 'hourCycle', type: '12 | 24', default: 'the locale’s', description: 'Shows or hides the AM/PM column whatever the locale. The value stays 24-hour.' },
          { name: 'name', type: 'string', default: '—', description: 'Adds a hidden input with the value as "HH:mm", so forms get it. Web only.' },
          { name: 'size / invalid / disabled', type: '—', default: "'md'", description: 'As on DatePicker. Inside <Field error> it shows as invalid by itself.' },
          { name: 'labels', type: 'Partial<TimePickerLabels>', default: 'English', description: 'dialog, hours, minutes, period and done: the panel’s and columns’ names for screen readers, and the button.' },
          { name: 'open / onOpenChange', type: 'boolean', default: '—', description: 'The panel’s open state, controlled.' },
        ]}
      />
      <CodeBlock
        code={`
<Field label="Pickup time">
  <TimePicker name="pickup" value={time} onValueChange={setTime} min="09:00" max="18:00" minuteStep={15} />
</Field>

// Spanish, 24-hour
<TimePicker locale="es-ES" labels={{ dialog: 'Elige una hora', hours: 'Horas', minutes: 'Minutos', done: 'Listo' }} />

// React Native: the same props; the columns open in a bottom sheet
<TimePicker value={time} onValueChange={setTime} />
`}
      />
    </Section>
  );
}

// ── TagInput ─────────────────────────────────────────────────────────────────
const isEmail = (t: string) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(t);
const rejectMessage: Record<TagRejectReason, (tag: string) => string> = {
  invalid: (tag) => `“${tag}” is not an email address.`,
  duplicate: (tag) => `${tag} is already on the list.`,
  max: () => 'Up to 5 people per invite.',
};

function TagInputDemos() {
  const [topics, setTopics] = React.useState(['Design', 'React']);
  const [people, setPeople] = React.useState<string[]>(['ada@example.com']);
  const [error, setError] = React.useState<string>();
  return (
    <>
      <DemoRow label="In a Field: Enter or a comma adds a tag; Backspace in the empty box removes the last" className="block">
        <div className="max-w-md">
          <Field label="Topics" hint={`${topics.length} topics. Repeats are skipped, whatever the case.`}>
            <TagInput value={topics} onValueChange={setTopics} placeholder="Add a topic" />
          </Field>
        </div>
      </DemoRow>
      <DemoRow label="validate, max={5} and onReject: paste “bob@example.com; nope, cy@example.com”" className="block">
        <div className="max-w-md">
          <Field label="Invite people" hint="Separate addresses with commas, spaces or semicolons." error={error}>
            <TagInput
              name="invite"
              value={people}
              onValueChange={(next) => { setPeople(next); setError(undefined); }}
              delimiters={[',', ';', ' ']}
              validate={isEmail}
              max={5}
              onReject={(tag, reason) => setError(rejectMessage[reason](tag))}
              placeholder="name@example.com"
            />
          </Field>
        </div>
      </DemoRow>
      <DemoRow label="size=&quot;sm&quot;, and disabled" className="block">
        <div className="flex max-w-md flex-col gap-3">
          <TagInput size="sm" defaultValue={['urgent']} placeholder="Add a label" aria-label="Labels" />
          <TagInput disabled defaultValue={['read-only', 'archived']} aria-label="Labels, disabled" />
        </div>
      </DemoRow>
    </>
  );
}

export function TagInputSection() {
  return (
    <Section
      id="tag-input"
      eyebrow="Components"
      title="TagInput"
      description="A text box that turns what you type into tags: topics, labels, email addresses. Enter or a comma adds one, and pasting “a, b, c” or a list on several lines adds them all. Each tag is a chip with an ✕. Backspace in the empty box removes the last tag; ← moves to the tags, where Backspace or Delete removes the one in focus. Repeats are turned down ignoring case, and so are tags that validate refuses or past max: onReject says why, and the text stays in the box to fix. Screen readers hear each tag added or removed."
      importLine="import { TagInput } from '@bilursag/solidui-react'"
    >
      <Showcase stacked>
        <TagInputDemos />
      </Showcase>
      <PropsTable
        rows={[
          { name: 'value / defaultValue', type: 'string[]', default: '[]', description: 'The tags, controlled or starting. onValueChange gets the new list after each add or removal.' },
          { name: 'delimiters', type: 'string[]', default: "[',']", description: 'Characters that end a tag as you type or paste, besides Enter. Line breaks always do.' },
          { name: 'validate', type: '(tag, tags) => boolean', default: '—', description: 'Return false to turn a tag down. It stays in the box, with the red ring, to fix.' },
          { name: 'max', type: 'number', default: '—', description: 'The most tags it takes. Past it, tags are turned down with the reason max.' },
          { name: 'allowDuplicates', type: 'boolean', default: 'false', description: 'Off: “Design” and “design” count as one, and the second is turned down as a duplicate.' },
          { name: 'onReject', type: "(tag, 'invalid' | 'duplicate' | 'max') => void", default: '—', description: 'Called for each tag turned down, with why. Show a Field error with it.' },
          { name: 'addOnBlur', type: 'boolean', default: 'true', description: 'Adds what’s typed when the box loses focus, so nothing is lost on submit.' },
          { name: 'name', type: 'string', default: '—', description: 'Sends one form value per tag, under that name. Web only.' },
          { name: 'size / invalid / disabled', type: '—', default: "'md'", description: 'As on Input. The box grows a row at a time as the tags wrap.' },
          { name: 'labels', type: 'Partial<TagInputLabels>', default: 'English', description: 'remove, added and removed: functions of the tag, for the ✕ button and the announcements.' },
        ]}
      />
      <CodeBlock
        code={`
<Field label="Invite people" error={error}>
  <TagInput
    name="invite"
    value={emails}
    onValueChange={setEmails}
    delimiters={[',', ';', ' ']}
    validate={(tag) => isEmail(tag)}
    max={5}
    onReject={(tag, reason) => setError(messages[reason](tag))}
  />
</Field>

// React Native: the same props; the return key adds a tag
<TagInput value={topics} onValueChange={setTopics} placeholder="Add a topic" />
`}
      />
    </Section>
  );
}

// ── FileUpload ───────────────────────────────────────────────────────────────
const photoRejectMessage: Record<FileRejectReason, (name: string) => string> = {
  type: (name) => `${name} is not a PNG, JPG or WebP image.`,
  size: (name) => `${name} is over 5 MB.`,
  duplicate: (name) => `${name} is already on the list.`,
  max: () => 'Up to 4 photos.',
};

/** Pretends to upload each file: a bit more every few hundred milliseconds. */
function useFakeUpload(files: File[]) {
  const [sent, setSent] = React.useState(() => new Map<File, number>());
  React.useEffect(() => {
    const timer = setInterval(() => {
      setSent((prev) => {
        if (files.every((f) => (prev.get(f) ?? 0) >= 100)) return prev;
        const next = new Map(prev);
        for (const f of files) next.set(f, Math.min(100, (prev.get(f) ?? 0) + 6 + Math.random() * 14));
        return next;
      });
    }, 350);
    return () => clearInterval(timer);
  }, [files]);
  return (file: File) => sent.get(file) ?? 0;
}

function FileUploadDemos() {
  const [photos, setPhotos] = React.useState<File[]>([]);
  const [error, setError] = React.useState<string>();
  const [reports, setReports] = React.useState<File[]>([]);
  const progress = useFakeUpload(reports);
  return (
    <>
      <DemoRow label="In a Field, with accept, maxSize, maxFiles and onReject: try a PDF, or a fifth photo" className="block">
        <div className="max-w-md">
          <Field label="Photos" hint="They show on your listing in this order." error={error}>
            <FileUpload
              name="photos"
              accept="image/png, image/jpeg, image/webp"
              maxSize={5_000_000}
              maxFiles={4}
              value={photos}
              onValueChange={(next) => { setPhotos(next); setError(undefined); }}
              onReject={(file, reason) => setError(photoRejectMessage[reason](file.name))}
              description="PNG, JPG or WebP, up to 5 MB each. 4 at most."
            />
          </Field>
        </div>
      </DemoRow>
      <DemoRow label="progress: a bar under each file while you upload it (here, a pretend upload)" className="block">
        <div className="max-w-md">
          <Field label="Reports">
            <FileUpload value={reports} onValueChange={setReports} progress={progress} description="Any file. They upload as soon as you add them." />
          </Field>
        </div>
      </DemoRow>
      <DemoRow label="multiple={false}: one file, a new one replaces it; a custom icon; and disabled" className="block">
        <div className="flex max-w-md flex-col gap-4">
          <Field label="Résumé">
            <FileUpload multiple={false} accept=".pdf,.doc,.docx" icon={<FileText />} description="PDF or Word." />
          </Field>
          <FileUpload disabled aria-label="Attachments, disabled" description="Uploads are paused." />
        </div>
      </DemoRow>
    </>
  );
}

export function FileUploadSection() {
  return (
    <Section
      id="file-upload"
      eyebrow="Components"
      title="FileUpload"
      description="A drop zone and the files picked: photos for a listing, a résumé, attachments. Click it (or press Enter) to open the file dialog, or drop files on it. Files of other types, over maxSize, repeats and those past maxFiles are turned down, and onReject says why. Each file shows as a row with a preview for images, its size, an optional upload bar and an ✕. It picks; uploading is up to you. On React Native it opens the picker you pass, such as expo-document-picker."
      importLine="import { FileUpload } from '@bilursag/solidui-react'"
    >
      <Showcase stacked>
        <FileUploadDemos />
      </Showcase>
      <PropsTable
        rows={[
          { name: 'value / defaultValue', type: 'File[]', default: '[]', description: 'The files, controlled or starting. onValueChange gets the new list after each add or removal. On React Native, PickedFile[]: { uri, name, size, mimeType }.' },
          { name: 'accept', type: 'string', default: '—', description: 'As in <input accept>: "image/*", ".pdf", "application/pdf", comma-separated. It filters the dialog, and dropped files are checked against it too.' },
          { name: 'maxSize', type: 'number', default: '—', description: 'The largest file it takes, in bytes (5 MB is 5_000_000).' },
          { name: 'maxFiles', type: 'number', default: '—', description: 'The most files it holds.' },
          { name: 'multiple', type: 'boolean', default: 'true', description: 'Off: it holds one file, and a new one takes its place.' },
          { name: 'onReject', type: "(file, 'type' | 'size' | 'duplicate' | 'max') => void", default: '—', description: 'Called for each file turned down, with why. Show a Field error with it. A repeat is the same name and size.' },
          { name: 'progress', type: '(file) => number | null | undefined', default: '—', description: 'How far each file has uploaded, 0–100, as a bar under its name. null while unknown, undefined for no bar.' },
          { name: 'description / icon', type: 'ReactNode', default: '—', description: 'A line under the call to action, and an icon to replace the upload arrow.' },
          { name: 'name', type: 'string', default: '—', description: 'Sends the files with a <form>, under that name. Web only.' },
          { name: 'pick', type: '(options) => Promise<PickedFile[] | null>', default: 'web: file dialog', description: 'React Native only: opens a picker and returns what was picked. Required on iOS and Android.' },
          { name: 'locale', type: 'string', default: 'the browser’s', description: 'For the sizes: “4.2 MB” or “4,2 MB”. formatBytes is exported for your own text.' },
          { name: 'invalid / disabled', type: 'boolean', default: 'false', description: 'As on Input. Inside a <Field>, the label names the zone.' },
          { name: 'labels', type: 'Partial<FileUploadLabels>', default: 'English', description: 'choose and drop (the zone’s text), remove and progress (functions of the file name), and the added and removed announcements.' },
        ]}
      />
      <CodeBlock
        code={`
<Field label="Photos" error={error}>
  <FileUpload
    accept="image/png, image/jpeg"
    maxSize={5_000_000}
    maxFiles={4}
    value={photos}
    onValueChange={setPhotos}
    onReject={(file, reason) => setError(messages[reason](file.name))}
    progress={(file) => uploads.get(file)}
    description="PNG or JPG, up to 5 MB each"
  />
</Field>

// React Native: pass a picker (on the web it opens the browser's dialog)
import * as DocumentPicker from 'expo-document-picker';

<FileUpload
  value={files}
  onValueChange={setFiles}
  pick={async ({ multiple }) => {
    const result = await DocumentPicker.getDocumentAsync({ multiple });
    return result.canceled ? null : result.assets;
  }}
/>
`}
      />
    </Section>
  );
}

// ── Toast ────────────────────────────────────────────────────────────────────
export function ToastSection() {
  return (
    <Section
      id="toast"
      eyebrow="Components"
      title="Toast"
      description="A short message that comes and goes on its own: saved, sent, undone. Built on Radix Toast: toasts are announced to screen readers, pause while hovered or focused, can be swiped away, and F8 jumps to them. Place one <Toaster /> near the root and call toast() from anywhere."
      importLine="import { Toaster, toast } from '@bilursag/solidui-react'"
    >
      <Showcase>
        <DemoRow label="Variants (they show at the bottom of the page)">
          <Button variant="secondary" onClick={() => toast({ title: 'Link copied' })}>
            <Share2 /> Default
          </Button>
          <Button
            variant="secondary"
            onClick={() => toast.success('Order placed', { description: 'Arriving Thursday. We sent the receipt by email.' })}
          >
            Success
          </Button>
          <Button
            variant="secondary"
            onClick={() => toast.error('Could not send', { description: 'Check your connection and try again.' })}
          >
            Error
          </Button>
        </DemoRow>
        <DemoRow label="With an action">
          <Button
            variant="secondary"
            onClick={() =>
              toast({
                title: 'Moved to trash',
                description: '3 photos',
                icon: <Trash2 />,
                action: {
                  label: <><Undo2 /> Undo</>,
                  altText: 'Restore them from Trash',
                  onClick: () => toast.success('Restored'),
                },
              })
            }
          >
            <Trash2 /> Delete photos
          </Button>
        </DemoRow>
      </Showcase>
      <PropsTable
        rows={[
          { name: 'title / description', type: 'ReactNode', default: '—', description: 'On toast(): the message and an optional second line.' },
          { name: 'variant', type: "'default' | 'success' | 'danger'", default: "'default'", description: 'On toast(): a green tick or a red mark (announced at once). toast.success() and toast.error() set it.' },
          { name: 'action', type: '{ label, altText, onClick }', default: '—', description: 'On toast(): one button. altText tells screen reader users another way to do it.' },
          { name: 'icon / duration / id', type: 'ReactNode / number / string', default: '— / 5000 / generated', description: 'On toast(): your own icon, time on screen (Infinity keeps it), and an id to replace a toast on screen.' },
          { name: 'position', type: "'bottom' | 'top' | 'bottom-right' | 'top-right'", default: "'bottom'", description: 'On <Toaster>: where toasts appear (at most three at once).' },
          { name: 'duration / label / closeLabel', type: 'number / string / string', default: "5000 / 'Notifications ({hotkey})' / 'Close'", description: 'On <Toaster>: default time on screen and the texts to translate.' },
        ]}
      />
      <CodeBlock
        code={`
// Once, near the root
<Toaster />

// Anywhere
toast({ title: 'Link copied' })
toast.success('Order placed', { description: 'Arriving Thursday.' })
const id = toast.error('Could not send', {
  action: { label: 'Retry', altText: 'Send it again from Outbox', onClick: retry },
})
toast.dismiss(id)

// React Native: <Toaster /> as the last child of your ThemeProvider. Success and
// error haptics; swipe sideways to dismiss. Actions take onPress.
`}
      />
    </Section>
  );
}

// ── Command ──────────────────────────────────────────────────────────────────
function CommandDemoItems({ onPick }: { onPick: (what: string) => void }) {
  return (
    <>
      <CommandEmpty>Nothing found.</CommandEmpty>
      <CommandGroup heading="Go to">
        <CommandItem leading={<Receipt />} onSelect={onPick}>Orders</CommandItem>
        <CommandItem leading={<Users />} keywords={['clients', 'people']} onSelect={onPick}>Customers</CommandItem>
        <CommandItem leading={<Package />} keywords={['catalog', 'stock']} onSelect={onPick}>Products</CommandItem>
      </CommandGroup>
      <CommandSeparator />
      <CommandGroup heading="Actions">
        <CommandItem leading={<Plus />} shortcut="mod+n" onSelect={onPick}>New order</CommandItem>
        <CommandItem leading={<UserPlus />} keywords={['add', 'team']} onSelect={onPick}>Invite a teammate</CommandItem>
        <CommandItem leading={<FileDown />} keywords={['download', 'csv']} shortcut="mod+shift+e" onSelect={onPick}>Export orders</CommandItem>
        <CommandItem leading={<Archive />} disabled>Archive the month</CommandItem>
      </CommandGroup>
    </>
  );
}

export function CommandSection() {
  const [open, setOpen] = React.useState(false);
  const pick = (what: string) => toast({ title: what });
  return (
    <Section
      id="command"
      eyebrow="Components"
      title="Command"
      description="A search field over a list of places and actions. Typing filters the list (case and accents don't matter), ↑ ↓ move through it and Enter runs the highlighted item, while focus stays in the field for screen readers and keyboards alike. Put it in a CommandDialog for a palette that opens with ⌘K, like the search at the top of this site."
      importLine="import { Command, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem, CommandSeparator, CommandDialog } from '@bilursag/solidui-react'"
    >
      <Showcase>
        <DemoRow label="Inline · try “csv” or “clients”" className="block">
          <Command label="Orders app" className="max-w-md">
            <CommandInput placeholder="Search or jump to…" />
            <CommandList className="max-h-72">
              <CommandDemoItems onPick={pick} />
            </CommandList>
          </Command>
        </DemoRow>
        <DemoRow label="CommandDialog · opens with ⌘J here (⌘K is the site search)">
          <Button variant="secondary" onClick={() => setOpen(true)}>
            <Search /> Open the palette <Kbd keys="mod+j" className="ml-1" />
          </Button>
        </DemoRow>
      </Showcase>
      <CommandDialog open={open} onOpenChange={setOpen} shortcut="mod+j" title="Orders app">
        <CommandInput placeholder="Search or jump to…" trailing={<Kbd keys="esc" />} />
        <CommandList>
          <CommandDemoItems
            onPick={(what) => {
              setOpen(false);
              pick(what);
            }}
          />
        </CommandList>
      </CommandDialog>
      <PropsTable
        rows={[
          { name: 'search / onSearchChange', type: 'string / (search: string) => void', default: '—', description: 'On <Command> and <CommandDialog>: the text in the field, controlled. Leave them out and Command keeps it.' },
          { name: 'shouldFilter', type: 'boolean', default: 'true', description: 'On <Command>: turn it off to filter yourself, for results that come from a server.' },
          { name: 'filter', type: '(value, search, keywords) => boolean', default: 'every word', description: 'On <Command>: whether an item matches. By default every word of the search appears in its text or keywords.' },
          { name: 'loop', type: 'boolean', default: 'false', description: 'On <Command>: ↓ on the last item goes back to the first.' },
          { name: 'label', type: 'string', default: '—', description: 'On <Command>: the accessible name of the field and the list. CommandDialog uses its title.' },
          { name: 'value / keywords', type: 'string / string[]', default: 'its text / —', description: 'On <CommandItem>: what the search is matched against. Add synonyms and old names as keywords.' },
          { name: 'onSelect', type: '(value: string) => void', default: '—', description: 'On <CommandItem>: runs on click, tap or Enter. Close the dialog here.' },
          { name: 'leading / shortcut / disabled', type: 'ReactNode / string / boolean', default: '—', description: 'On <CommandItem>: an icon, a shortcut hint drawn with Kbd ("mod+n", not bound), and an item that can’t run.' },
          { name: 'heading', type: 'ReactNode', default: '—', description: 'On <CommandGroup>: the title above its items. A group with no matches hides.' },
          { name: 'leading / trailing', type: 'ReactNode', default: 'magnifier / —', description: 'On <CommandInput>: replace the magnifier (null removes it) and add something at the end, such as <Kbd keys="esc" />.' },
          { name: 'shortcut', type: 'string | string[]', default: '—', description: 'On <CommandDialog>: keys that open and close it from anywhere, such as "mod+k". Ignored on React Native.' },
          { name: 'open / onOpenChange / title', type: "boolean / (open) => void / string", default: "— / — / 'Search'", description: 'On <CommandDialog>: its state, and its name for screen readers (not shown). The search starts empty each time it opens.' },
        ]}
      />
      <CodeBlock
        code={`
const [open, setOpen] = React.useState(false);
const go = (href: string) => { setOpen(false); router.push(href); };

<CommandDialog open={open} onOpenChange={setOpen} shortcut="mod+k" title="Search">
  <CommandInput placeholder="Search or jump to…" />
  <CommandList>
    <CommandEmpty>Nothing found.</CommandEmpty>
    <CommandGroup heading="Go to">
      <CommandItem leading={<Receipt />} onSelect={() => go('/orders')}>Orders</CommandItem>
      <CommandItem keywords={['clients']} onSelect={() => go('/customers')}>Customers</CommandItem>
    </CommandGroup>
    <CommandSeparator />
    <CommandGroup heading="Actions">
      <CommandItem leading={<Plus />} shortcut="mod+n" onSelect={newOrder}>New order</CommandItem>
    </CommandGroup>
  </CommandList>
</CommandDialog>

// Results from a server: filter yourself and keep the field controlled.
<Command shouldFilter={false} search={query} onSearchChange={setQuery}>…</Command>

// React Native: the same parts. CommandDialog is a bottom sheet and the
// keyboard comes up with it; items run on tap.
`}
      />
    </Section>
  );
}

// ── Kbd ──────────────────────────────────────────────────────────────────────
function SendWithShortcut() {
  const [text, setText] = React.useState('');
  const send = () => {
    if (!text.trim()) return;
    toast.success('Sent', { description: text.trim() });
    setText('');
  };
  useShortcut('mod+enter', send);
  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <Textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Write a note…" aria-label="Note" />
      <div className="flex items-center justify-between gap-3 px-1">
        <span className="flex items-center gap-1.5 text-caption font-medium text-ink-2">
          <Kbd keys="mod+enter" /> to send
        </span>
        <Button size="sm" onClick={send}><Send /> Send</Button>
      </div>
    </div>
  );
}

export function KbdSection() {
  return (
    <Section
      id="kbd"
      eyebrow="Components"
      title="Kbd"
      description="A keyboard key or a shortcut, as a hint next to an action. Write the keys joined by + and Kbd draws them: mod is ⌘ on Apple devices and Ctrl elsewhere, and screen readers hear the names (“Command K”). To act on the keys, use the useShortcut hook."
      importLine="import { Kbd, useShortcut } from '@bilursag/solidui-react'"
    >
      <Showcase>
        <DemoRow label="Shortcuts">
          <Kbd keys="mod+k" />
          <Kbd keys="mod+shift+p" />
          <Kbd keys="alt+enter" />
          <Kbd keys="shift+tab" />
          <Kbd keys="esc" />
          <Kbd keys="up" />
          <Kbd keys="down" />
          <Kbd keys="/" />
        </DemoRow>
        <DemoRow label="Your own text, as children">
          <Kbd>Fn</Kbd>
          <Kbd>F8</Kbd>
          <span className="flex items-center gap-1.5 text-body-sm font-medium text-ink-2">
            Press <Kbd>?</Kbd> for help
          </span>
        </DemoRow>
        <DemoRow label="useShortcut · ⌘↵ sends, even while typing" className="block">
          <SendWithShortcut />
        </DemoRow>
      </Showcase>
      <PropsTable
        rows={[
          { name: 'keys', type: 'string', default: '—', description: 'On <Kbd>: keys joined by +, such as "mod+k" or "shift+enter". Write a literal plus as "plus". Without it, the children are shown.' },
          { name: 'useShortcut(keys, handler, options)', type: 'string | string[]', default: '—', description: 'Calls handler when the keys are pressed anywhere on the page and stops the browser’s own action. Same syntax as Kbd.' },
          { name: 'enabled / whileTyping', type: 'boolean / boolean', default: 'true / with ⌘ Ctrl Alt', description: 'Options of useShortcut. By default a shortcut without a modifier (“/”) doesn’t fire while typing in a field.' },
        ]}
      />
      <CodeBlock
        code={`
<Kbd keys="mod+k" />          // ⌘ K on a Mac, Ctrl K elsewhere
<Kbd keys="shift+enter" />    // ⇧ ↵
<Kbd>F8</Kbd>

useShortcut('mod+enter', send);
useShortcut(['mod+k', '/'], () => setOpen((o) => !o));

// React Native: Kbd draws the same keys (⌘ on iOS, Ctrl on Android), for
// iPad keyboards; useShortcut is there for shared code and does nothing.
`}
      />
    </Section>
  );
}
