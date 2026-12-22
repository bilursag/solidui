import type { Metadata } from 'next';
import Link from 'next/link';
import { Checkbox, Fieldset } from '@bilursag/solidui-react';
import { pageMetadata } from '@/lib/seo';
import { findDocsPage } from '@/lib/docs-nav';
import { site } from '@/lib/site';
import { ArticleSection, ArticleSubsection, DocsArticle, InlineCode, Prose } from '@/components/docs/article';
import { CodeFrame } from '@/components/docs/code-frame';
import { ComponentMeta, Example, InstallBody, LegacyAnchors, PlatformTable, RelatedComponents } from '@/components/docs/component-page';
import { ControlledDemo, SelectAllDemo, TermsDemo } from '@/components/docs/examples/checkbox';
import { PlatformOnly } from '@/components/docs/platform-boot';
import { CheckboxPlayground } from '@/components/docs/playgrounds/checkbox';
import { PropsTable, type ApiProp } from '@/components/docs/props-table';

/*
 * /docs/checkbox (M1.7.2). Props and samples come from
 * packages/react/src/checkbox.tsx and packages/native/src/checkbox.tsx.
 */

const SLUG = 'checkbox';

export function generateMetadata(): Metadata {
  const { page } = findDocsPage(SLUG)!;
  return pageMetadata({ title: page.title ?? page.label, description: page.description, path: `/docs/${SLUG}` });
}

const source = {
  react: `${site.github}/blob/main/packages/react/src/checkbox.tsx`,
  native: `${site.github}/blob/main/packages/native/src/checkbox.tsx`,
};

// The search index reads these rows from this file: keep each on one line, `description` last.
const props: ApiProp[] = [
  { name: 'checked', type: "boolean | 'indeterminate'", description: "Controlled state (CheckedState). 'indeterminate' shows a dash; pressing it turns the box on. Pair it with onCheckedChange." },
  { name: 'defaultChecked', type: 'boolean', default: 'false', description: 'Starting state when uncontrolled.' },
  { name: 'onCheckedChange', type: '(checked: boolean) => void', description: "Called with the new state on every change, true or false, never 'indeterminate'." },
  { name: 'size', type: "'sm' | 'md'", default: "'md'", description: 'Box of 20 or 24 px.' },
  { name: 'invalid', type: 'boolean', description: 'Red border while unchecked. Inside a Field or a Fieldset with an error it turns on by itself.' },
  { name: 'disabled', type: 'boolean', default: 'false', description: 'Dimmed and does nothing when pressed. On React it also leaves the tab order and the form.' },
  { name: 'label', type: 'string', platforms: ['native'], description: 'Text beside the box: it names the checkbox and makes the whole row pressable.' },
  { name: 'description', type: 'string', platforms: ['native'], description: 'A smaller second line under the label, read as the accessibility hint.' },
  { name: 'haptics', type: 'boolean', default: 'true', platforms: ['native'], description: 'A selection tick on each change (expo-haptics).' },
  { name: 'className', type: 'string', description: "Classes for the box's wrapper on React (every other prop goes to the <input>); for the pressable row on React Native." },
  { name: 'style', type: 'StyleProp<ViewStyle>', platforms: ['native'], description: 'Outer layout of the row (margins, alignment).' },
];

const examples = {
  description: {
    react: `
import { Checkbox } from '@bilursag/solidui-react';

<div className="flex items-start gap-3">
  <Checkbox id="remember" aria-describedby="remember-hint" defaultChecked />
  <div className="flex flex-col gap-0.5">
    <label htmlFor="remember" className="font-medium">Remember me</label>
    <p id="remember-hint" className="text-caption text-ink-2">For 30 days on this device.</p>
  </div>
</div>`,
    native: `
import { Checkbox } from '@bilursag/solidui-native';

<Checkbox label="Remember me" description="For 30 days on this device." defaultChecked />`,
  },
  terms: {
    react: `
'use client';

import { useId, useState, type FormEvent } from 'react';
import { Button, Checkbox } from '@bilursag/solidui-react';

export function TermsForm({ onAccept }: { onAccept: () => void }) {
  const [accepted, setAccepted] = useState(false);
  const [error, setError] = useState<string>();
  const id = useId();

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!accepted) {
      setError('Accept the terms to continue.');
      return;
    }
    onAccept();
  };

  return (
    <form noValidate onSubmit={submit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <label className="flex items-center gap-3">
          <Checkbox
            name="terms"
            required
            checked={accepted}
            onCheckedChange={(on) => { setAccepted(on); if (on) setError(undefined); }}
            invalid={!!error}
            aria-describedby={error ? \`\${id}-error\` : undefined}
          />
          I accept the terms of service
        </label>
        {error && <p id={\`\${id}-error\`} role="alert" className="text-caption text-danger-ink">{error}</p>}
      </div>
      <Button type="submit" className="self-start">Continue</Button>
    </form>
  );
}`,
    native: `
import { useState } from 'react';
import { View } from 'react-native';
import { Button, Checkbox, Text } from '@bilursag/solidui-native';

export function TermsForm({ onAccept }: { onAccept: () => void }) {
  const [accepted, setAccepted] = useState(false);
  const [error, setError] = useState<string>();

  const submit = () => {
    if (!accepted) {
      setError('Accept the terms to continue.');
      return;
    }
    onAccept();
  };

  return (
    <View className="gap-4">
      <View className="gap-2">
        <Checkbox
          label="I accept the terms of service"
          checked={accepted}
          onCheckedChange={(on) => { setAccepted(on); if (on) setError(undefined); }}
          invalid={!!error}
        />
        {error ? <Text variant="caption" tone="danger" accessibilityRole="alert">{error}</Text> : null}
      </View>
      <Button onPress={submit}>Continue</Button>
    </View>
  );
}`,
  },
  multiple: {
    react: `
import { Checkbox, Fieldset } from '@bilursag/solidui-react';

<Fieldset legend="Interests" hint="Pick as many as you like.">
  <label className="flex items-center gap-3">
    <Checkbox name="interests" value="design" defaultChecked />
    Design
  </label>
  <label className="flex items-center gap-3">
    <Checkbox name="interests" value="engineering" />
    Engineering
  </label>
  <label className="flex items-center gap-3">
    <Checkbox name="interests" value="research" />
    Research
  </label>
</Fieldset>`,
    native: `
import { Checkbox, Fieldset } from '@bilursag/solidui-native';

<Fieldset legend="Interests" hint="Pick as many as you like.">
  <Checkbox label="Design" defaultChecked />
  <Checkbox label="Engineering" />
  <Checkbox label="Research" />
</Fieldset>`,
  },
  selectAll: {
    react: `
'use client';

import { useState } from 'react';
import { Checkbox, Fieldset, type CheckedState } from '@bilursag/solidui-react';

const toppings = ['Mushrooms', 'Olives', 'Peppers'];

export function Toppings() {
  const [picked, setPicked] = useState<string[]>(['Mushrooms']);
  const all: CheckedState = picked.length === toppings.length ? true : picked.length > 0 ? 'indeterminate' : false;
  return (
    <Fieldset legend="Toppings">
      <label className="flex items-center gap-3">
        <Checkbox checked={all} onCheckedChange={(on) => setPicked(on ? toppings : [])} />
        All toppings
      </label>
      <div className="flex flex-col gap-3 pl-9">
        {toppings.map((t) => (
          <label key={t} className="flex items-center gap-3">
            <Checkbox
              name="toppings"
              value={t}
              checked={picked.includes(t)}
              onCheckedChange={(on) => setPicked((p) => (on ? [...p, t] : p.filter((x) => x !== t)))}
            />
            {t}
          </label>
        ))}
      </div>
    </Fieldset>
  );
}`,
    native: `
import { useState } from 'react';
import { View } from 'react-native';
import { Checkbox, Fieldset, type CheckedState } from '@bilursag/solidui-native';

const toppings = ['Mushrooms', 'Olives', 'Peppers'];

export function Toppings() {
  const [picked, setPicked] = useState<string[]>(['Mushrooms']);
  const all: CheckedState = picked.length === toppings.length ? true : picked.length > 0 ? 'indeterminate' : false;
  return (
    <Fieldset legend="Toppings">
      <Checkbox label="All toppings" checked={all} onCheckedChange={(on) => setPicked(on ? toppings : [])} />
      <View className="gap-3 pl-9">
        {toppings.map((t) => (
          <Checkbox
            key={t}
            label={t}
            checked={picked.includes(t)}
            onCheckedChange={(on) => setPicked((p) => (on ? [...p, t] : p.filter((x) => x !== t)))}
          />
        ))}
      </View>
    </Fieldset>
  );
}`,
  },
  controlled: {
    react: `
'use client';

import { useState } from 'react';
import { Checkbox } from '@bilursag/solidui-react';

export function WeeklySummary() {
  const [on, setOn] = useState(false);
  return (
    <div className="flex flex-col gap-2">
      <label className="flex items-center gap-3">
        <Checkbox checked={on} onCheckedChange={setOn} />
        Send me a weekly summary
      </label>
      <p className="text-caption text-ink-2">{on ? 'A summary arrives every Monday.' : 'No summary.'}</p>
    </div>
  );
}`,
    native: `
import { useState } from 'react';
import { View } from 'react-native';
import { Checkbox, Text } from '@bilursag/solidui-native';

export function WeeklySummary() {
  const [on, setOn] = useState(false);
  return (
    <View className="gap-2">
      <Checkbox label="Send me a weekly summary" checked={on} onCheckedChange={setOn} />
      <Text variant="caption" tone="ink-2">{on ? 'A summary arrives every Monday.' : 'No summary.'}</Text>
    </View>
  );
}`,
  },
};

const checkedState = {
  react: `
import type { CheckedState } from '@bilursag/solidui-react';

// type CheckedState = boolean | 'indeterminate';`,
  native: `
import type { CheckedState } from '@bilursag/solidui-native';

// type CheckedState = boolean | 'indeterminate';`,
};

const usage = {
  react: `
import { Checkbox } from '@bilursag/solidui-react';

export function RememberMe() {
  return (
    <label className="flex items-center gap-3">
      <Checkbox name="remember" defaultChecked />
      Remember me
    </label>
  );
}`,
  native: `
import { Checkbox } from '@bilursag/solidui-native';

export function RememberMe() {
  return <Checkbox label="Remember me" defaultChecked />;
}`,
};

const wide = '[&>*]:w-full [&>*]:max-w-sm';
const link = 'font-medium text-ink underline underline-offset-4';
const option = 'flex items-center gap-3 text-body font-medium text-ink';

export default function CheckboxPage() {
  return (
    <DocsArticle
      slug={SLUG}
      platforms
      description="A box people tick to turn one option on or off: alone, to accept terms or remember a device, or in a list where any number can be on. The choice counts when the form is sent; for a setting that applies at once, use Switch."
      meta={<ComponentMeta source={source} />}
    >
      <div className="pt-8">
        <CheckboxPlayground />
      </div>

      <ArticleSection title="Installation" className="mt-2">
        <InstallBody />
      </ArticleSection>

      <ArticleSection title="Usage">
        <PlatformOnly platform="react" className="flex flex-col gap-3">
          <Prose>
            <p>
              It is a real <InlineCode>&lt;input type=&quot;checkbox&quot;&gt;</InlineCode>, styled. Wrap it and its text in a{' '}
              <InlineCode>&lt;label&gt;</InlineCode> so the text toggles it too; <InlineCode>name</InlineCode> and <InlineCode>value</InlineCode> send it with
              its form when it is on.
            </p>
          </Prose>
          <CodeFrame code={usage.react} title="remember-me.tsx" />
        </PlatformOnly>
        <PlatformOnly platform="native" className="flex flex-col gap-3">
          <Prose>
            <p>
              React Native has no <InlineCode>&lt;label&gt;</InlineCode>, so the checkbox takes its own: with <InlineCode>label</InlineCode> the whole row is
              pressable and the text is its name.
            </p>
          </Prose>
          <CodeFrame code={usage.native} title="remember-me.tsx" />
        </PlatformOnly>
      </ArticleSection>

      <ArticleSection title="Examples">
        <Example
          title="With a description"
          description={
            <>
              <PlatformOnly platform="react" as="span">Keep the label short and put the detail under it, linked with <InlineCode>aria-describedby</InlineCode>: the label stays the name and the detail is read after it.</PlatformOnly>
              <PlatformOnly platform="native" as="span"><InlineCode>description</InlineCode> adds a smaller line under the label, read after it as the hint.</PlatformOnly>
            </>
          }
          react={examples.description.react}
          native={examples.description.native}
          preview={
            <div className="flex items-start gap-3">
              <Checkbox id="checkbox-example-remember" aria-describedby="checkbox-example-remember-hint" defaultChecked />
              <div className="flex flex-col gap-0.5">
                <label htmlFor="checkbox-example-remember" className="text-body font-medium text-ink">Remember me</label>
                <p id="checkbox-example-remember-hint" className="text-caption font-medium text-ink-2">For 30 days on this device.</p>
              </div>
            </div>
          }
        />
        <Example
          title="Terms acceptance"
          description={
            <>
              A box that must be ticked to go on. Check it when the form is sent, mark it <InlineCode>invalid</InlineCode> and say what to do; the message
              goes away once the box is ticked.<PlatformOnly platform="react" as="span"> Press Continue without ticking it.</PlatformOnly>
            </>
          }
          react={examples.terms.react}
          native={examples.terms.native}
          className={wide}
          preview={<TermsDemo />}
        />
        <Example
          title="Multiple selection"
          description={
            <>
              A list where any number can be on, under a <Link href="/docs/field#fieldset" className={link}>Fieldset</Link> legend.
              <PlatformOnly platform="react" as="span"> Boxes that share a <InlineCode>name</InlineCode> send one value each when they are on.</PlatformOnly>
            </>
          }
          react={examples.multiple.react}
          native={examples.multiple.native}
          className={wide}
          preview={
            <Fieldset legend="Interests" hint="Pick as many as you like.">
              <label className={option}><Checkbox name="interests" value="design" defaultChecked />Design</label>
              <label className={option}><Checkbox name="interests" value="engineering" />Engineering</label>
              <label className={option}><Checkbox name="interests" value="research" />Research</label>
            </Fieldset>
          }
        />
        <Example
          title="Select all"
          description={
            <>
              The first box follows the others: on when all are, off when none are, and <InlineCode>&apos;indeterminate&apos;</InlineCode> in between.
              Pressing it while indeterminate turns everything on; pressing it again turns everything off.
            </>
          }
          react={examples.selectAll.react}
          native={examples.selectAll.native}
          className={wide}
          preview={<SelectAllDemo />}
        />
        <Example
          title="Controlled"
          description={<>Keep the state yourself with <InlineCode>checked</InlineCode> and <InlineCode>onCheckedChange</InlineCode> when something else on the screen depends on it.</>}
          react={examples.controlled.react}
          native={examples.controlled.native}
          preview={<ControlledDemo />}
        />
      </ArticleSection>

      <ArticleSection title="API reference">
        <PropsTable page={SLUG} rows={props} caption="Checkbox props" />
        <Prose>
          <PlatformOnly platform="react">
            <p>
              <LegacyAnchors ids={['checkbox-prop-name-value-required']} />
              Every other <InlineCode>&lt;input&gt;</InlineCode> attribute (<InlineCode>name</InlineCode>, <InlineCode>value</InlineCode>,{' '}
              <InlineCode>required</InlineCode>, <InlineCode>id</InlineCode>, <InlineCode>aria-*</InlineCode>…) goes to the input, and the ref is the{' '}
              <InlineCode>&lt;input&gt;</InlineCode>.
            </p>
          </PlatformOnly>
          <PlatformOnly platform="native">
            <p>
              Every other Pressable prop (<InlineCode>accessibilityLabel</InlineCode>, <InlineCode>testID</InlineCode>…) goes to the row. It takes no ref.
            </p>
          </PlatformOnly>
        </Prose>
        <ArticleSubsection
          title="Controlled and uncontrolled"
          description={
            <>
              Uncontrolled, the checkbox keeps its own state from <InlineCode>defaultChecked</InlineCode>. Controlled, <InlineCode>checked</InlineCode> decides
              and <InlineCode>onCheckedChange</InlineCode> reports each press. Only a controlled checkbox can be indeterminate, which is why{' '}
              <InlineCode>checked</InlineCode> takes a <InlineCode>CheckedState</InlineCode>:
            </>
          }
        >
          <PlatformOnly platform="react"><CodeFrame code={checkedState.react} title="CheckedState" /></PlatformOnly>
          <PlatformOnly platform="native"><CodeFrame code={checkedState.native} title="CheckedState" /></PlatformOnly>
        </ArticleSubsection>
        <ArticleSubsection
          title="Platform differences"
          description={<>Both share the name and the <InlineCode>checked</InlineCode>, <InlineCode>defaultChecked</InlineCode>, <InlineCode>onCheckedChange</InlineCode>, <InlineCode>size</InlineCode>, <InlineCode>invalid</InlineCode> and <InlineCode>disabled</InlineCode> props. These differ:</>}
        >
          <PlatformTable label="Checkbox on React and on React Native" rows={platformRows} />
        </ArticleSubsection>
      </ArticleSection>

      <ArticleSection title="Accessibility">
        <Prose>
          <PlatformOnly platform="react" className="flex flex-col gap-3">
            <p>
              A native checkbox: Tab reaches it, Space toggles it, and clicking its <InlineCode>&lt;label&gt;</InlineCode> toggles it too. It needs a name: a
              label around it or pointing at it, a Field&apos;s label, or an <InlineCode>aria-label</InlineCode>.
            </p>
            <p>
              <InlineCode>&apos;indeterminate&apos;</InlineCode> sets the input&apos;s <InlineCode>indeterminate</InlineCode> property, which screen readers
              announce as mixed or partially checked. <InlineCode>invalid</InlineCode> sets <InlineCode>aria-invalid</InlineCode>; pair it with a message in
              text, as in the terms example, since a red border alone says nothing to many people.
            </p>
            <p>
              Keyboard focus shows a 2 px ring in the focus color. Disabled boxes leave the tab order. With reduced motion on, the tick and the press
              happen at once.
            </p>
          </PlatformOnly>
          <PlatformOnly platform="native" className="flex flex-col gap-3">
            <p>
              A Pressable with the checkbox role and <InlineCode>aria-checked</InlineCode> true, false or <InlineCode>&apos;mixed&apos;</InlineCode>. The{' '}
              <InlineCode>label</InlineCode> is its name and the <InlineCode>description</InlineCode> its hint; without a label, set{' '}
              <InlineCode>accessibilityLabel</InlineCode>. Inside a Field it takes the Field&apos;s label and hint.
            </p>
            <p>
              Without a label the box grows its touch target to 44 px with <InlineCode>hitSlop</InlineCode>; with one, the whole row is the target. Disabled
              sets <InlineCode>aria-disabled</InlineCode>; <InlineCode>invalid</InlineCode> sets <InlineCode>aria-invalid</InlineCode>.
            </p>
          </PlatformOnly>
        </Prose>
      </ArticleSection>

      <ArticleSection title="Related components">
        <RelatedComponents
          items={[
            { slug: 'switch', label: 'Switch', text: 'On or off, applied at once.' },
            { slug: 'radio-group', label: 'RadioGroup', text: 'One choice out of a few.' },
            { slug: 'field', label: 'Fieldset', text: 'A legend for a list of checkboxes.' },
            { slug: 'toggle', label: 'Toggle', text: 'A button that stays pressed.' },
          ]}
        />
      </ArticleSection>
    </DocsArticle>
  );
}

/** What changes between the two Checkboxes, side by side. */
const platformRows: [string, React.ReactNode, React.ReactNode][] = [
  ['Element', <InlineCode key="r">&lt;input type=&quot;checkbox&quot;&gt;</InlineCode>, <span key="n">A <InlineCode>Pressable</InlineCode> with the checkbox role</span>],
  ['Text beside the box', <span key="r">Your own <InlineCode>&lt;label&gt;</InlineCode></span>, <span key="n"><InlineCode>label</InlineCode> and <InlineCode>description</InlineCode></span>],
  ['Forms', <span key="r"><InlineCode>name</InlineCode> and <InlineCode>value</InlineCode>, sent when on</span>, '—'],
  ['Name without text', <InlineCode key="r">aria-label</InlineCode>, <InlineCode key="n">accessibilityLabel</InlineCode>],
  ['Touch target', 'The box, or the label around it', '44 px, or the whole row with a label'],
  ['Haptics', '—', <span key="n"><InlineCode>haptics</InlineCode> (on by default)</span>],
  ['Ref', <InlineCode key="r">HTMLInputElement</InlineCode>, '—'],
];
