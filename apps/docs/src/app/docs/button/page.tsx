import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Plus, Share2, ShoppingBag, Trash2 } from 'lucide-react';
import { Button } from '@bilursag/solidui-react';
import { pageMetadata } from '@/lib/seo';
import { findDocsPage } from '@/lib/docs-nav';
import { site } from '@/lib/site';
import { ArticleSection, ArticleSubsection, DocsArticle, InlineCode, Prose } from '@/components/docs/article';
import { CodeFrame } from '@/components/docs/code-frame';
import { ComponentMeta, Example, InstallBody, PlatformTable, RelatedComponents } from '@/components/docs/component-page';
import { ExampleFrame } from '@/components/docs/component-preview';
import { PlatformOnly } from '@/components/docs/platform-boot';
import { ButtonPlayground } from '@/components/docs/playgrounds/button';
import { PropsTable, type ApiProp } from '@/components/docs/props-table';

/*
 * /docs/button: the reference layout for component pages (M1.7.1). The props
 * below are the page's only list of them: the table renders them and the ⌘K
 * search reads them from this file (scripts/search-index.mjs). Every snippet
 * uses props the two Button components really have (packages/react/src/button.tsx,
 * packages/native/src/button.tsx).
 */

const SLUG = 'button';

export function generateMetadata(): Metadata {
  const { page } = findDocsPage(SLUG)!;
  return pageMetadata({ title: page.title ?? page.label, description: page.description, path: `/docs/${SLUG}` });
}

const source = {
  react: `${site.github}/blob/main/packages/react/src/button.tsx`,
  native: `${site.github}/blob/main/packages/native/src/button.tsx`,
};

// The search index reads these rows from this file: keep each on one line, `description` last.
const props: ApiProp[] = [
  { name: 'variant', type: "'primary' | 'secondary' | 'surface' | 'tinted' | 'ghost' | 'destructive' | 'link'", default: "'primary'", description: 'Visual style. One primary action per view; tinted (brand tint and brand ink) is a softer brand action.' },
  { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'icon' | 'icon-sm'", default: "'md'", description: 'Control height. icon and icon-sm are icon-only (round, or square with shape="rounded") and need an accessible name.' },
  { name: 'shape', type: "'pill' | 'rounded'", default: "'pill'", description: 'pill: fully round ends. rounded: corners of 10 px (xs, sm, icon-sm) or 16 px (md, lg, icon).' },
  { name: 'block', type: 'boolean', default: 'false', description: 'Takes the full available width.' },
  { name: 'loading', type: 'boolean', default: 'false', description: 'Spinner, disabled and aria-busy, without changing the width. The label fades out as the spinner grows in.' },
  { name: 'disabled', type: 'boolean', default: 'false', description: 'Cannot be pressed and is dimmed. Also set while loading.' },
  { name: 'children', type: 'ReactNode', description: 'The label. On React, icons go in children too; on React Native, text is wrapped in Text and icons go in leftIcon, rightIcon or icon.' },
  { name: 'asChild', type: 'boolean', default: 'false', platforms: ['react'], description: 'Applies the styles to the child (a router <Link>, for instance) instead of rendering a <button>.' },
  { name: 'onPress', type: '(event: GestureResponderEvent) => void', platforms: ['native'], description: 'From Pressable: runs on a tap. Not called while disabled or loading.' },
  { name: 'leftIcon', type: 'IconComponent', platforms: ['native'], description: 'An icon component before the label. It receives size and color (phosphor-react-native, lucide-react-native…).' },
  { name: 'rightIcon', type: 'IconComponent', platforms: ['native'], description: 'An icon component after the label.' },
  { name: 'icon', type: 'IconComponent', platforms: ['native'], description: 'The only content of an icon-only button (size="icon" or "icon-sm"). Give it an accessibilityLabel.' },
  { name: 'haptics', type: 'boolean', default: 'true', platforms: ['native'], description: 'A light haptic tap on press (expo-haptics).' },
  { name: 'className', type: 'string', platforms: ['native'], description: 'NativeWind classes for the button itself.' },
  { name: 'style', type: 'StyleProp<ViewStyle>', platforms: ['native'], description: 'Outer layout of the button (margins, flex, width). Not the Pressable function form.' },
];

const examples = {
  variants: {
    react: `
import { Trash2 } from 'lucide-react';
import { Button } from '@bilursag/solidui-react';

<>
  <Button>Primary</Button>
  <Button variant="secondary">Secondary</Button>
  <Button variant="surface">Surface</Button>
  <Button variant="tinted">Tinted</Button>
  <Button variant="ghost">Ghost</Button>
  <Button variant="destructive"><Trash2 /> Delete</Button>
  <Button variant="link">Link</Button>
</>`,
    native: `
import { Trash } from 'phosphor-react-native';
import { Button } from '@bilursag/solidui-native';

<>
  <Button>Primary</Button>
  <Button variant="secondary">Secondary</Button>
  <Button variant="surface">Surface</Button>
  <Button variant="tinted">Tinted</Button>
  <Button variant="ghost">Ghost</Button>
  <Button variant="destructive" leftIcon={Trash}>Delete</Button>
  <Button variant="link">Link</Button>
</>`,
  },
  sizes: {
    react: `
import { Button } from '@bilursag/solidui-react';

<>
  <Button size="xs">Extra small</Button>
  <Button size="sm">Small</Button>
  <Button size="md">Medium</Button>
  <Button size="lg">Large</Button>
</>`,
    native: `
import { Button } from '@bilursag/solidui-native';

<>
  <Button size="xs">Extra small</Button>
  <Button size="sm">Small</Button>
  <Button size="md">Medium</Button>
  <Button size="lg">Large</Button>
</>`,
  },
  shape: {
    react: `
import { Plus } from 'lucide-react';
import { Button } from '@bilursag/solidui-react';

<>
  <Button shape="rounded">Continue</Button>
  <Button shape="rounded" size="sm" variant="tinted">Share</Button>
  <Button shape="rounded" size="icon" aria-label="Add"><Plus /></Button>
</>`,
    native: `
import { Plus } from 'phosphor-react-native';
import { Button } from '@bilursag/solidui-native';

<>
  <Button shape="rounded">Continue</Button>
  <Button shape="rounded" size="sm" variant="tinted">Share</Button>
  <Button shape="rounded" size="icon" icon={Plus} accessibilityLabel="Add" />
</>`,
  },
  icons: {
    react: `
import { ArrowRight, Share2, ShoppingBag } from 'lucide-react';
import { Button } from '@bilursag/solidui-react';

<>
  <Button><ShoppingBag /> Add to bag</Button>
  <Button variant="secondary">Next <ArrowRight /></Button>
  <Button size="icon" variant="secondary" aria-label="Share"><Share2 /></Button>
</>`,
    native: `
import { ArrowRight, ShareNetwork, ShoppingBag } from 'phosphor-react-native';
import { Button } from '@bilursag/solidui-native';

<>
  <Button leftIcon={ShoppingBag}>Add to bag</Button>
  <Button variant="secondary" rightIcon={ArrowRight}>Next</Button>
  <Button size="icon" variant="secondary" icon={ShareNetwork} accessibilityLabel="Share" />
</>`,
  },
  loading: {
    react: `
import { Button } from '@bilursag/solidui-react';

<>
  <Button loading>Paying</Button>
  <Button variant="secondary" loading>Saving</Button>
</>`,
    native: `
import { Button } from '@bilursag/solidui-native';

<>
  <Button loading>Paying</Button>
  <Button variant="secondary" loading>Saving</Button>
</>`,
  },
  disabled: {
    react: `
import { Button } from '@bilursag/solidui-react';

<>
  <Button disabled>Continue</Button>
  <Button variant="surface" disabled>Continue</Button>
</>`,
    native: `
import { Button } from '@bilursag/solidui-native';

<>
  <Button disabled>Continue</Button>
  <Button variant="surface" disabled>Continue</Button>
</>`,
  },
  block: {
    react: `
import { ShoppingBag } from 'lucide-react';
import { Button } from '@bilursag/solidui-react';

<Button block size="lg">
  <ShoppingBag /> Checkout
</Button>`,
    native: `
import { ShoppingBag } from 'phosphor-react-native';
import { Button } from '@bilursag/solidui-native';

<Button block size="lg" leftIcon={ShoppingBag}>
  Checkout
</Button>`,
  },
  asChild: `
import Link from 'next/link';
import { Button } from '@bilursag/solidui-react';

<Button asChild variant="surface">
  <Link href="/docs">Open the docs</Link>
</Button>`,
  haptics: `
import { Button } from '@bilursag/solidui-native';

<Button variant="ghost" haptics={false}>
  Skip
</Button>`,
};

const usage = {
  react: `
import { Button } from '@bilursag/solidui-react';

export function SaveButton({ onSave }: { onSave: () => void }) {
  return <Button onClick={onSave}>Save changes</Button>;
}`,
  native: `
import { Button } from '@bilursag/solidui-native';

export function SaveButton({ onSave }: { onSave: () => void }) {
  return <Button onPress={onSave}>Save changes</Button>;
}`,
};

export default function ButtonPage() {
  return (
    <DocsArticle
      slug={SLUG}
      platforms
      description="Starts an action: submit a form, confirm a purchase, open a dialog. Seven variants, four sizes and two icon-only sizes, pill or rounded, with a loading state that keeps its width."
      meta={<ComponentMeta source={source} />}
    >
      <div className="pt-8">
        <ButtonPlayground />
      </div>

      <ArticleSection title="Installation" className="mt-2">
        <InstallBody />
      </ArticleSection>

      <ArticleSection title="Usage">
        <PlatformOnly platform="react" className="flex flex-col gap-3">
          <Prose>
            <p>
              Import it from the package and handle <InlineCode>onClick</InlineCode>. It renders a{' '}
              <InlineCode>&lt;button&gt;</InlineCode> and passes every other button attribute on.
            </p>
          </Prose>
          <CodeFrame code={usage.react} title="save-button.tsx" />
        </PlatformOnly>
        <PlatformOnly platform="native" className="flex flex-col gap-3">
          <Prose>
            <p>
              Import it from the package and handle <InlineCode>onPress</InlineCode>. It renders a{' '}
              <InlineCode>Pressable</InlineCode> and passes the other Pressable props on.
            </p>
          </Prose>
          <CodeFrame code={usage.native} title="save-button.tsx" />
        </PlatformOnly>
      </ArticleSection>

      <ArticleSection title="Examples">
        <Example
          title="Variants"
          description="Primary for the main action of a view; secondary, surface, tinted and ghost for the rest; destructive for actions that delete; link for an action inside text."
          react={examples.variants.react}
          native={examples.variants.native}
          preview={
            <>
              <Button>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="surface">Surface</Button>
              <Button variant="tinted">Tinted</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive"><Trash2 /> Delete</Button>
              <Button variant="link">Link</Button>
            </>
          }
        />
        <Example
          title="Sizes"
          description={
            <>
              <InlineCode>xs</InlineCode>, <InlineCode>sm</InlineCode>, <InlineCode>md</InlineCode> and <InlineCode>lg</InlineCode>: 36, 44, 52 and 56 px on touch screens (and on React Native), 32, 36, 40 and 44 px with a mouse.
            </>
          }
          react={examples.sizes.react}
          native={examples.sizes.native}
          preview={
            <>
              <Button size="xs">Extra small</Button>
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
            </>
          }
        />
        <Example
          title="Shape"
          description={<>With <InlineCode>shape=&quot;rounded&quot;</InlineCode> the corners are 10 or 16 px, growing with the size; an icon-only button becomes a square.</>}
          react={examples.shape.react}
          native={examples.shape.native}
          preview={
            <>
              <Button shape="rounded">Continue</Button>
              <Button shape="rounded" size="sm" variant="tinted">Share</Button>
              <Button shape="rounded" size="icon" aria-label="Add"><Plus /></Button>
            </>
          }
        />
        <Example
          title="Icons"
          description={
            <>
              <PlatformOnly platform="react" as="span">Icons go in children, before or after the label. An icon-only button needs an <InlineCode>aria-label</InlineCode>.</PlatformOnly>
              <PlatformOnly platform="native" as="span">Pass icon components to <InlineCode>leftIcon</InlineCode>, <InlineCode>rightIcon</InlineCode> or, alone, <InlineCode>icon</InlineCode> with an <InlineCode>accessibilityLabel</InlineCode>.</PlatformOnly>
            </>
          }
          react={examples.icons.react}
          native={examples.icons.native}
          preview={
            <>
              <Button><ShoppingBag /> Add to bag</Button>
              <Button variant="secondary">Next <ArrowRight /></Button>
              <Button size="icon" variant="secondary" aria-label="Share"><Share2 /></Button>
            </>
          }
        />
        <Example
          title="Loading"
          description="A spinner replaces the label at the same width, and the button can't be pressed until loading ends."
          react={examples.loading.react}
          native={examples.loading.native}
          preview={
            <>
              <Button loading>Paying</Button>
              <Button variant="secondary" loading>Saving</Button>
            </>
          }
        />
        <Example
          title="Disabled"
          description="Dimmed and not pressable. Prefer explaining why an action isn't available over a disabled button with no context."
          react={examples.disabled.react}
          native={examples.disabled.native}
          preview={
            <>
              <Button disabled>Continue</Button>
              <Button variant="surface" disabled>Continue</Button>
            </>
          }
        />
        <Example
          title="Full width"
          description={<><InlineCode>block</InlineCode> stretches the button across its container, as at the end of a form or a checkout.</>}
          react={examples.block.react}
          native={examples.block.native}
          className="[&>*]:max-w-sm"
          preview={<Button block size="lg"><ShoppingBag /> Checkout</Button>}
        />
        <PlatformOnly platform="react">
          <ArticleSubsection
            title="As a link"
            description={<>With <InlineCode>asChild</InlineCode> the button&apos;s styles go to its child, such as a router <InlineCode>Link</InlineCode>: it stays a link, for navigation.</>}
          >
            <ExampleFrame code={examples.asChild} label="As a link">
              <Button asChild variant="surface"><Link href="/docs">Open the docs</Link></Button>
            </ExampleFrame>
          </ArticleSubsection>
        </PlatformOnly>
        <PlatformOnly platform="native">
          <ArticleSubsection
            title="Haptics"
            description={<>Each press gives a light haptic tap through <InlineCode>expo-haptics</InlineCode>. Turn it off with <InlineCode>haptics={'{false}'}</InlineCode>.</>}
          >
            <CodeFrame code={examples.haptics} title="Haptics · React Native" />
          </ArticleSubsection>
        </PlatformOnly>
      </ArticleSection>

      <ArticleSection title="API reference">
        <PropsTable page={SLUG} rows={props} caption="Button props" />
        <Prose>
          <PlatformOnly platform="react">
            <p>Every other <InlineCode>&lt;button&gt;</InlineCode> attribute (<InlineCode>onClick</InlineCode>, <InlineCode>type</InlineCode>, <InlineCode>aria-*</InlineCode>…) goes to the element, and <InlineCode>className</InlineCode> is merged with the variant&apos;s classes. The ref is the <InlineCode>&lt;button&gt;</InlineCode>.</p>
          </PlatformOnly>
          <PlatformOnly platform="native">
            <p>Every other Pressable prop (<InlineCode>accessibilityLabel</InlineCode>, <InlineCode>onLongPress</InlineCode>, <InlineCode>testID</InlineCode>…) goes to the Pressable.</p>
          </PlatformOnly>
        </Prose>
        <ArticleSubsection
          title="Platform differences"
          description={<>Both Buttons share the name and the <InlineCode>variant</InlineCode>, <InlineCode>size</InlineCode>, <InlineCode>shape</InlineCode>, <InlineCode>block</InlineCode>, <InlineCode>loading</InlineCode> and <InlineCode>disabled</InlineCode> props. These differ:</>}
        >
          <PlatformTable label="Button on React and on React Native" rows={platformRows} />
        </ArticleSubsection>
      </ArticleSection>

      <ArticleSection title="Accessibility">
        <Prose>
          <PlatformOnly platform="react" className="flex flex-col gap-3">
            <p>
              It is a native <InlineCode>&lt;button&gt;</InlineCode>: it takes focus with Tab and runs with Enter and Space. Inside a form it submits
              unless you pass <InlineCode>type=&quot;button&quot;</InlineCode>.
            </p>
            <p>Keyboard focus shows a 2 px ring in the theme&apos;s focus color, 2 px from the edge; a mouse click shows none.</p>
            <p>
              <InlineCode>disabled</InlineCode> and <InlineCode>loading</InlineCode> set the <InlineCode>disabled</InlineCode> attribute, so the button leaves
              the tab order and can&apos;t be pressed. While loading it also has <InlineCode>aria-busy=&quot;true&quot;</InlineCode>; the spinner is hidden from
              screen readers and the label stays in place, so the button keeps its name.
            </p>
            <p>
              An icon-only button has no text, so give it an <InlineCode>aria-label</InlineCode>. Lucide icons are hidden from screen readers when they have no
              label of their own.
            </p>
            <p>With <InlineCode>asChild</InlineCode> the child keeps its own role and keyboard behavior: a link runs with Enter only, and the <InlineCode>disabled</InlineCode> attribute isn&apos;t applied.</p>
            <p>With reduced motion turned on, the press and the label&apos;s fade happen instantly.</p>
          </PlatformOnly>
          <PlatformOnly platform="native" className="flex flex-col gap-3">
            <p>
              It is a <InlineCode>Pressable</InlineCode> with <InlineCode>accessibilityRole=&quot;button&quot;</InlineCode>. Disabled and loading set{' '}
              <InlineCode>aria-disabled</InlineCode> and turn the press off; loading also sets <InlineCode>aria-busy</InlineCode>.
            </p>
            <p>An icon-only button has no text, so give it an <InlineCode>accessibilityLabel</InlineCode>.</p>
            <p>A press gives a light haptic tap unless <InlineCode>haptics</InlineCode> is false.</p>
          </PlatformOnly>
        </Prose>
      </ArticleSection>

      <ArticleSection title="Related components">
        <RelatedComponents
          items={[
            { slug: 'toggle', label: 'Toggle', text: 'A button that stays pressed.' },
            { slug: 'spinner', label: 'Spinner', text: 'The ring the loading state uses.' },
            { slug: 'dropdown-menu', label: 'DropdownMenu', text: 'A menu of actions from a button.' },
            { slug: 'dialog', label: 'Dialog', text: 'A modal window a button opens.' },
          ]}
        />
      </ArticleSection>
    </DocsArticle>
  );
}

/** What changes between the two Buttons, side by side. */
const platformRows: [string, React.ReactNode, React.ReactNode][] = [
  ['Element', <InlineCode key="r">&lt;button&gt;</InlineCode>, <InlineCode key="n">Pressable</InlineCode>],
  ['Event', <InlineCode key="r">onClick</InlineCode>, <InlineCode key="n">onPress</InlineCode>],
  ['Icons', 'Children, before or after the label', <span key="n"><InlineCode>leftIcon</InlineCode>, <InlineCode>rightIcon</InlineCode>, <InlineCode>icon</InlineCode></span>],
  ['Icon-only name', <InlineCode key="r">aria-label</InlineCode>, <InlineCode key="n">accessibilityLabel</InlineCode>],
  ['Render as another element', <InlineCode key="r">asChild</InlineCode>, '—'],
  ['Haptics', '—', <span key="n"><InlineCode>haptics</InlineCode> (on by default)</span>],
  ['Heights', 'Touch sizes on phones and tablets, smaller with a mouse', 'Touch sizes'],
];
