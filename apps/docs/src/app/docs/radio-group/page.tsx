import type { Metadata } from 'next';
import Link from 'next/link';
import { Field, RadioGroup, RadioGroupItem } from '@bilursag/solidui-react';
import { pageMetadata } from '@/lib/seo';
import { findDocsPage } from '@/lib/docs-nav';
import { site } from '@/lib/site';
import { ArticleSection, ArticleSubsection, DocsArticle, InlineCode, Prose } from '@/components/docs/article';
import { CodeFrame } from '@/components/docs/code-frame';
import { ComponentMeta, Example, InstallBody, PlatformTable, RelatedComponents } from '@/components/docs/component-page';
import { PlanDemo } from '@/components/docs/examples/radio-group';
import { PlatformOnly } from '@/components/docs/platform-boot';
import { RadioGroupPlayground } from '@/components/docs/playgrounds/radio-group';
import { PropsTable, type ApiProp } from '@/components/docs/props-table';

/*
 * /docs/radio-group (M1.7.2): RadioGroup and RadioGroupItem. Props and samples
 * come from packages/react/src/radio-group.tsx and packages/native/src/radio-group.tsx.
 */

const SLUG = 'radio-group';

export function generateMetadata(): Metadata {
  const { page } = findDocsPage(SLUG)!;
  return pageMetadata({ title: page.title ?? page.label, description: page.description, path: `/docs/${SLUG}` });
}

const source = {
  react: `${site.github}/blob/main/packages/react/src/radio-group.tsx`,
  native: `${site.github}/blob/main/packages/native/src/radio-group.tsx`,
};

// The search index reads these rows from this file: keep each on one line, `description` last.
const groupProps: ApiProp[] = [
  { name: 'value', type: 'string', aliases: ['radio-group-prop-value-defaultvalue'], description: "Controlled choice: the chosen item's value. Pair it with onValueChange." },
  { name: 'defaultValue', type: 'string', description: 'Starting choice when uncontrolled. Leave both out to start with nothing chosen.' },
  { name: 'onValueChange', type: '(value: string) => void', description: "Called with the chosen item's value on each change." },
  { name: 'name', type: 'string', default: 'generated', platforms: ['react'], description: 'The form field name every item shares. Generated when left out: radios need one to work as a group.' },
  { name: 'orientation', type: "'vertical' | 'horizontal'", default: "'vertical'", description: 'Stacked, or in a row that wraps.' },
  { name: 'size', type: "'sm' | 'md'", default: "'md'", description: 'Circles of 20 or 24 px, for every item.' },
  { name: 'disabled', type: 'boolean', default: 'false', description: 'Disables every item.' },
  { name: 'required', type: 'boolean', default: 'false', platforms: ['react'], aliases: ['radio-group-prop-required-disabled-invalid'], description: 'The form won’t submit until an item is chosen; the group is announced as required.' },
  { name: 'invalid', type: 'boolean', description: 'Red borders on every item. Inside a Field or a Fieldset with an error it turns on by itself.' },
  { name: 'haptics', type: 'boolean', default: 'true', platforms: ['native'], description: 'A selection tick on each change, for every item.' },
  { name: 'className', type: 'string', description: 'Classes for the group.' },
];

const itemProps: ApiProp[] = [
  { name: 'value', of: 'RadioGroupItem', type: 'string', required: true, description: 'What the group reports when this item is chosen.' },
  { name: 'disabled', of: 'RadioGroupItem', type: 'boolean', default: 'false', description: 'Turns this item off; on React the arrow keys skip it.' },
  { name: 'label', of: 'RadioGroupItem', type: 'string', platforms: ['native'], description: 'Text beside the circle: it names the item and makes the whole row pressable.' },
  { name: 'description', of: 'RadioGroupItem', type: 'string', platforms: ['native'], description: 'A smaller second line under the label, read as the accessibility hint.' },
  { name: 'invalid', of: 'RadioGroupItem', type: 'boolean', platforms: ['native'], description: "This item's red border; the group's by default." },
  { name: 'haptics', of: 'RadioGroupItem', type: 'boolean', platforms: ['native'], description: "This item's haptics; the group's by default." },
  { name: 'className', of: 'RadioGroupItem', type: 'string', description: "Classes for the circle's wrapper on React (every other prop goes to the <input>); for the pressable row on React Native." },
];

const examples = {
  horizontal: {
    react: `
import { RadioGroup, RadioGroupItem } from '@bilursag/solidui-react';

<RadioGroup orientation="horizontal" size="sm" defaultValue="m" aria-label="T-shirt size">
  {['S', 'M', 'L', 'XL'].map((size) => (
    <label key={size} className="flex items-center gap-3">
      <RadioGroupItem value={size.toLowerCase()} />
      {size}
    </label>
  ))}
</RadioGroup>`,
    native: `
import { RadioGroup, RadioGroupItem } from '@bilursag/solidui-native';

<RadioGroup orientation="horizontal" size="sm" defaultValue="m" accessibilityLabel="T-shirt size">
  {['S', 'M', 'L', 'XL'].map((size) => (
    <RadioGroupItem key={size} value={size.toLowerCase()} label={size} />
  ))}
</RadioGroup>`,
  },
  descriptions: {
    react: `
import { RadioGroup, RadioGroupItem } from '@bilursag/solidui-react';

<RadioGroup defaultValue="standard" aria-label="Delivery">
  <div className="flex items-start gap-3">
    <RadioGroupItem id="standard" value="standard" aria-describedby="standard-hint" />
    <div className="flex flex-col gap-0.5">
      <label htmlFor="standard" className="font-medium">Standard</label>
      <p id="standard-hint" className="text-caption text-ink-2">3 to 5 business days, free.</p>
    </div>
  </div>
  <div className="flex items-start gap-3">
    <RadioGroupItem id="express" value="express" aria-describedby="express-hint" />
    <div className="flex flex-col gap-0.5">
      <label htmlFor="express" className="font-medium">Express</label>
      <p id="express-hint" className="text-caption text-ink-2">Next business day, $9.</p>
    </div>
  </div>
</RadioGroup>`,
    native: `
import { RadioGroup, RadioGroupItem } from '@bilursag/solidui-native';

<RadioGroup defaultValue="standard" accessibilityLabel="Delivery">
  <RadioGroupItem value="standard" label="Standard" description="3 to 5 business days, free." />
  <RadioGroupItem value="express" label="Express" description="Next business day, $9." />
</RadioGroup>`,
  },
  plan: {
    react: `
'use client';

import { useState } from 'react';
import { Field, RadioGroup, RadioGroupItem } from '@bilursag/solidui-react';

const plans = [
  { value: 'monthly', label: 'Monthly', price: '$12 a month', total: '$12' },
  { value: 'yearly', label: 'Yearly', price: '$120 a year: two months free', total: '$120' },
];

export function PlanPicker() {
  const [plan, setPlan] = useState('yearly');
  const chosen = plans.find((p) => p.value === plan)!;
  return (
    <div className="flex flex-col gap-3">
      <Field label="Billing">
        <RadioGroup name="plan" value={plan} onValueChange={setPlan}>
          {plans.map((p) => (
            <div key={p.value} className="flex items-start gap-3">
              <RadioGroupItem id={\`plan-\${p.value}\`} value={p.value} aria-describedby={\`plan-\${p.value}-hint\`} />
              <div className="flex flex-col gap-0.5">
                <label htmlFor={\`plan-\${p.value}\`} className="font-medium">{p.label}</label>
                <p id={\`plan-\${p.value}-hint\`} className="text-caption text-ink-2">{p.price}</p>
              </div>
            </div>
          ))}
        </RadioGroup>
      </Field>
      <p className="text-caption text-ink-2">Due today: {chosen.total}</p>
    </div>
  );
}`,
    native: `
import { useState } from 'react';
import { View } from 'react-native';
import { Field, RadioGroup, RadioGroupItem, Text } from '@bilursag/solidui-native';

const plans = [
  { value: 'monthly', label: 'Monthly', price: '$12 a month', total: '$12' },
  { value: 'yearly', label: 'Yearly', price: '$120 a year: two months free', total: '$120' },
];

export function PlanPicker() {
  const [plan, setPlan] = useState('yearly');
  const chosen = plans.find((p) => p.value === plan)!;
  return (
    <View className="gap-3">
      <Field label="Billing">
        <RadioGroup value={plan} onValueChange={setPlan}>
          {plans.map((p) => (
            <RadioGroupItem key={p.value} value={p.value} label={p.label} description={p.price} />
          ))}
        </RadioGroup>
      </Field>
      <Text variant="caption" tone="ink-2">Due today: {chosen.total}</Text>
    </View>
  );
}`,
  },
  disabled: {
    react: `
import { RadioGroup, RadioGroupItem } from '@bilursag/solidui-react';

<RadioGroup defaultValue="standard" aria-label="Delivery">
  <label className="flex items-center gap-3">
    <RadioGroupItem value="standard" />
    Standard
  </label>
  <label className="flex items-center gap-3">
    <RadioGroupItem value="pickup" disabled />
    Pickup (not available for this address)
  </label>
</RadioGroup>`,
    native: `
import { RadioGroup, RadioGroupItem } from '@bilursag/solidui-native';

<RadioGroup defaultValue="standard" accessibilityLabel="Delivery">
  <RadioGroupItem value="standard" label="Standard" />
  <RadioGroupItem value="pickup" label="Pickup" description="Not available for this address." disabled />
</RadioGroup>`,
  },
  field: {
    react: `
import { Field, RadioGroup, RadioGroupItem } from '@bilursag/solidui-react';

<Field label="Contact me by" error="Choose how we should reach you.">
  <RadioGroup name="contact" required>
    <label className="flex items-center gap-3">
      <RadioGroupItem value="email" />
      Email
    </label>
    <label className="flex items-center gap-3">
      <RadioGroupItem value="phone" />
      Phone
    </label>
  </RadioGroup>
</Field>`,
    native: `
import { Field, RadioGroup, RadioGroupItem } from '@bilursag/solidui-native';

<Field label="Contact me by" error="Choose how we should reach you.">
  <RadioGroup>
    <RadioGroupItem value="email" label="Email" />
    <RadioGroupItem value="phone" label="Phone" />
  </RadioGroup>
</Field>`,
  },
};

const usage = {
  react: `
import { Field, RadioGroup, RadioGroupItem } from '@bilursag/solidui-react';

export function DeliveryChoice() {
  return (
    <Field label="Delivery">
      <RadioGroup name="delivery" defaultValue="standard">
        <label className="flex items-center gap-3">
          <RadioGroupItem value="standard" />
          Standard
        </label>
        <label className="flex items-center gap-3">
          <RadioGroupItem value="express" />
          Express
        </label>
      </RadioGroup>
    </Field>
  );
}`,
  native: `
import { Field, RadioGroup, RadioGroupItem } from '@bilursag/solidui-native';

export function DeliveryChoice() {
  return (
    <Field label="Delivery">
      <RadioGroup defaultValue="standard">
        <RadioGroupItem value="standard" label="Standard" />
        <RadioGroupItem value="express" label="Express" />
      </RadioGroup>
    </Field>
  );
}`,
};

const wide = '[&>*]:w-full [&>*]:max-w-sm';
const option = 'flex items-center gap-3 text-body font-medium text-ink';

export default function RadioGroupPage() {
  return (
    <DocsArticle
      slug={SLUG}
      platforms
      description="One choice out of a few, with every option in view: a delivery method, a plan, a size. Use it for two to about six options; for more, a Select takes less room, and for a setting that applies at once, a SegmentedControl."
      meta={<ComponentMeta source={source} />}
    >
      <div className="pt-8">
        <RadioGroupPlayground />
      </div>

      <ArticleSection title="Installation" className="mt-2">
        <InstallBody />
      </ArticleSection>

      <ArticleSection title="Usage">
        <PlatformOnly platform="react" className="flex flex-col gap-3">
          <Prose>
            <p>
              <InlineCode>RadioGroup</InlineCode> holds the choice; each <InlineCode>RadioGroupItem</InlineCode> is a real{' '}
              <InlineCode>&lt;input type=&quot;radio&quot;&gt;</InlineCode> that you label, here by wrapping it in a <InlineCode>&lt;label&gt;</InlineCode>. The
              items share the group&apos;s <InlineCode>name</InlineCode>, so the form gets the chosen value. A Field names the group.
            </p>
          </Prose>
          <CodeFrame code={usage.react} title="delivery-choice.tsx" />
        </PlatformOnly>
        <PlatformOnly platform="native" className="flex flex-col gap-3">
          <Prose>
            <p>
              <InlineCode>RadioGroup</InlineCode> holds the choice; each <InlineCode>RadioGroupItem</InlineCode> takes its text in <InlineCode>label</InlineCode>{' '}
              and makes its whole row pressable. A Field, or <InlineCode>accessibilityLabel</InlineCode>, names the group.
            </p>
          </Prose>
          <CodeFrame code={usage.native} title="delivery-choice.tsx" />
        </PlatformOnly>
      </ArticleSection>

      <ArticleSection title="Examples">
        <Example
          title="Horizontal"
          description={<>Short options fit in a row with <InlineCode>orientation=&quot;horizontal&quot;</InlineCode>; the row wraps when it runs out of room.</>}
          react={examples.horizontal.react}
          native={examples.horizontal.native}
          preview={
            <RadioGroup orientation="horizontal" size="sm" defaultValue="m" aria-label="T-shirt size">
              {['S', 'M', 'L', 'XL'].map((size) => (
                <label key={size} className={option}>
                  <RadioGroupItem value={size.toLowerCase()} />
                  {size}
                </label>
              ))}
            </RadioGroup>
          }
        />
        <Example
          title="With descriptions"
          description={
            <>
              <PlatformOnly platform="react" as="span">Label each item with its title only and link the detail with <InlineCode>aria-describedby</InlineCode>, so the name stays short.</PlatformOnly>
              <PlatformOnly platform="native" as="span">Each item&apos;s <InlineCode>description</InlineCode> adds a smaller line, read after the label as the hint.</PlatformOnly>
            </>
          }
          react={examples.descriptions.react}
          native={examples.descriptions.native}
          className={wide}
          preview={
            <RadioGroup defaultValue="standard" aria-label="Delivery">
              {[
                { value: 'standard', label: 'Standard', hint: '3 to 5 business days, free.' },
                { value: 'express', label: 'Express', hint: 'Next business day, $9.' },
              ].map((o) => (
                <div key={o.value} className="flex items-start gap-3">
                  <RadioGroupItem id={`radio-example-${o.value}`} value={o.value} aria-describedby={`radio-example-${o.value}-hint`} />
                  <div className="flex flex-col gap-0.5">
                    <label htmlFor={`radio-example-${o.value}`} className="text-body font-medium text-ink">{o.label}</label>
                    <p id={`radio-example-${o.value}-hint`} className="text-caption font-medium text-ink-2">{o.hint}</p>
                  </div>
                </div>
              ))}
            </RadioGroup>
          }
        />
        <Example
          title="Subscription plan"
          description={
            <>
              A controlled group: <InlineCode>value</InlineCode> and <InlineCode>onValueChange</InlineCode> keep the plan in state, and the total under it
              follows the choice.
            </>
          }
          react={examples.plan.react}
          native={examples.plan.native}
          className={wide}
          preview={<PlanDemo />}
        />
        <Example
          title="Disabled option"
          description="Turn off one item when it can't be chosen, and say why next to it. The other items keep working."
          react={examples.disabled.react}
          native={examples.disabled.native}
          className={wide}
          preview={
            <RadioGroup defaultValue="standard" aria-label="Delivery">
              <label className={option}><RadioGroupItem value="standard" />Standard</label>
              <label className={option}><RadioGroupItem value="pickup" disabled />Pickup (not available for this address)</label>
            </RadioGroup>
          }
        />
        <Example
          title="In a Field"
          description={<>A <Link href="/docs/field" className="font-medium text-ink underline underline-offset-4">Field</Link>&apos;s label names the group and its error marks every item.</>}
          react={examples.field.react}
          native={examples.field.native}
          className={wide}
          preview={
            <Field label="Contact me by" error="Choose how we should reach you.">
              <RadioGroup name="contact" required>
                <label className={option}><RadioGroupItem value="email" />Email</label>
                <label className={option}><RadioGroupItem value="phone" />Phone</label>
              </RadioGroup>
            </Field>
          }
        />
      </ArticleSection>

      <ArticleSection title="API reference">
        <ArticleSubsection title="RadioGroup props">
          <PropsTable page={SLUG} rows={groupProps} caption="RadioGroup props" />
        </ArticleSubsection>
        <ArticleSubsection title="RadioGroupItem props">
          <PropsTable page={SLUG} rows={itemProps} caption="RadioGroupItem props" />
          <Prose>
            <PlatformOnly platform="react">
              <p>
                Every other attribute goes to the group&apos;s <InlineCode>&lt;div role=&quot;radiogroup&quot;&gt;</InlineCode> or the item&apos;s{' '}
                <InlineCode>&lt;input&gt;</InlineCode> (<InlineCode>id</InlineCode>, <InlineCode>aria-*</InlineCode>…), and so do the refs.
              </p>
            </PlatformOnly>
            <PlatformOnly platform="native">
              <p>Every other prop goes to the group&apos;s View or the item&apos;s Pressable. Neither takes a ref.</p>
            </PlatformOnly>
          </Prose>
        </ArticleSubsection>
        <ArticleSubsection
          title="Platform differences"
          description={<>Both share the names and the <InlineCode>value</InlineCode>, <InlineCode>defaultValue</InlineCode>, <InlineCode>onValueChange</InlineCode>, <InlineCode>orientation</InlineCode>, <InlineCode>size</InlineCode>, <InlineCode>disabled</InlineCode> and <InlineCode>invalid</InlineCode> props. These differ:</>}
        >
          <PlatformTable label="RadioGroup on React and on React Native" rows={platformRows} />
        </ArticleSubsection>
      </ArticleSection>

      <ArticleSection title="Accessibility">
        <Prose>
          <PlatformOnly platform="react" className="flex flex-col gap-3">
            <p>
              The items are native radio buttons sharing a name, inside a <InlineCode>role=&quot;radiogroup&quot;</InlineCode>. Tab enters the group once, on
              the chosen item or the first one; the arrow keys move the choice and skip disabled items; Space chooses the focused item when none is chosen;
              Tab leaves. Clicking an item&apos;s label chooses it.
            </p>
            <p>
              Name the group with a Field&apos;s label (<InlineCode>aria-labelledby</InlineCode>) or an <InlineCode>aria-label</InlineCode>, and each item with
              its label. In a Field the hint or error describes the group; <InlineCode>required</InlineCode> sets <InlineCode>aria-required</InlineCode> and{' '}
              <InlineCode>invalid</InlineCode> sets <InlineCode>aria-invalid</InlineCode> on the group and its items. <InlineCode>orientation</InlineCode> is
              exposed as <InlineCode>aria-orientation</InlineCode>.
            </p>
            <p>Keyboard focus shows a 2 px ring in the focus color. With reduced motion on, the dot appears without its spring.</p>
          </PlatformOnly>
          <PlatformOnly platform="native" className="flex flex-col gap-3">
            <p>
              The group is a View with the radiogroup role, named by its Field&apos;s label or <InlineCode>accessibilityLabel</InlineCode>. Each item is a
              Pressable with the radio role and <InlineCode>aria-checked</InlineCode>; its <InlineCode>label</InlineCode> is its name and its{' '}
              <InlineCode>description</InlineCode> its hint.
            </p>
            <p>
              Choosing the chosen item again does nothing. Without a label an item grows its touch target to 44 px; with one, the whole row is the target.
              Disabled sets <InlineCode>aria-disabled</InlineCode>.
            </p>
          </PlatformOnly>
        </Prose>
      </ArticleSection>

      <ArticleSection title="Related components">
        <RelatedComponents
          items={[
            { slug: 'checkbox', label: 'Checkbox', text: 'Any number of options on.' },
            { slug: 'segmented-control', label: 'SegmentedControl', text: 'A few options side by side, applied at once.' },
            { slug: 'select', label: 'Select', text: 'One choice out of many, in a list.' },
            { slug: 'field', label: 'Field', text: 'Names the group and shows its error.' },
          ]}
        />
      </ArticleSection>
    </DocsArticle>
  );
}

/** What changes between the two RadioGroups, side by side. */
const platformRows: [string, React.ReactNode, React.ReactNode][] = [
  ['Elements', <span key="r"><InlineCode>role=&quot;radiogroup&quot;</InlineCode> and <InlineCode>&lt;input type=&quot;radio&quot;&gt;</InlineCode></span>, <span key="n">A radiogroup View and radio Pressables</span>],
  ['Item text', <span key="r">Your own <InlineCode>&lt;label&gt;</InlineCode></span>, <span key="n"><InlineCode>label</InlineCode> and <InlineCode>description</InlineCode></span>],
  ['Keyboard', 'Tab into the group, arrow keys to move', '—'],
  ['Forms', <span key="r"><InlineCode>name</InlineCode> and <InlineCode>required</InlineCode></span>, '—'],
  ['Group name without a Field', <InlineCode key="r">aria-label</InlineCode>, <InlineCode key="n">accessibilityLabel</InlineCode>],
  ['Haptics', '—', <span key="n"><InlineCode>haptics</InlineCode> (on by default)</span>],
  ['Refs', <span key="r">The group&apos;s <InlineCode>&lt;div&gt;</InlineCode>, the item&apos;s <InlineCode>&lt;input&gt;</InlineCode></span>, '—'],
];
