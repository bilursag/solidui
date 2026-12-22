import type { Metadata } from 'next';
import Link from 'next/link';
import { Field, Switch } from '@bilursag/solidui-react';
import { pageMetadata } from '@/lib/seo';
import { findDocsPage } from '@/lib/docs-nav';
import { site } from '@/lib/site';
import { ArticleSection, ArticleSubsection, DocsArticle, InlineCode, Prose } from '@/components/docs/article';
import { CodeFrame } from '@/components/docs/code-frame';
import { ComponentMeta, Example, InstallBody, PlatformTable, RelatedComponents } from '@/components/docs/component-page';
import { PreferencesDemo, TaxDemo } from '@/components/docs/examples/switch';
import { PlatformOnly } from '@/components/docs/platform-boot';
import { SwitchPlayground } from '@/components/docs/playgrounds/switch';
import { PropsTable, type ApiProp } from '@/components/docs/props-table';

/*
 * /docs/switch (M1.7.2). Props and samples come from
 * packages/react/src/switch.tsx and packages/native/src/switch.tsx.
 */

const SLUG = 'switch';

export function generateMetadata(): Metadata {
  const { page } = findDocsPage(SLUG)!;
  return pageMetadata({ title: page.title ?? page.label, description: page.description, path: `/docs/${SLUG}` });
}

const source = {
  react: `${site.github}/blob/main/packages/react/src/switch.tsx`,
  native: `${site.github}/blob/main/packages/native/src/switch.tsx`,
};

// The search index reads these rows from this file: keep each on one line, `description` last.
const props: ApiProp[] = [
  { name: 'checked', type: 'boolean', aliases: ['switch-prop-checked-defaultchecked'], description: 'Controlled state. Pair it with onCheckedChange.' },
  { name: 'defaultChecked', type: 'boolean', default: 'false', description: 'Starting state when uncontrolled.' },
  { name: 'onCheckedChange', type: '(checked: boolean) => void', description: 'Called with the new state on each change.' },
  { name: 'size', type: "'sm' | 'md'", default: "'md'", description: 'Track of 40 × 24 or 52 × 32 px. On React Native the touch target is at least 44 px tall either way.' },
  { name: 'disabled', type: 'boolean', default: 'false', description: 'Dimmed and does nothing when pressed. On React it also leaves the tab order.' },
  { name: 'invalid', type: 'boolean', description: 'Red ring. Inside a Field or a Fieldset with an error it turns on by itself.' },
  { name: 'name', type: 'string', platforms: ['react'], aliases: ['switch-prop-name-value'], description: 'With a name, a checked switch sends value with its form, like a checkbox.' },
  { name: 'value', type: 'string', default: "'on'", platforms: ['react'], description: 'What the form gets for a checked switch.' },
  { name: 'haptics', type: 'boolean', default: 'true', platforms: ['native'], description: 'A selection tick on each change (expo-haptics).' },
  { name: 'className', type: 'string', description: 'Classes for the track: the <button> on React, the Pressable on React Native.' },
  { name: 'style', type: 'StyleProp<ViewStyle>', platforms: ['native'], description: 'Outer layout (margins, alignment).' },
];

const examples = {
  notifications: {
    react: `
import { Switch } from '@bilursag/solidui-react';

<div className="flex items-center justify-between gap-4">
  <div className="flex flex-col gap-0.5">
    <label htmlFor="email-notifications" className="font-medium">Email notifications</label>
    <p id="email-notifications-hint" className="text-caption text-ink-2">Orders, deliveries and replies to your messages.</p>
  </div>
  <Switch id="email-notifications" aria-describedby="email-notifications-hint" defaultChecked />
</div>`,
    native: `
import { View } from 'react-native';
import { Switch, Text } from '@bilursag/solidui-native';

<View className="flex-row items-center justify-between gap-4">
  {/* The switch carries the text for screen readers, so they skip the copy on screen. */}
  <View aria-hidden className="flex-1 gap-0.5">
    <Text>Email notifications</Text>
    <Text variant="caption" tone="ink-2">Orders, deliveries and replies to your messages.</Text>
  </View>
  <Switch
    accessibilityLabel="Email notifications"
    accessibilityHint="Orders, deliveries and replies to your messages."
    defaultChecked
  />
</View>`,
  },
  preferences: {
    react: `
'use client';

import { useId, useState } from 'react';
import { Fieldset, Switch } from '@bilursag/solidui-react';

const preferences = [
  { key: 'updates', label: 'Product updates', description: 'New features and improvements, once a month.' },
  { key: 'security', label: 'Security notifications', description: 'Sign-ins from new devices and password changes.' },
  { key: 'summary', label: 'Weekly summary', description: 'Your activity, every Monday morning.' },
] as const;

type Key = (typeof preferences)[number]['key'];

export function Preferences() {
  const [on, setOn] = useState<Record<Key, boolean>>({ updates: true, security: true, summary: false });
  const id = useId();
  return (
    <Fieldset legend="Notifications">
      {preferences.map((p) => (
        <div key={p.key} className="flex items-center justify-between gap-4">
          <div className="flex flex-col gap-0.5">
            <label htmlFor={\`\${id}-\${p.key}\`} className="font-medium">{p.label}</label>
            <p id={\`\${id}-\${p.key}-hint\`} className="text-caption text-ink-2">{p.description}</p>
          </div>
          <Switch
            id={\`\${id}-\${p.key}\`}
            aria-describedby={\`\${id}-\${p.key}-hint\`}
            checked={on[p.key]}
            onCheckedChange={(checked) => setOn((prev) => ({ ...prev, [p.key]: checked }))}
          />
        </div>
      ))}
    </Fieldset>
  );
}`,
    native: `
import { useState } from 'react';
import { View } from 'react-native';
import { Fieldset, Switch, Text } from '@bilursag/solidui-native';

const preferences = [
  { key: 'updates', label: 'Product updates', description: 'New features and improvements, once a month.' },
  { key: 'security', label: 'Security notifications', description: 'Sign-ins from new devices and password changes.' },
  { key: 'summary', label: 'Weekly summary', description: 'Your activity, every Monday morning.' },
] as const;

type Key = (typeof preferences)[number]['key'];

export function Preferences() {
  const [on, setOn] = useState<Record<Key, boolean>>({ updates: true, security: true, summary: false });
  return (
    <Fieldset legend="Notifications">
      {preferences.map((p) => (
        <View key={p.key} className="flex-row items-center justify-between gap-4">
          <View aria-hidden className="flex-1 gap-0.5">
            <Text>{p.label}</Text>
            <Text variant="caption" tone="ink-2">{p.description}</Text>
          </View>
          <Switch
            accessibilityLabel={p.label}
            accessibilityHint={p.description}
            checked={on[p.key]}
            onCheckedChange={(checked) => setOn((prev) => ({ ...prev, [p.key]: checked }))}
          />
        </View>
      ))}
    </Fieldset>
  );
}`,
  },
  disabled: {
    react: `
import { Field, Switch } from '@bilursag/solidui-react';

<Field label="Security notifications" hint="Required while two-step sign-in is on.">
  <Switch disabled defaultChecked />
</Field>`,
    native: `
import { Field, Switch } from '@bilursag/solidui-native';

<Field label="Security notifications" hint="Required while two-step sign-in is on.">
  <Switch disabled defaultChecked />
</Field>`,
  },
  controlled: {
    react: `
'use client';

import { useState } from 'react';
import { Field, Switch } from '@bilursag/solidui-react';

export function TaxToggle() {
  const [withTax, setWithTax] = useState(false);
  return (
    <div className="flex flex-col gap-3">
      <Field label="Show prices with tax">
        <Switch checked={withTax} onCheckedChange={setWithTax} />
      </Field>
      <p className="text-heading font-semibold">{withTax ? '$121.00' : '$100.00'}</p>
    </div>
  );
}`,
    native: `
import { useState } from 'react';
import { View } from 'react-native';
import { Field, Switch, Text } from '@bilursag/solidui-native';

export function TaxToggle() {
  const [withTax, setWithTax] = useState(false);
  return (
    <View className="gap-3">
      <Field label="Show prices with tax">
        <Switch checked={withTax} onCheckedChange={setWithTax} />
      </Field>
      <Text variant="heading">{withTax ? '$121.00' : '$100.00'}</Text>
    </View>
  );
}`,
  },
};

const usage = {
  react: `
import { Field, Switch } from '@bilursag/solidui-react';

export function AutoRenew({ on, onChange }: { on: boolean; onChange: (on: boolean) => void }) {
  return (
    <Field label="Renew automatically">
      <Switch checked={on} onCheckedChange={onChange} />
    </Field>
  );
}`,
  native: `
import { Field, Switch } from '@bilursag/solidui-native';

export function AutoRenew({ on, onChange }: { on: boolean; onChange: (on: boolean) => void }) {
  return (
    <Field label="Renew automatically">
      <Switch checked={on} onCheckedChange={onChange} />
    </Field>
  );
}`,
};

const wide = '[&>*]:w-full [&>*]:max-w-md';
const link = 'font-medium text-ink underline underline-offset-4';

export default function SwitchPage() {
  return (
    <DocsArticle
      slug={SLUG}
      platforms
      description="A setting that is on or off and takes effect the moment it is flipped: notifications, auto-renew, prices with tax. When the choice only counts once a form is sent, use a Checkbox."
      meta={<ComponentMeta source={source} />}
    >
      <div className="pt-8">
        <SwitchPlayground />
      </div>

      <ArticleSection title="Installation" className="mt-2">
        <InstallBody />
      </ArticleSection>

      <ArticleSection title="Usage">
        <PlatformOnly platform="react" className="flex flex-col gap-3">
          <Prose>
            <p>
              Handle <InlineCode>onCheckedChange</InlineCode> and apply the change straight away. It is a <InlineCode>&lt;button role=&quot;switch&quot;&gt;</InlineCode>{' '}
              with no label of its own: name it with a Field, a <InlineCode>&lt;label htmlFor&gt;</InlineCode> or an <InlineCode>aria-label</InlineCode>.
            </p>
          </Prose>
          <CodeFrame code={usage.react} title="auto-renew.tsx" />
        </PlatformOnly>
        <PlatformOnly platform="native" className="flex flex-col gap-3">
          <Prose>
            <p>
              Handle <InlineCode>onCheckedChange</InlineCode> and apply the change straight away. It has no label of its own: a Field passes it one, or set{' '}
              <InlineCode>accessibilityLabel</InlineCode>.
            </p>
          </Prose>
          <CodeFrame code={usage.native} title="auto-renew.tsx" />
        </PlatformOnly>
        <ArticleSubsection title="Switch or Checkbox">
          <Prose>
            <p>
              A Switch acts at once, like a light switch: flipping it changes the setting, with no Save button. A{' '}
              <Link href="/docs/checkbox" className={link}>Checkbox</Link> records a choice the form sends later, and suits lists where several can be on,
              consent and &ldquo;select all&rdquo;. If a screen has a Save button, its on/off options are checkboxes.
            </p>
          </Prose>
        </ArticleSubsection>
      </ArticleSection>

      <ArticleSection title="Examples">
        <Example
          title="Email notifications"
          description={
            <>
              A settings row: the label and a line of detail on one side, the switch on the other.
              <PlatformOnly platform="react" as="span"> The label points at the switch, so clicking the text flips it too.</PlatformOnly>
              <PlatformOnly platform="native" as="span"> The switch carries the label and the detail for screen readers.</PlatformOnly>
            </>
          }
          react={examples.notifications.react}
          native={examples.notifications.native}
          className={wide}
          preview={
            <div className="flex items-center justify-between gap-4">
              <div className="flex flex-col gap-0.5">
                <label htmlFor="switch-example-email" className="text-body font-medium text-ink">Email notifications</label>
                <p id="switch-example-email-hint" className="text-caption font-medium text-ink-2">Orders, deliveries and replies to your messages.</p>
              </div>
              <Switch id="switch-example-email" aria-describedby="switch-example-email-hint" defaultChecked />
            </div>
          }
        />
        <Example
          title="Preferences"
          description="Several switches under a Fieldset legend, each applied on its own. The state here is local to the demo."
          react={examples.preferences.react}
          native={examples.preferences.native}
          className={wide}
          preview={<PreferencesDemo />}
        />
        <Example
          title="Disabled"
          description="A switch that can't be changed right now. Say why in the hint, and where it can be changed."
          react={examples.disabled.react}
          native={examples.disabled.native}
          className="[&>*]:w-full [&>*]:max-w-xs"
          preview={
            <Field label="Security notifications" hint="Required while two-step sign-in is on.">
              <Switch disabled defaultChecked />
            </Field>
          }
        />
        <Example
          title="Controlled"
          description={<>Keep the state yourself with <InlineCode>checked</InlineCode> and <InlineCode>onCheckedChange</InlineCode> when the screen changes with it.</>}
          react={examples.controlled.react}
          native={examples.controlled.native}
          className="[&>*]:w-full [&>*]:max-w-xs"
          preview={<TaxDemo />}
        />
      </ArticleSection>

      <ArticleSection title="API reference">
        <PropsTable page={SLUG} rows={props} caption="Switch props" />
        <Prose>
          <PlatformOnly platform="react">
            <p>
              Every other <InlineCode>&lt;button&gt;</InlineCode> attribute (<InlineCode>id</InlineCode>, <InlineCode>aria-*</InlineCode>,{' '}
              <InlineCode>onClick</InlineCode>…) goes to the button, and the ref is the <InlineCode>&lt;button&gt;</InlineCode>. <InlineCode>onClick</InlineCode>{' '}
              runs before the change: call <InlineCode>event.preventDefault()</InlineCode> there to keep the switch as it is.
            </p>
          </PlatformOnly>
          <PlatformOnly platform="native">
            <p>
              Every other Pressable prop goes to the Pressable, except <InlineCode>onPress</InlineCode>: use <InlineCode>onCheckedChange</InlineCode>. It takes
              no ref.
            </p>
          </PlatformOnly>
        </Prose>
        <ArticleSubsection
          title="Platform differences"
          description={<>Both share the name and the <InlineCode>checked</InlineCode>, <InlineCode>defaultChecked</InlineCode>, <InlineCode>onCheckedChange</InlineCode>, <InlineCode>size</InlineCode>, <InlineCode>disabled</InlineCode> and <InlineCode>invalid</InlineCode> props. These differ:</>}
        >
          <PlatformTable label="Switch on React and on React Native" rows={platformRows} />
        </ArticleSubsection>
      </ArticleSection>

      <ArticleSection title="Accessibility">
        <Prose>
          <PlatformOnly platform="react" className="flex flex-col gap-3">
            <p>
              A <InlineCode>&lt;button role=&quot;switch&quot;&gt;</InlineCode> with <InlineCode>aria-checked</InlineCode>: Tab reaches it, and Space or Enter flips
              it. Screen readers announce it as a switch, on or off.
            </p>
            <p>
              Name it with a Field&apos;s label or a <InlineCode>&lt;label htmlFor&gt;</InlineCode> (clicking the label flips it) or an{' '}
              <InlineCode>aria-label</InlineCode>; the label should name the setting, not the action, since the state is read with it. A hint is linked with{' '}
              <InlineCode>aria-describedby</InlineCode>.
            </p>
            <p>
              The off track is ink-3, at 3:1 against every surface, and the thumb keeps its contrast on any brand color. Keyboard focus shows a 2 px ring;
              disabled switches leave the tab order. With reduced motion on, the thumb moves without its spring.
            </p>
          </PlatformOnly>
          <PlatformOnly platform="native" className="flex flex-col gap-3">
            <p>
              A Pressable with the switch role and <InlineCode>aria-checked</InlineCode>. Inside a Field it takes the Field&apos;s label and hint; otherwise set{' '}
              <InlineCode>accessibilityLabel</InlineCode> and, for detail, <InlineCode>accessibilityHint</InlineCode>.
            </p>
            <p>
              The touch target is at least 44 px tall (<InlineCode>hitSlop</InlineCode>) for both sizes. Disabled sets <InlineCode>aria-disabled</InlineCode>, and
              each change gives a selection haptic unless <InlineCode>haptics</InlineCode> is false.
            </p>
          </PlatformOnly>
        </Prose>
      </ArticleSection>

      <ArticleSection title="Related components">
        <RelatedComponents
          items={[
            { slug: 'checkbox', label: 'Checkbox', text: 'A choice the form sends later.' },
            { slug: 'segmented-control', label: 'SegmentedControl', text: 'More than two options, applied at once.' },
            { slug: 'toggle', label: 'Toggle', text: 'A button that stays pressed.' },
            { slug: 'field', label: 'Field', text: 'A label and a hint for the switch.' },
          ]}
        />
      </ArticleSection>
    </DocsArticle>
  );
}

/** What changes between the two Switches, side by side. */
const platformRows: [string, React.ReactNode, React.ReactNode][] = [
  ['Element', <InlineCode key="r">&lt;button role=&quot;switch&quot;&gt;</InlineCode>, <span key="n">A <InlineCode>Pressable</InlineCode> with the switch role</span>],
  ['Events', <span key="r"><InlineCode>onCheckedChange</InlineCode>; <InlineCode>onClick</InlineCode> runs first and can cancel</span>, <span key="n"><InlineCode>onCheckedChange</InlineCode> only</span>],
  ['Keyboard', 'Space and Enter', '—'],
  ['Forms', <span key="r"><InlineCode>name</InlineCode> and <InlineCode>value</InlineCode></span>, '—'],
  ['Name without a Field', <span key="r"><InlineCode>&lt;label htmlFor&gt;</InlineCode> or <InlineCode>aria-label</InlineCode></span>, <InlineCode key="n">accessibilityLabel</InlineCode>],
  ['Touch target', 'The track', 'At least 44 px tall'],
  ['Haptics', '—', <span key="n"><InlineCode>haptics</InlineCode> (on by default)</span>],
  ['Ref', <InlineCode key="r">HTMLButtonElement</InlineCode>, '—'],
];
