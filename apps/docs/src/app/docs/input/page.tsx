import type { Metadata } from 'next';
import Link from 'next/link';
import { Mail, Search } from 'lucide-react';
import { Field, Input } from '@bilursag/solidui-react';
import { pageMetadata } from '@/lib/seo';
import { findDocsPage } from '@/lib/docs-nav';
import { site } from '@/lib/site';
import { ArticleSection, ArticleSubsection, DocsArticle, InlineCode, Prose } from '@/components/docs/article';
import { CodeFrame } from '@/components/docs/code-frame';
import { ComponentMeta, Example, InstallBody, LegacyAnchors, PlatformTable, RelatedComponents } from '@/components/docs/component-page';
import { ControlledDemo, PasswordDemo } from '@/components/docs/examples/input';
import { PlatformOnly } from '@/components/docs/platform-boot';
import { InputPlayground } from '@/components/docs/playgrounds/input';
import { PropsTable, type ApiProp } from '@/components/docs/props-table';

/*
 * /docs/input (M1.7.2), on the layout of /docs/button. Props and samples come
 * from packages/react/src/input.tsx and packages/native/src/input.tsx. Field
 * has its own page (/docs/field); this one links to it instead of repeating it.
 */

const SLUG = 'input';

export function generateMetadata(): Metadata {
  const { page } = findDocsPage(SLUG)!;
  return pageMetadata({ title: page.title ?? page.label, description: page.description, path: `/docs/${SLUG}` });
}

const source = {
  react: `${site.github}/blob/main/packages/react/src/input.tsx`,
  native: `${site.github}/blob/main/packages/native/src/input.tsx`,
};

// The search index reads these rows from this file: keep each on one line, `description` last.
const props: ApiProp[] = [
  { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Height: 44, 52 or 56 px on touch screens (and on React Native), 36, 40 or 44 px with a mouse.' },
  { name: 'invalid', type: 'boolean', description: 'Red ring and aria-invalid. Inside a Field with an error it turns on by itself; false keeps it off.' },
  { name: 'leading', type: 'ReactNode', platforms: ['react'], aliases: ['input-prop-leading-trailing'], description: 'An icon or a small element before the text, in secondary ink. Icons are sized to 20 px.' },
  { name: 'leftIcon', type: 'IconComponent', platforms: ['native'], description: 'An icon component before the text. It receives size 20 and the secondary ink color.' },
  { name: 'trailing', type: 'ReactNode', description: 'An element after the text: a show-password button, a clear button, a unit.' },
  { name: 'disabled', type: 'boolean', default: 'false', platforms: ['react'], description: 'Dimmed and out of the tab order; forms skip its value. A disabled Fieldset around it does the same.' },
  { name: 'editable', type: 'boolean', default: 'true', platforms: ['native'], description: 'false turns editing off and dims the field: the way to show it disabled.' },
  { name: 'readOnly', type: 'boolean', default: 'false', description: 'Can be focused, selected and copied, not edited, and is not dimmed. On React, forms still send its value.' },
  { name: 'className', type: 'string', description: 'Classes for the wrapper that draws the field. On React the <input> inherits its typography (font-mono, uppercase, text-center…).' },
  { name: 'style', type: 'StyleProp<TextStyle>', platforms: ['native'], description: 'Style of the TextInput itself, the text, not the wrapper.' },
];

const examples = {
  email: {
    react: `
import { Mail } from 'lucide-react';
import { Field, Input } from '@bilursag/solidui-react';

<Field label="Email">
  <Input type="email" name="email" autoComplete="email" leading={<Mail />} placeholder="ada@example.com" />
</Field>`,
    native: `
import { EnvelopeSimple } from 'phosphor-react-native';
import { Field, Input } from '@bilursag/solidui-native';

<Field label="Email">
  <Input
    keyboardType="email-address"
    autoComplete="email"
    autoCapitalize="none"
    leftIcon={EnvelopeSimple}
    placeholder="ada@example.com"
  />
</Field>`,
  },
  password: {
    react: `
'use client';

import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { Field, Input } from '@bilursag/solidui-react';

export function PasswordField() {
  const [visible, setVisible] = useState(false);
  return (
    <Field label="Password" hint="At least 8 characters.">
      <Input
        type={visible ? 'text' : 'password'}
        autoComplete="current-password"
        trailing={
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            aria-label="Show password"
            aria-pressed={visible}
            className="rounded-item p-1 text-ink-2 hover:text-ink focus-visible:focus-ring"
          >
            {visible ? <EyeOff /> : <Eye />}
          </button>
        }
      />
    </Field>
  );
}`,
    native: `
import { useState } from 'react';
import { Pressable } from 'react-native';
import { Eye, EyeSlash } from 'phosphor-react-native';
import { Field, Input, useTheme } from '@bilursag/solidui-native';

export function PasswordField() {
  const [visible, setVisible] = useState(false);
  const { colors } = useTheme();
  const Icon = visible ? EyeSlash : Eye;
  return (
    <Field label="Password" hint="At least 8 characters.">
      <Input
        secureTextEntry={!visible}
        autoComplete="current-password"
        trailing={
          <Pressable
            onPress={() => setVisible((v) => !v)}
            accessibilityRole="togglebutton"
            accessibilityLabel="Show password"
            accessibilityState={{ checked: visible }}
            hitSlop={8}
          >
            <Icon size={20} color={colors['ink-2']} />
          </Pressable>
        }
      />
    </Field>
  );
}`,
  },
  search: {
    react: `
import { Search } from 'lucide-react';
import { Input } from '@bilursag/solidui-react';

<Input type="search" leading={<Search />} placeholder="Search orders" aria-label="Search orders" />`,
    native: `
import { MagnifyingGlass } from 'phosphor-react-native';
import { Input } from '@bilursag/solidui-native';

<Input
  leftIcon={MagnifyingGlass}
  inputMode="search"
  enterKeyHint="search"
  placeholder="Search orders"
  accessibilityLabel="Search orders"
/>`,
  },
  sizes: {
    react: `
import { Input } from '@bilursag/solidui-react';

<>
  <Input size="sm" placeholder="Small" aria-label="Small" />
  <Input placeholder="Medium" aria-label="Medium" />
  <Input size="lg" placeholder="Large" aria-label="Large" />
</>`,
    native: `
import { Input } from '@bilursag/solidui-native';

<>
  <Input size="sm" placeholder="Small" accessibilityLabel="Small" />
  <Input placeholder="Medium" accessibilityLabel="Medium" />
  <Input size="lg" placeholder="Large" accessibilityLabel="Large" />
</>`,
  },
  label: {
    react: `
import { Field, Input } from '@bilursag/solidui-react';

<Field label="Company" hint="As it appears on your invoices." optional>
  <Input name="company" autoComplete="organization" />
</Field>`,
    native: `
import { Field, Input } from '@bilursag/solidui-native';

<Field label="Company" hint="As it appears on your invoices." optional>
  <Input textContentType="organizationName" />
</Field>`,
  },
  error: {
    react: `
import { Field, Input } from '@bilursag/solidui-react';

<Field label="VAT number" error="Enter a VAT number like GB123456789.">
  <Input name="vat" defaultValue="GB 123" />
</Field>`,
    native: `
import { Field, Input } from '@bilursag/solidui-native';

<Field label="VAT number" error="Enter a VAT number like GB123456789.">
  <Input defaultValue="GB 123" autoCapitalize="characters" />
</Field>`,
  },
  states: {
    react: `
import { Field, Input } from '@bilursag/solidui-react';

<>
  <Field label="Account ID" hint="Read only: select it to copy.">
    <Input readOnly defaultValue="acct_4821" />
  </Field>
  <Field label="Plan" hint="Change it from Billing.">
    <Input disabled defaultValue="Pro" />
  </Field>
</>`,
    native: `
import { Field, Input } from '@bilursag/solidui-native';

<>
  <Field label="Account ID" hint="Read only: select it to copy.">
    <Input readOnly defaultValue="acct_4821" />
  </Field>
  <Field label="Plan" hint="Change it from Billing.">
    <Input editable={false} defaultValue="Pro" />
  </Field>
</>`,
  },
  controlled: {
    react: `
'use client';

import { useState } from 'react';
import { Field, Input } from '@bilursag/solidui-react';

export function PromoCode() {
  const [code, setCode] = useState('');
  return (
    <Field label="Promo code" hint="Letters and numbers, up to 12.">
      <Input
        value={code}
        onChange={(e) => setCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12))}
        className="font-mono tracking-wide"
      />
    </Field>
  );
}`,
    native: `
import { useState } from 'react';
import { Field, Input } from '@bilursag/solidui-native';

export function PromoCode() {
  const [code, setCode] = useState('');
  return (
    <Field label="Promo code" hint="Letters and numbers, up to 12.">
      <Input
        value={code}
        onChangeText={(text) => setCode(text.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12))}
        autoCapitalize="characters"
        autoCorrect={false}
      />
    </Field>
  );
}`,
  },
};

const usage = {
  react: `
import { Field, Input } from '@bilursag/solidui-react';

export function EmailField() {
  return (
    <Field label="Email">
      <Input type="email" name="email" autoComplete="email" />
    </Field>
  );
}`,
  native: `
import { Field, Input } from '@bilursag/solidui-native';

export function EmailField() {
  return (
    <Field label="Email">
      <Input keyboardType="email-address" autoComplete="email" autoCapitalize="none" />
    </Field>
  );
}`,
};

const wide = '[&>*]:w-full [&>*]:max-w-sm';

export default function InputPage() {
  return (
    <DocsArticle
      slug={SLUG}
      platforms
      description="A single line of text: a name, an email, a password, a search. A gray fill with no border that rises to a surface with a focus ring while you type, with room for an icon or a small button at either end."
      meta={<ComponentMeta source={source} />}
    >
      <div className="pt-8">
        <InputPlayground />
      </div>

      <ArticleSection title="Installation" className="mt-2">
        <InstallBody />
      </ArticleSection>

      <ArticleSection title="Usage">
        <PlatformOnly platform="react" className="flex flex-col gap-3">
          <Prose>
            <p>
              Use it like an <InlineCode>&lt;input&gt;</InlineCode>: <InlineCode>type</InlineCode>, <InlineCode>name</InlineCode>,{' '}
              <InlineCode>value</InlineCode>, <InlineCode>onChange</InlineCode> and every other input attribute pass through, and the ref is the{' '}
              <InlineCode>&lt;input&gt;</InlineCode>. Give it a visible label with a <Link href="/docs/field" className="font-medium text-ink underline underline-offset-4">Field</Link>.
            </p>
          </Prose>
          <CodeFrame code={usage.react} title="email-field.tsx" />
        </PlatformOnly>
        <PlatformOnly platform="native" className="flex flex-col gap-3">
          <Prose>
            <p>
              It renders a <InlineCode>TextInput</InlineCode> and passes TextInput props on: read the text with <InlineCode>onChangeText</InlineCode>,
              pick the keyboard with <InlineCode>keyboardType</InlineCode>, and the ref is the TextInput. A{' '}
              <Link href="/docs/field" className="font-medium text-ink underline underline-offset-4">Field</Link> gives it a label that screen readers read.
            </p>
          </Prose>
          <CodeFrame code={usage.native} title="email-field.tsx" />
        </PlatformOnly>
      </ArticleSection>

      <ArticleSection title="Examples">
        <Example
          title="Email"
          description={
            <>
              <PlatformOnly platform="react" as="span"><InlineCode>type=&quot;email&quot;</InlineCode> brings up the email keyboard on phones and <InlineCode>autoComplete</InlineCode> lets the browser fill it in.</PlatformOnly>
              <PlatformOnly platform="native" as="span">There is no <InlineCode>type</InlineCode>: ask for the email keyboard, autofill and no capital letters one prop at a time.</PlatformOnly>
            </>
          }
          react={examples.email.react}
          native={examples.email.native}
          className={wide}
          preview={
            <Field label="Email">
              <Input type="email" name="email" autoComplete="off" leading={<Mail />} placeholder="ada@example.com" />
            </Field>
          }
        />
        <Example
          title="Password"
          description={
            <>
              A button in <InlineCode>trailing</InlineCode> shows and hides the password. It keeps one name, &ldquo;Show password&rdquo;, and says whether it is on
              with <PlatformOnly platform="react" as="span"><InlineCode>aria-pressed</InlineCode>.</PlatformOnly><PlatformOnly platform="native" as="span">its checked state.</PlatformOnly>
            </>
          }
          react={examples.password.react}
          native={examples.password.native}
          className={wide}
          preview={<PasswordDemo />}
        />
        <Example
          title="Search"
          description="An icon at the start says what the field is for; it still needs a name for screen readers, because a placeholder isn't one."
          react={examples.search.react}
          native={examples.search.native}
          className={wide}
          preview={<Input type="search" leading={<Search />} placeholder="Search orders" aria-label="Search orders" />}
        />
        <Example
          title="Sizes"
          description={<><InlineCode>sm</InlineCode>, <InlineCode>md</InlineCode> and <InlineCode>lg</InlineCode> match the button heights, so a field and a button line up in a row.</>}
          react={examples.sizes.react}
          native={examples.sizes.native}
          className="flex-col [&>*]:w-full [&>*]:max-w-sm"
          preview={
            <>
              <Input size="sm" placeholder="Small" aria-label="Small" />
              <Input placeholder="Medium" aria-label="Medium" />
              <Input size="lg" placeholder="Large" aria-label="Large" />
            </>
          }
        />
        <Example
          title="With a label and a hint"
          description={
            <>
              <LegacyAnchors ids={['input-prop-field-label-hint-error', 'input-prop-field-optional']} />
              A <Link href="/docs/field" className="font-medium text-ink underline underline-offset-4">Field</Link> puts the label above and the hint below,
              and wires both to the input. <InlineCode>optional</InlineCode> marks the fields people can skip.
            </>
          }
          react={examples.label.react}
          native={examples.label.native}
          className={wide}
          preview={
            <Field label="Company" hint="As it appears on your invoices." optional>
              <Input name="company" autoComplete="off" />
            </Field>
          }
        />
        <Example
          title="Validation error"
          description="An error on the Field replaces the hint, turns the ring red and is announced. Say what to enter, not only that something is wrong."
          react={examples.error.react}
          native={examples.error.native}
          className={wide}
          preview={
            <Field label="VAT number" error="Enter a VAT number like GB123456789.">
              <Input name="vat" defaultValue="GB 123" />
            </Field>
          }
        />
        <Example
          title="Read only and disabled"
          description={
            <>
              Read only keeps the value readable and copyable, and it can still take focus. Disabled dims the field
              <PlatformOnly platform="react" as="span"> and takes it out of the tab order and of the form</PlatformOnly>; tell people where they can change it.
            </>
          }
          react={examples.states.react}
          native={examples.states.native}
          className="flex-col [&>*]:w-full [&>*]:max-w-sm"
          preview={
            <>
              <Field label="Account ID" hint="Read only: select it to copy.">
                <Input readOnly defaultValue="acct_4821" />
              </Field>
              <Field label="Plan" hint="Change it from Billing.">
                <Input disabled defaultValue="Pro" />
              </Field>
            </>
          }
        />
        <Example
          title="Controlled"
          description={
            <>
              Keep the value in state to change it as it is typed: here it is uppercased and cut to 12 characters.
              <PlatformOnly platform="react" as="span"> <InlineCode>onChange</InlineCode> gets the event; the text is <InlineCode>e.target.value</InlineCode>.</PlatformOnly>
              <PlatformOnly platform="native" as="span"> <InlineCode>onChangeText</InlineCode> gets the text itself.</PlatformOnly>
            </>
          }
          react={examples.controlled.react}
          native={examples.controlled.native}
          className={wide}
          preview={<ControlledDemo />}
        />
      </ArticleSection>

      <ArticleSection title="API reference">
        <PropsTable page={SLUG} rows={props} caption="Input props" />
        <Prose>
          <PlatformOnly platform="react">
            <p>
              Every other <InlineCode>&lt;input&gt;</InlineCode> attribute (<InlineCode>type</InlineCode>, <InlineCode>value</InlineCode>,{' '}
              <InlineCode>onChange</InlineCode>, <InlineCode>autoComplete</InlineCode>, <InlineCode>aria-*</InlineCode>…) goes to the input, and the ref is the{' '}
              <InlineCode>&lt;input&gt;</InlineCode>. Inside a Field, give an <InlineCode>id</InlineCode> to the Field rather than the Input: the label points at the Field&apos;s id.
            </p>
          </PlatformOnly>
          <PlatformOnly platform="native">
            <p>
              Every other TextInput prop (<InlineCode>value</InlineCode>, <InlineCode>onChangeText</InlineCode>, <InlineCode>keyboardType</InlineCode>,{' '}
              <InlineCode>autoComplete</InlineCode>, <InlineCode>onSubmitEditing</InlineCode>…) goes to the TextInput, and the ref is the TextInput
              (<InlineCode>InputRef</InlineCode>).
            </p>
          </PlatformOnly>
        </Prose>
        <ArticleSubsection
          title="Platform differences"
          description={<>Both share the name and the <InlineCode>size</InlineCode>, <InlineCode>invalid</InlineCode>, <InlineCode>trailing</InlineCode> and <InlineCode>readOnly</InlineCode> props. These differ:</>}
        >
          <PlatformTable label="Input on React and on React Native" rows={platformRows} />
        </ArticleSubsection>
        <ArticleSubsection
          title="Types and keyboards"
          description={<>HTML input types have no React Native equivalent. These TextInput props come closest; each is a choice of its own, not a translation.</>}
        >
          <PlatformTable label="Input types on React and their nearest React Native props" rows={kindRows} />
        </ArticleSubsection>
      </ArticleSection>

      <ArticleSection title="Accessibility">
        <Prose>
          <PlatformOnly platform="react" className="flex flex-col gap-3">
            <p>
              It is a native <InlineCode>&lt;input&gt;</InlineCode>, so the keyboard, text selection, autofill and form submission work as usual.
              It needs a name: a Field&apos;s label, a <InlineCode>&lt;label htmlFor&gt;</InlineCode> or an <InlineCode>aria-label</InlineCode>. A placeholder is
              not a name and disappears as soon as someone types.
            </p>
            <p>
              Inside a Field the input gets the label&apos;s <InlineCode>id</InlineCode>, <InlineCode>aria-describedby</InlineCode> pointing at the hint or the
              error, and <InlineCode>aria-invalid</InlineCode> while there is an error, which is announced as it appears.
            </p>
            <p>
              Focus raises the field and draws a 2 px ring in the theme&apos;s focus color; an error draws it in red. Disabled fields leave the tab order; read-only
              fields stay in it and are announced as read only.
            </p>
            <p>
              Set <InlineCode>autoComplete</InlineCode> on fields about the person (name, email, phone, address) so browsers and password managers can fill them.
              A button in <InlineCode>leading</InlineCode> or <InlineCode>trailing</InlineCode> needs its own name.
            </p>
          </PlatformOnly>
          <PlatformOnly platform="native" className="flex flex-col gap-3">
            <p>
              Inside a Field the label becomes the input&apos;s <InlineCode>accessibilityLabel</InlineCode> and the hint or error its{' '}
              <InlineCode>accessibilityHint</InlineCode>; the error is announced as it appears. Outside a Field, set{' '}
              <InlineCode>accessibilityLabel</InlineCode>: a placeholder is not a label.
            </p>
            <p>
              An error also sets <InlineCode>aria-invalid</InlineCode> and a red border; focus shows a border in the focus color. A button in{' '}
              <InlineCode>trailing</InlineCode> needs its own <InlineCode>accessibilityLabel</InlineCode> and a touch target of 44 px (<InlineCode>hitSlop</InlineCode>).
            </p>
          </PlatformOnly>
        </Prose>
      </ArticleSection>

      <ArticleSection title="Related components">
        <RelatedComponents
          items={[
            { slug: 'field', label: 'Field', text: 'Label, hint and error for any control.' },
            { slug: 'textarea', label: 'Textarea', text: 'Text that runs over several lines.' },
            { slug: 'input-otp', label: 'InputOTP', text: 'One-time codes, one slot per character.' },
            { slug: 'combobox', label: 'Combobox', text: 'Pick from a long list by typing.' },
          ]}
        />
      </ArticleSection>
    </DocsArticle>
  );
}

/** What changes between the two Inputs, side by side. */
const platformRows: [string, React.ReactNode, React.ReactNode][] = [
  ['Element', <span key="r">An <InlineCode>&lt;input&gt;</InlineCode> in a wrapper</span>, <span key="n">A <InlineCode>TextInput</InlineCode> in a View</span>],
  ['Reading the text', <span key="r"><InlineCode>onChange</InlineCode> (the event)</span>, <span key="n"><InlineCode>onChangeText</InlineCode> (the text)</span>],
  ['Kind of text', <InlineCode key="r">type</InlineCode>, <span key="n"><InlineCode>keyboardType</InlineCode>, <InlineCode>inputMode</InlineCode>, <InlineCode>secureTextEntry</InlineCode>…</span>],
  ['Icon before the text', <span key="r"><InlineCode>leading</InlineCode> (any node)</span>, <span key="n"><InlineCode>leftIcon</InlineCode> (an icon component)</span>],
  ['Disabled', <InlineCode key="r">disabled</InlineCode>, <InlineCode key="n">editable={'{false}'}</InlineCode>],
  ['Name without a Field', <InlineCode key="r">aria-label</InlineCode>, <InlineCode key="n">accessibilityLabel</InlineCode>],
  ['Ref', <InlineCode key="r">HTMLInputElement</InlineCode>, <span key="n"><InlineCode>TextInput</InlineCode> (<InlineCode>InputRef</InlineCode>)</span>],
  ['Heights', 'Touch sizes on phones and tablets, smaller with a mouse', 'Touch sizes'],
];

/** HTML types and the TextInput props that come closest (the playground writes the same). */
const kindRows: [string, React.ReactNode, React.ReactNode][] = [
  ['Email', <InlineCode key="r">type=&quot;email&quot;</InlineCode>, <span key="n"><InlineCode>keyboardType=&quot;email-address&quot;</InlineCode>, <InlineCode>autoCapitalize=&quot;none&quot;</InlineCode></span>],
  ['Password', <InlineCode key="r">type=&quot;password&quot;</InlineCode>, <InlineCode key="n">secureTextEntry</InlineCode>],
  ['Search', <InlineCode key="r">type=&quot;search&quot;</InlineCode>, <span key="n"><InlineCode>inputMode=&quot;search&quot;</InlineCode>, <InlineCode>enterKeyHint=&quot;search&quot;</InlineCode></span>],
  ['Phone', <InlineCode key="r">type=&quot;tel&quot;</InlineCode>, <InlineCode key="n">keyboardType=&quot;phone-pad&quot;</InlineCode>],
  ['URL', <InlineCode key="r">type=&quot;url&quot;</InlineCode>, <span key="n"><InlineCode>keyboardType=&quot;url&quot;</InlineCode>, <InlineCode>autoCapitalize=&quot;none&quot;</InlineCode></span>],
  ['Validation', 'The browser checks email and URL formats on submit', 'None: check the text yourself'],
];
