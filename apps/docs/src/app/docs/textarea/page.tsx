import type { Metadata } from 'next';
import Link from 'next/link';
import { Field, Textarea } from '@bilursag/solidui-react';
import { pageMetadata } from '@/lib/seo';
import { findDocsPage } from '@/lib/docs-nav';
import { site } from '@/lib/site';
import { ArticleSection, ArticleSubsection, DocsArticle, InlineCode, Prose } from '@/components/docs/article';
import { CodeFrame } from '@/components/docs/code-frame';
import { ComponentMeta, Example, InstallBody, PlatformTable, RelatedComponents } from '@/components/docs/component-page';
import { CharacterCountDemo, FeedbackDemo } from '@/components/docs/examples/textarea';
import { PlatformOnly } from '@/components/docs/platform-boot';
import { TextareaPlayground } from '@/components/docs/playgrounds/textarea';
import { PropsTable, type ApiProp } from '@/components/docs/props-table';

/*
 * /docs/textarea (M1.7.2). Props and samples come from
 * packages/react/src/textarea.tsx and packages/native/src/textarea.tsx.
 * Labels and messages are Field's (/docs/field).
 */

const SLUG = 'textarea';

export function generateMetadata(): Metadata {
  const { page } = findDocsPage(SLUG)!;
  return pageMetadata({ title: page.title ?? page.label, description: page.description, path: `/docs/${SLUG}` });
}

const source = {
  react: `${site.github}/blob/main/packages/react/src/textarea.tsx`,
  native: `${site.github}/blob/main/packages/native/src/textarea.tsx`,
};

// The search index reads these rows from this file: keep each on one line, `description` last.
const props: ApiProp[] = [
  { name: 'rows', type: 'number', default: '3', description: 'Height in lines. With autoResize, and always on React Native, the height it starts from.' },
  { name: 'autoResize', type: 'boolean', default: 'false', platforms: ['react'], description: 'Grows with its text up to maxRows (CSS field-sizing) and hides the resize handle. Browsers without field-sizing keep the rows height and the handle.' },
  { name: 'maxRows', type: 'number', description: 'The most lines it grows to before it scrolls. On React it needs autoResize; on React Native it always applies. Unlimited when left out.' },
  { name: 'invalid', type: 'boolean', description: 'Red ring and aria-invalid. Inside a Field with an error it turns on by itself; false keeps it off.' },
  { name: 'disabled', type: 'boolean', default: 'false', platforms: ['react'], description: 'Dimmed and out of the tab order; forms skip its value.' },
  { name: 'editable', type: 'boolean', default: 'true', platforms: ['native'], description: 'false turns editing off and dims the field: the way to show it disabled.' },
  { name: 'readOnly', type: 'boolean', default: 'false', description: 'Can be focused, selected and copied, not edited, and is not dimmed.' },
  { name: 'className', type: 'string', description: 'Classes for the field itself: the <textarea> on React, the TextInput on React Native.' },
];

const examples = {
  label: {
    react: `
import { Field, Textarea } from '@bilursag/solidui-react';

<Field label="Delivery notes" hint="Anything the courier should know." optional>
  <Textarea name="notes" placeholder="Leave it with the doorman." />
</Field>`,
    native: `
import { Field, Textarea } from '@bilursag/solidui-native';

<Field label="Delivery notes" hint="Anything the courier should know." optional>
  <Textarea placeholder="Leave it with the doorman." />
</Field>`,
  },
  grow: {
    react: `
import { Textarea } from '@bilursag/solidui-react';

<Textarea autoResize rows={2} maxRows={6} placeholder="Type, and it grows with the text…" aria-label="Message" />`,
    native: `
import { Textarea } from '@bilursag/solidui-native';

<Textarea rows={2} maxRows={6} placeholder="Type, and it grows with the text…" accessibilityLabel="Message" />`,
  },
  count: {
    react: `
'use client';

import { useState } from 'react';
import { Field, Textarea } from '@bilursag/solidui-react';

const MAX = 280;

export function Bio() {
  const [bio, setBio] = useState('');
  return (
    <Field label="Bio" hint={\`\${bio.length} / \${MAX} characters\`}>
      <Textarea value={bio} onChange={(e) => setBio(e.target.value)} maxLength={MAX} autoResize rows={3} maxRows={8} />
    </Field>
  );
}`,
    native: `
import { useState } from 'react';
import { Field, Textarea } from '@bilursag/solidui-native';

const MAX = 280;

export function Bio() {
  const [bio, setBio] = useState('');
  return (
    <Field label="Bio" hint={\`\${bio.length} / \${MAX} characters\`}>
      <Textarea value={bio} onChangeText={setBio} maxLength={MAX} rows={3} maxRows={8} />
    </Field>
  );
}`,
  },
  error: {
    react: `
import { Field, Textarea } from '@bilursag/solidui-react';

<Field label="What went wrong?" error="Tell us what happened so we can help.">
  <Textarea name="issue" rows={2} />
</Field>`,
    native: `
import { Field, Textarea } from '@bilursag/solidui-native';

<Field label="What went wrong?" error="Tell us what happened so we can help.">
  <Textarea rows={2} />
</Field>`,
  },
  feedback: {
    react: `
'use client';

import { useState, type FormEvent } from 'react';
import { Button, Checkbox, Field, Textarea } from '@bilursag/solidui-react';

type Feedback = { message: string; contact: boolean };

export function FeedbackForm({ onSend }: { onSend: (feedback: Feedback) => void }) {
  const [message, setMessage] = useState('');
  const [contact, setContact] = useState(false);
  const [error, setError] = useState<string>();

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (message.trim().length < 10) {
      setError('Tell us a little more: at least 10 characters.');
      return;
    }
    setError(undefined);
    onSend({ message: message.trim(), contact });
    setMessage('');
    setContact(false);
  };

  return (
    <form noValidate onSubmit={submit} className="flex flex-col gap-4">
      <Field label="What could we do better?" error={error}>
        <Textarea name="message" value={message} onChange={(e) => setMessage(e.target.value)} autoResize rows={3} maxRows={8} />
      </Field>
      <label className="flex items-center gap-3">
        <Checkbox name="contact" checked={contact} onCheckedChange={setContact} />
        You can email me about this
      </label>
      <Button type="submit" className="self-start">Send feedback</Button>
    </form>
  );
}`,
    native: `
import { useState } from 'react';
import { View } from 'react-native';
import { Button, Checkbox, Field, Textarea } from '@bilursag/solidui-native';

type Feedback = { message: string; contact: boolean };

export function FeedbackForm({ onSend }: { onSend: (feedback: Feedback) => void }) {
  const [message, setMessage] = useState('');
  const [contact, setContact] = useState(false);
  const [error, setError] = useState<string>();

  const submit = () => {
    if (message.trim().length < 10) {
      setError('Tell us a little more: at least 10 characters.');
      return;
    }
    setError(undefined);
    onSend({ message: message.trim(), contact });
    setMessage('');
    setContact(false);
  };

  return (
    <View className="gap-4">
      <Field label="What could we do better?" error={error}>
        <Textarea value={message} onChangeText={setMessage} rows={3} maxRows={8} />
      </Field>
      <Checkbox label="You can email me about this" checked={contact} onCheckedChange={setContact} />
      <Button onPress={submit}>Send feedback</Button>
    </View>
  );
}`,
  },
};

const usage = {
  react: `
import { Field, Textarea } from '@bilursag/solidui-react';

export function CommentField() {
  return (
    <Field label="Comment">
      <Textarea name="comment" autoResize maxRows={8} />
    </Field>
  );
}`,
  native: `
import { Field, Textarea } from '@bilursag/solidui-native';

export function CommentField() {
  return (
    <Field label="Comment">
      <Textarea maxRows={8} />
    </Field>
  );
}`,
};

const wide = '[&>*]:w-full [&>*]:max-w-md';
const link = 'font-medium text-ink underline underline-offset-4';

export default function TextareaPage() {
  return (
    <DocsArticle
      slug={SLUG}
      platforms
      description="Text that runs over several lines: a comment, a message, delivery notes. It looks like Input, starts three lines tall and can grow with its text up to a limit. For a single line, use Input."
      meta={<ComponentMeta source={source} />}
    >
      <div className="pt-8">
        <TextareaPlayground />
      </div>

      <ArticleSection title="Installation" className="mt-2">
        <InstallBody />
      </ArticleSection>

      <ArticleSection title="Usage">
        <PlatformOnly platform="react" className="flex flex-col gap-3">
          <Prose>
            <p>
              Use it like a <InlineCode>&lt;textarea&gt;</InlineCode>: <InlineCode>name</InlineCode>, <InlineCode>value</InlineCode>,{' '}
              <InlineCode>onChange</InlineCode>, <InlineCode>maxLength</InlineCode> and the other attributes pass through, and the ref is the element. It can
              be resized by hand, up and down, unless it grows by itself with <InlineCode>autoResize</InlineCode>.
            </p>
          </Prose>
          <CodeFrame code={usage.react} title="comment-field.tsx" />
        </PlatformOnly>
        <PlatformOnly platform="native" className="flex flex-col gap-3">
          <Prose>
            <p>
              It is a multiline <InlineCode>TextInput</InlineCode>: read the text with <InlineCode>onChangeText</InlineCode>. It grows with its text from{' '}
              <InlineCode>rows</InlineCode> lines to <InlineCode>maxRows</InlineCode>, then scrolls; the text starts at the top on Android too.
            </p>
          </Prose>
          <CodeFrame code={usage.native} title="comment-field.tsx" />
        </PlatformOnly>
      </ArticleSection>

      <ArticleSection title="Examples">
        <Example
          title="With a label"
          description={<>A <Link href="/docs/field" className={link}>Field</Link> gives it a label and a hint, wired for screen readers, as for any control.</>}
          react={examples.label.react}
          native={examples.label.native}
          className={wide}
          preview={
            <Field label="Delivery notes" hint="Anything the courier should know." optional>
              <Textarea name="notes" placeholder="Leave it with the doorman." />
            </Field>
          }
        />
        <Example
          title="Auto-resize"
          description={
            <>
              <PlatformOnly platform="react" as="span"><InlineCode>autoResize</InlineCode> grows the field from <InlineCode>rows</InlineCode> to <InlineCode>maxRows</InlineCode> lines as people type, then it scrolls.</PlatformOnly>
              <PlatformOnly platform="native" as="span">React Native&apos;s Textarea always grows: set where it starts with <InlineCode>rows</InlineCode> and where it stops with <InlineCode>maxRows</InlineCode>.</PlatformOnly>
            </>
          }
          react={examples.grow.react}
          native={examples.grow.native}
          className={wide}
          preview={<Textarea autoResize rows={2} maxRows={6} placeholder="Type, and it grows with the text…" aria-label="Message" />}
        />
        <Example
          title="Character count"
          description={
            <>
              Textarea has no counter of its own: keep the text in state, count it in the Field&apos;s hint and stop it with <InlineCode>maxLength</InlineCode>.
              The hint is the field&apos;s description, so screen readers hear the count when they reach the field.
            </>
          }
          react={examples.count.react}
          native={examples.count.native}
          className={wide}
          preview={<CharacterCountDemo />}
        />
        <Example
          title="Validation"
          description="An error on the Field replaces the hint, turns the ring red and is announced."
          react={examples.error.react}
          native={examples.error.native}
          className={wide}
          preview={
            <Field label="What went wrong?" error="Tell us what happened so we can help.">
              <Textarea name="issue" rows={2} />
            </Field>
          }
        />
        <Example
          title="Feedback form"
          description={
            <>
              A Textarea, a Checkbox and a Button in a form that checks the message when it is sent and clears itself once it passes.
              <PlatformOnly platform="react" as="span"> Send it empty to see the error.</PlatformOnly>
            </>
          }
          react={examples.feedback.react}
          native={examples.feedback.native}
          className={wide}
          preview={<FeedbackDemo />}
        />
      </ArticleSection>

      <ArticleSection title="API reference">
        <PropsTable page={SLUG} rows={props} caption="Textarea props" />
        <Prose>
          <PlatformOnly platform="react">
            <p>
              Every other <InlineCode>&lt;textarea&gt;</InlineCode> attribute (<InlineCode>value</InlineCode>, <InlineCode>onChange</InlineCode>,{' '}
              <InlineCode>maxLength</InlineCode>, <InlineCode>aria-*</InlineCode>…) goes to the element, and the ref is the{' '}
              <InlineCode>&lt;textarea&gt;</InlineCode>.
            </p>
          </PlatformOnly>
          <PlatformOnly platform="native">
            <p>
              Every other TextInput prop (<InlineCode>value</InlineCode>, <InlineCode>onChangeText</InlineCode>, <InlineCode>maxLength</InlineCode>…) goes to
              the TextInput, except <InlineCode>multiline</InlineCode>, which is always on. The ref is the TextInput (<InlineCode>InputRef</InlineCode>).
            </p>
          </PlatformOnly>
        </Prose>
        <ArticleSubsection
          title="Platform differences"
          description={<>Both share the name and the <InlineCode>rows</InlineCode>, <InlineCode>maxRows</InlineCode>, <InlineCode>invalid</InlineCode> and <InlineCode>readOnly</InlineCode> props. These differ:</>}
        >
          <PlatformTable label="Textarea on React and on React Native" rows={platformRows} />
        </ArticleSubsection>
      </ArticleSection>

      <ArticleSection title="Accessibility">
        <Prose>
          <PlatformOnly platform="react" className="flex flex-col gap-3">
            <p>
              It is a native <InlineCode>&lt;textarea&gt;</InlineCode>: Enter adds a line rather than sending the form, and Tab moves on. It needs a name: a
              Field&apos;s label, a <InlineCode>&lt;label htmlFor&gt;</InlineCode> or an <InlineCode>aria-label</InlineCode>.
            </p>
            <p>
              Inside a Field it is described by the hint or the error and marked <InlineCode>aria-invalid</InlineCode> while there is an error. Focus draws a
              2 px ring in the focus color; disabled fields leave the tab order, read-only ones stay in it.
            </p>
            <p>A counter in the hint is read when the field is reached, not on every key; if people need to hear the limit coming, announce it near the end.</p>
          </PlatformOnly>
          <PlatformOnly platform="native" className="flex flex-col gap-3">
            <p>
              Inside a Field the label becomes its <InlineCode>accessibilityLabel</InlineCode> and the hint or error its{' '}
              <InlineCode>accessibilityHint</InlineCode>. Outside one, set <InlineCode>accessibilityLabel</InlineCode>.
            </p>
            <p>An error sets <InlineCode>aria-invalid</InlineCode> and a red border; focus shows a border in the focus color.</p>
          </PlatformOnly>
        </Prose>
      </ArticleSection>

      <ArticleSection title="Related components">
        <RelatedComponents
          items={[
            { slug: 'input', label: 'Input', text: 'A single line of text.' },
            { slug: 'field', label: 'Field', text: 'Label, hint and error for any control.' },
            { slug: 'tag-input', label: 'TagInput', text: 'Turns what is typed into tags.' },
          ]}
        />
      </ArticleSection>
    </DocsArticle>
  );
}

/** What changes between the two Textareas, side by side. */
const platformRows: [string, React.ReactNode, React.ReactNode][] = [
  ['Element', <InlineCode key="r">&lt;textarea&gt;</InlineCode>, <span key="n">A multiline <InlineCode>TextInput</InlineCode></span>],
  ['Reading the text', <span key="r"><InlineCode>onChange</InlineCode> (the event)</span>, <span key="n"><InlineCode>onChangeText</InlineCode> (the text)</span>],
  ['Growing with the text', <span key="r">With <InlineCode>autoResize</InlineCode>, up to <InlineCode>maxRows</InlineCode></span>, <span key="n">Always, up to <InlineCode>maxRows</InlineCode></span>],
  ['Resizing by hand', 'A vertical handle, unless autoResize', '—'],
  ['Disabled', <InlineCode key="r">disabled</InlineCode>, <InlineCode key="n">editable={'{false}'}</InlineCode>],
  ['Name without a Field', <InlineCode key="r">aria-label</InlineCode>, <InlineCode key="n">accessibilityLabel</InlineCode>],
  ['Ref', <InlineCode key="r">HTMLTextAreaElement</InlineCode>, <span key="n"><InlineCode>TextInput</InlineCode> (<InlineCode>InputRef</InlineCode>)</span>],
];
