import type { Metadata } from 'next';
import Link from 'next/link';
import { Checkbox, Field, Fieldset, Input, RadioGroup, RadioGroupItem, Textarea } from '@bilursag/solidui-react';
import { pageMetadata } from '@/lib/seo';
import { findDocsPage } from '@/lib/docs-nav';
import { site } from '@/lib/site';
import { ArticleSection, ArticleSubsection, DocsArticle, InlineCode, Prose } from '@/components/docs/article';
import { CodeFrame } from '@/components/docs/code-frame';
import { ComponentMeta, Example, InstallBody, PlatformTable, RelatedComponents } from '@/components/docs/component-page';
import { ValidationDemo } from '@/components/docs/examples/field';
import { PlatformOnly } from '@/components/docs/platform-boot';
import { FieldPlayground } from '@/components/docs/playgrounds/field';
import { PropsTable, type ApiProp } from '@/components/docs/props-table';

/*
 * /docs/field (M1.7.2): Field and Fieldset, the composition of accessible
 * forms. Both live in packages/react/src/input.tsx and packages/native/src/input.tsx.
 * The control pages (Input, Textarea, Checkbox…) link here for labels and messages.
 */

const SLUG = 'field';

export function generateMetadata(): Metadata {
  const { page } = findDocsPage(SLUG)!;
  return pageMetadata({ title: page.title ?? page.label, description: page.description, path: `/docs/${SLUG}` });
}

const source = {
  react: `${site.github}/blob/main/packages/react/src/input.tsx`,
  native: `${site.github}/blob/main/packages/native/src/input.tsx`,
};

// The search index reads these rows from this file: keep each on one line, `description` last.
const fieldProps: ApiProp[] = [
  { name: 'label', type: 'ReactNode', required: true, description: 'Names the control. A string on React Native, where it becomes the control’s accessibilityLabel.' },
  { name: 'hint', type: 'ReactNode', aliases: ['field-prop-hint-error'], description: 'Help under the control, linked to it as its description. A string on React Native.' },
  { name: 'error', type: 'ReactNode', description: 'Replaces the hint, marks the control invalid and is announced. A string on React Native.' },
  { name: 'optional', type: 'boolean | ReactNode', description: 'true shows “(optional)” after the label; pass text to translate it (a string on React Native).' },
  { name: 'id', type: 'string', default: 'generated', platforms: ['react'], description: 'The control’s id, which the label points at. Set it here rather than on the control.' },
  { name: 'className', type: 'string', description: 'Classes for the column that holds the label, the control and the message.' },
  { name: 'children', type: 'ReactNode', required: true, description: 'One control: Input, Textarea, Select, Checkbox, Switch, RadioGroup and the other form controls.' },
];

const fieldsetProps: ApiProp[] = [
  { name: 'legend', of: 'Fieldset', type: 'ReactNode', required: true, aliases: ['field-prop-legend'], description: 'The group’s title. A <legend> on React, read before each control inside; a header on React Native (a string).' },
  { name: 'hint', of: 'Fieldset', type: 'ReactNode', description: 'Help under the group, linked to it as its description.' },
  { name: 'error', of: 'Fieldset', type: 'ReactNode', description: 'Replaces the hint, marks every control inside invalid and is announced.' },
  { name: 'optional', of: 'Fieldset', type: 'boolean | ReactNode', description: 'true shows “(optional)” after the legend; pass text to translate it.' },
  { name: 'orientation', of: 'Fieldset', type: "'vertical' | 'horizontal'", default: "'vertical'", aliases: ['field-prop-orientation'], description: 'A column, or a row that wraps.' },
  { name: 'disabled', of: 'Fieldset', type: 'boolean', default: 'false', platforms: ['react'], aliases: ['field-prop-disabled'], description: 'Disables every control inside, and forms skip their values. The browser does it, through the <fieldset>.' },
  { name: 'className', of: 'Fieldset', type: 'string', description: 'Classes for the group.' },
];

const validation = {
  react: `
'use client';

import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Button, Field, Input } from '@bilursag/solidui-react';

type Values = { name: string; email: string };
type Errors = Partial<Record<keyof Values, string>>;

function validate(values: Values): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = 'Enter your name.';
  if (!/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(values.email.trim())) errors.email = 'Enter an email address like name@example.com.';
  return errors;
}

export function SignUpForm({ onValid }: { onValid: (values: Values) => void }) {
  const [values, setValues] = useState<Values>({ name: '', email: '' });
  const [submitted, setSubmitted] = useState(false);
  // Errors show once the form has been sent, and update as the values change.
  const errors = submitted ? validate(values) : {};

  const change = (key: keyof Values) => (e: ChangeEvent<HTMLInputElement>) =>
    setValues((v) => ({ ...v, [key]: e.target.value }));

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    const first = Object.keys(validate(values))[0];
    if (first) e.currentTarget.querySelector<HTMLInputElement>(\`[name="\${first}"]\`)?.focus();
    else onValid(values);
  };

  return (
    <form noValidate onSubmit={submit} className="flex flex-col gap-4">
      <Field label="Name" error={errors.name}>
        <Input name="name" required autoComplete="name" value={values.name} onChange={change('name')} />
      </Field>
      <Field label="Email" hint="We'll send a confirmation link." error={errors.email}>
        <Input name="email" type="email" required autoComplete="email" value={values.email} onChange={change('email')} />
      </Field>
      <Button type="submit" className="self-start">Create account</Button>
    </form>
  );
}`,
  native: `
import { useState } from 'react';
import { View } from 'react-native';
import { Button, Field, Input } from '@bilursag/solidui-native';

type Values = { name: string; email: string };
type Errors = Partial<Record<keyof Values, string>>;

function validate(values: Values): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = 'Enter your name.';
  if (!/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(values.email.trim())) errors.email = 'Enter an email address like name@example.com.';
  return errors;
}

export function SignUpForm({ onValid }: { onValid: (values: Values) => void }) {
  const [values, setValues] = useState<Values>({ name: '', email: '' });
  const [submitted, setSubmitted] = useState(false);
  // Errors show once the form has been sent, and update as the values change.
  const errors = submitted ? validate(values) : {};

  const submit = () => {
    setSubmitted(true);
    if (Object.keys(validate(values)).length === 0) onValid(values);
  };

  return (
    <View className="gap-4">
      <Field label="Name" error={errors.name}>
        <Input value={values.name} onChangeText={(name) => setValues((v) => ({ ...v, name }))} autoComplete="name" />
      </Field>
      <Field label="Email" hint="We'll send a confirmation link." error={errors.email}>
        <Input
          value={values.email}
          onChangeText={(email) => setValues((v) => ({ ...v, email }))}
          keyboardType="email-address"
          autoComplete="email"
          autoCapitalize="none"
        />
      </Field>
      <Button onPress={submit}>Create account</Button>
    </View>
  );
}`,
};

const examples = {
  required: {
    react: `
import { Field, Input } from '@bilursag/solidui-react';

<>
  <Field label="Full name">
    <Input name="name" required autoComplete="name" />
  </Field>
  <Field label="Company" optional>
    <Input name="company" autoComplete="organization" />
  </Field>
</>`,
    native: `
import { Field, Input } from '@bilursag/solidui-native';

<>
  <Field label="Full name">
    <Input autoComplete="name" />
  </Field>
  <Field label="Company" optional>
    <Input textContentType="organizationName" />
  </Field>
</>`,
  },
  controls: {
    react: `
import { Field, RadioGroup, RadioGroupItem, Textarea } from '@bilursag/solidui-react';

<>
  <Field label="Delivery" hint="Pickup is ready in two hours.">
    <RadioGroup name="delivery" defaultValue="home">
      <label className="flex items-center gap-3">
        <RadioGroupItem value="home" />
        To my door
      </label>
      <label className="flex items-center gap-3">
        <RadioGroupItem value="pickup" />
        Pick up in store
      </label>
    </RadioGroup>
  </Field>
  <Field label="Delivery notes" optional>
    <Textarea name="notes" rows={2} placeholder="Leave it with the doorman." />
  </Field>
</>`,
    native: `
import { Field, RadioGroup, RadioGroupItem, Textarea } from '@bilursag/solidui-native';

<>
  <Field label="Delivery" hint="Pickup is ready in two hours.">
    <RadioGroup defaultValue="home">
      <RadioGroupItem value="home" label="To my door" />
      <RadioGroupItem value="pickup" label="Pick up in store" />
    </RadioGroup>
  </Field>
  <Field label="Delivery notes" optional>
    <Textarea rows={2} placeholder="Leave it with the doorman." />
  </Field>
</>`,
  },
  fieldset: {
    react: `
import { Checkbox, Fieldset } from '@bilursag/solidui-react';

<Fieldset legend="Email me about" hint="At most one email a week." error="Choose at least one.">
  <label className="flex items-center gap-3">
    <Checkbox name="topics" value="orders" />
    Orders and deliveries
  </label>
  <label className="flex items-center gap-3">
    <Checkbox name="topics" value="offers" />
    Offers
  </label>
  <label className="flex items-center gap-3">
    <Checkbox name="topics" value="news" />
    News from the shop
  </label>
</Fieldset>`,
    native: `
import { Checkbox, Fieldset } from '@bilursag/solidui-native';

<Fieldset legend="Email me about" hint="At most one email a week." error="Choose at least one.">
  <Checkbox label="Orders and deliveries" />
  <Checkbox label="Offers" />
  <Checkbox label="News from the shop" />
</Fieldset>`,
  },
  related: {
    react: `
import { Field, Fieldset, Input } from '@bilursag/solidui-react';

<Fieldset legend="Shipping address">
  <Field label="Street">
    <Input name="street" autoComplete="address-line1" />
  </Field>
  <div className="grid grid-cols-2 gap-3">
    <Field label="City">
      <Input name="city" autoComplete="address-level2" />
    </Field>
    <Field label="Postcode">
      <Input name="postcode" autoComplete="postal-code" />
    </Field>
  </div>
</Fieldset>`,
    native: `
import { View } from 'react-native';
import { Field, Fieldset, Input } from '@bilursag/solidui-native';

<Fieldset legend="Shipping address">
  <Field label="Street">
    <Input autoComplete="street-address" />
  </Field>
  <View className="flex-row gap-3">
    <Field label="City" className="flex-1">
      <Input />
    </Field>
    <Field label="Postcode" className="flex-1">
      <Input autoComplete="postal-code" />
    </Field>
  </View>
</Fieldset>`,
  },
  disabled: `
import { Checkbox, Fieldset } from '@bilursag/solidui-react';

<Fieldset legend="Email me about" hint="Turn emails on in Settings first." disabled>
  <label className="flex items-center gap-3">
    <Checkbox name="topics" value="orders" defaultChecked />
    Orders and deliveries
  </label>
  <label className="flex items-center gap-3">
    <Checkbox name="topics" value="offers" />
    Offers
  </label>
</Fieldset>`,
  disabledNative: `
import { Checkbox, Fieldset } from '@bilursag/solidui-native';

// React Native has no <fieldset>: disable each control.
<Fieldset legend="Email me about" hint="Turn emails on in Settings first.">
  <Checkbox label="Orders and deliveries" defaultChecked disabled />
  <Checkbox label="Offers" disabled />
</Fieldset>`,
};

const usage = {
  react: `
import { Field, Input } from '@bilursag/solidui-react';

export function DisplayName({ error }: { error?: string }) {
  return (
    <Field label="Display name" hint="Shown on your profile." error={error}>
      <Input name="displayName" autoComplete="nickname" />
    </Field>
  );
}`,
  native: `
import { Field, Input } from '@bilursag/solidui-native';

export function DisplayName({ error }: { error?: string }) {
  return (
    <Field label="Display name" hint="Shown on your profile." error={error}>
      <Input autoComplete="nickname" />
    </Field>
  );
}`,
};

const wide = '[&>*]:w-full [&>*]:max-w-sm';
const link = 'font-medium text-ink underline underline-offset-4';

export default function FieldPage() {
  return (
    <DocsArticle
      slug={SLUG}
      title="Field and Fieldset"
      platforms
      description="The pieces that make a form accessible. Field puts a label above one control and a hint or an error below it, and wires them to the control. Fieldset titles a group of controls that each have their own label: a few checkboxes, or the parts of an address."
      meta={<ComponentMeta source={source} />}
    >
      <div className="pt-8">
        <FieldPlayground />
      </div>

      <ArticleSection title="Installation" className="mt-2">
        <InstallBody />
      </ArticleSection>

      <ArticleSection title="Usage">
        <Prose>
          <p>
            <strong>Input</strong>, <strong>Textarea</strong> and the other controls draw the field and take the text or the choice. <strong>Field</strong>{' '}
            names one control and explains it: the label, the hint, the error. <strong>Fieldset</strong> names a group of controls that already have labels of
            their own. A Field holds one control; a Fieldset can hold Fields.
          </p>
        </Prose>
        <PlatformOnly platform="react" className="flex flex-col gap-3">
          <Prose>
            <p>
              Wrap the control. The Field gives it an id and points the <InlineCode>&lt;label&gt;</InlineCode> at it, describes it with the hint or the error,
              and marks it invalid while there is an error. Group controls such as RadioGroup take the label by <InlineCode>aria-labelledby</InlineCode>.
            </p>
          </Prose>
          <CodeFrame code={usage.react} title="display-name.tsx" />
        </PlatformOnly>
        <PlatformOnly platform="native" className="flex flex-col gap-3">
          <Prose>
            <p>
              Wrap the control. React Native has no <InlineCode>&lt;label&gt;</InlineCode>, so the Field passes its label to the control as its{' '}
              <InlineCode>accessibilityLabel</InlineCode> and the hint or the error as its <InlineCode>accessibilityHint</InlineCode>, and marks it invalid while
              there is an error. Label, hint and error are strings.
            </p>
          </Prose>
          <CodeFrame code={usage.native} title="display-name.tsx" />
        </PlatformOnly>
      </ArticleSection>

      <ArticleSection title="Examples">
        <Example
          title="Validation"
          description={
            <>
              Check the values when the form is sent, show each error on its Field, and move focus to the first field to fix. Once sent, the errors follow
              the values: correct one and its message goes away.
              <PlatformOnly platform="react" as="span"> Try it with an empty name or an email without an @.</PlatformOnly>
            </>
          }
          react={validation.react}
          native={validation.native}
          className="[&>*]:w-full [&>*]:max-w-sm"
          preview={<ValidationDemo />}
        />
        <Example
          title="Required and optional"
          description={
            <>
              Field has no required prop.{' '}
              <PlatformOnly platform="react" as="span">Put <InlineCode>required</InlineCode> on the control, where screen readers announce it, and mark</PlatformOnly>
              <PlatformOnly platform="native" as="span">React Native has no required state for screen readers to announce, so mark</PlatformOnly>{' '}
              the fields people may skip with <InlineCode>optional</InlineCode>: in a form where most fields are needed, that is the shorter list.
            </>
          }
          react={examples.required.react}
          native={examples.required.native}
          className="flex-col [&>*]:w-full [&>*]:max-w-sm"
          preview={
            <>
              <Field label="Full name">
                <Input name="name" required autoComplete="off" />
              </Field>
              <Field label="Company" optional>
                <Input name="company" autoComplete="off" />
              </Field>
            </>
          }
        />
        <Example
          title="Any control"
          description={
            <>
              The same Field works around a <Link href="/docs/radio-group" className={link}>RadioGroup</Link>, a{' '}
              <Link href="/docs/textarea" className={link}>Textarea</Link>, a Select or a Switch. A group is named by the label without becoming clickable
              through it.
            </>
          }
          react={examples.controls.react}
          native={examples.controls.native}
          className="flex-col items-stretch [&>*]:w-full [&>*]:max-w-sm [&>*]:self-center"
          preview={
            <>
              <Field label="Delivery" hint="Pickup is ready in two hours.">
                <RadioGroup name="delivery" defaultValue="home">
                  <label className="flex items-center gap-3 text-body font-medium text-ink">
                    <RadioGroupItem value="home" />
                    To my door
                  </label>
                  <label className="flex items-center gap-3 text-body font-medium text-ink">
                    <RadioGroupItem value="pickup" />
                    Pick up in store
                  </label>
                </RadioGroup>
              </Field>
              <Field label="Delivery notes" optional>
                <Textarea name="notes" rows={2} placeholder="Leave it with the doorman." />
              </Field>
            </>
          }
        />
        <Example
          title="Fieldset"
          description="A legend for options that each carry their own label. The error belongs to the group, so every box inside turns red."
          react={examples.fieldset.react}
          native={examples.fieldset.native}
          className={wide}
          preview={
            <Fieldset legend="Email me about" hint="At most one email a week." error="Choose at least one.">
              {['Orders and deliveries', 'Offers', 'News from the shop'].map((t) => (
                <label key={t} className="flex items-center gap-3 text-body font-medium text-ink">
                  <Checkbox name="topics" value={t} />
                  {t}
                </label>
              ))}
            </Fieldset>
          }
        />
        <Example
          title="Related fields"
          description="Fields that only make sense together, such as an address, sit in a Fieldset: each keeps its label, and the legend says what they are for."
          react={examples.related.react}
          native={examples.related.native}
          className={wide}
          preview={
            <Fieldset legend="Shipping address">
              <Field label="Street">
                <Input name="street" autoComplete="off" />
              </Field>
              <div className="grid grid-cols-2 gap-3">
                <Field label="City">
                  <Input name="city" autoComplete="off" />
                </Field>
                <Field label="Postcode">
                  <Input name="postcode" autoComplete="off" />
                </Field>
              </div>
            </Fieldset>
          }
        />
        <PlatformOnly platform="react">
          <Example
            title="Disabled group"
            equivalent="disabling-a-group"
            description={<><InlineCode>disabled</InlineCode> on the Fieldset disables every control inside at once, and forms leave their values out.</>}
            react={examples.disabled}
            className={wide}
            preview={
              <Fieldset legend="Email me about" hint="Turn emails on in Settings first." disabled>
                <label className="flex items-center gap-3 text-body font-medium text-ink">
                  <Checkbox name="topics" value="orders" defaultChecked />
                  Orders and deliveries
                </label>
                <label className="flex items-center gap-3 text-body font-medium text-ink">
                  <Checkbox name="topics" value="offers" />
                  Offers
                </label>
              </Fieldset>
            }
          />
        </PlatformOnly>
        <PlatformOnly platform="native">
          <Example
            title="Disabling a group"
            equivalent="disabled-group"
            description={<>React Native has no fieldset to disable, so Fieldset has no <InlineCode>disabled</InlineCode> prop: pass it to each control.</>}
            native={examples.disabledNative}
          />
        </PlatformOnly>
      </ArticleSection>

      <ArticleSection title="API reference">
        <ArticleSubsection title="Field props">
          <PropsTable page={SLUG} rows={fieldProps} caption="Field props" />
        </ArticleSubsection>
        <ArticleSubsection title="Fieldset props">
          <PropsTable page={SLUG} rows={fieldsetProps} caption="Fieldset props" />
          <Prose>
            <PlatformOnly platform="react">
              <p>
                Every other <InlineCode>&lt;fieldset&gt;</InlineCode> attribute (<InlineCode>id</InlineCode>, <InlineCode>name</InlineCode>,{' '}
                <InlineCode>form</InlineCode>…) goes to the element, and the ref is the <InlineCode>&lt;fieldset&gt;</InlineCode>. Field takes no ref.
              </p>
            </PlatformOnly>
            <PlatformOnly platform="native">
              <p>Field and Fieldset take only the props above, and no ref.</p>
            </PlatformOnly>
          </Prose>
        </ArticleSubsection>
        <ArticleSubsection
          title="Platform differences"
          description={<>The same components and props on both platforms, except <InlineCode>id</InlineCode> and <InlineCode>disabled</InlineCode>. How they reach screen readers differs:</>}
        >
          <PlatformTable label="Field and Fieldset on React and on React Native" rows={platformRows} />
        </ArticleSubsection>
      </ArticleSection>

      <ArticleSection title="Accessibility">
        <Prose>
          <PlatformOnly platform="react" className="flex flex-col gap-3">
            <p>
              <strong>Label.</strong> For a control with one element (Input, Textarea, Checkbox, Switch, Select) the label is a{' '}
              <InlineCode>&lt;label for&gt;</InlineCode> pointing at the control&apos;s id, so clicking it focuses or toggles the control. Group controls
              (RadioGroup, SegmentedControl, QuantityStepper, Slider) are named with <InlineCode>aria-labelledby</InlineCode> instead.
            </p>
            <p>
              <strong>Hint and error.</strong> The message has its own id and the control&apos;s <InlineCode>aria-describedby</InlineCode> points at it, so it is
              read after the name. An error replaces the hint, sets <InlineCode>aria-invalid</InlineCode> on the control and has{' '}
              <InlineCode>role=&quot;alert&quot;</InlineCode>, so it is announced when it appears. Color is never the only sign: the message says what is wrong.
            </p>
            <p>
              <strong>Groups.</strong> Fieldset renders a <InlineCode>&lt;fieldset&gt;</InlineCode> and a <InlineCode>&lt;legend&gt;</InlineCode>: screen readers
              read the legend when focus enters the group. Its hint or error describes the fieldset.
            </p>
            <p>
              <strong>Required.</strong> Put <InlineCode>required</InlineCode> on the control: it is announced as required. With{' '}
              <InlineCode>noValidate</InlineCode> on the form, as in the validation example, your own messages replace the browser&apos;s.
            </p>
            <p>Every id is generated per Field, so a page can hold the same form twice.</p>
          </PlatformOnly>
          <PlatformOnly platform="native" className="flex flex-col gap-3">
            <p>
              The label becomes the control&apos;s <InlineCode>accessibilityLabel</InlineCode> and the hint or the error its{' '}
              <InlineCode>accessibilityHint</InlineCode>, read after the name. A RadioGroup takes the label as the group&apos;s name; a lone Checkbox takes it as
              its own.
            </p>
            <p>
              An error sets <InlineCode>aria-invalid</InlineCode> on the control and is a text with <InlineCode>accessibilityRole=&quot;alert&quot;</InlineCode>.
              The Fieldset legend is a header, so screen reader users can move between groups by headings; React Native has no grouping role to tie the
              controls to it.
            </p>
          </PlatformOnly>
        </Prose>
      </ArticleSection>

      <ArticleSection title="Related components">
        <RelatedComponents
          items={[
            { slug: 'input', label: 'Input', text: 'A single line of text.' },
            { slug: 'textarea', label: 'Textarea', text: 'Text that runs over several lines.' },
            { slug: 'checkbox', label: 'Checkbox', text: 'Options people tick, alone or in a Fieldset.' },
            { slug: 'radio-group', label: 'RadioGroup', text: 'One choice out of a few, named by a Field.' },
          ]}
        />
      </ArticleSection>
    </DocsArticle>
  );
}

/** How Field and Fieldset reach screen readers on each platform. */
const platformRows: [string, React.ReactNode, React.ReactNode][] = [
  ['Label', <span key="r">A <InlineCode>&lt;label for&gt;</InlineCode>, or <InlineCode>aria-labelledby</InlineCode> for groups</span>, <span key="n">The control&apos;s <InlineCode>accessibilityLabel</InlineCode></span>],
  ['Hint and error', <span key="r"><InlineCode>aria-describedby</InlineCode>; the error has <InlineCode>role=&quot;alert&quot;</InlineCode></span>, <span key="n">The control&apos;s <InlineCode>accessibilityHint</InlineCode>; the error is an alert</span>],
  ['Text props', 'Any node', 'Strings'],
  ['Control id', <span key="r"><InlineCode>id</InlineCode> on the Field</span>, '—'],
  ['Group', <span key="r"><InlineCode>&lt;fieldset&gt;</InlineCode> and <InlineCode>&lt;legend&gt;</InlineCode></span>, 'A View with a header'],
  ['Disable a group', <span key="r"><InlineCode>disabled</InlineCode> on the Fieldset</span>, 'Disable each control'],
];
