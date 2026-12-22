/**
 * Every docs page, in reading order: its URL slug (/docs/<slug>), its label in
 * the navigation, and the title and description search results and social cards show.
 */
export type DocsPage = {
  slug: string;
  label: string;
  /** The <title>; defaults to the label. */
  title?: string;
  description: string;
  /**
   * article: the documentation layout of M1.7.1 (breadcrumb, header, "On this
   * page", its own route under app/docs/<slug>). Pages without it keep the
   * original layout, rendered by app/docs/[slug].
   */
  layout?: 'article';
};

export type DocsGroup = { group: string; pages: DocsPage[] };

const component = (slug: string, label: string, description: string): DocsPage => ({
  slug,
  label,
  title: `${label} component for React and React Native`,
  description,
});

const marketing = (slug: string, label: string, description: string): DocsPage => ({
  slug,
  label,
  title: `${label} marketing component for React`,
  description,
});

export const docsNav: DocsGroup[] = [
  {
    group: 'Getting started',
    pages: [
      {
        slug: 'install',
        label: 'Install',
        layout: 'article',
        title: 'Install SolidUI',
        description:
          'Install SolidUI for React with Tailwind CSS v4 or for React Native with Expo and NativeWind. Both packages are built on the same design tokens.',
      },
      {
        slug: 'theming',
        label: 'Theming',
        description:
          'Re-brand SolidUI from one color: the brand tokens are derived from it and every text and background pair is checked against WCAG AA.',
      },
    ],
  },
  {
    group: 'Foundations',
    pages: [
      {
        slug: 'colors',
        label: 'Colors',
        title: 'Color tokens',
        description: 'SolidUI color tokens in light and dark: surfaces, ink, brand and status colors, each pair checked for contrast.',
      },
      {
        slug: 'typography',
        label: 'Typography',
        description: 'The SolidUI type scale: Montserrat for large titles, Open Runde for everything else, with size and line height together.',
      },
      {
        slug: 'shape',
        label: 'Radii and heights',
        title: 'Radii and control heights',
        description: 'Corner radius and control height tokens in SolidUI: generous corners and touch-friendly controls that step down on a desktop.',
      },
      {
        slug: 'elevation',
        label: 'Elevation',
        title: 'Elevation and shadows',
        description: 'Shadow tokens instead of borders. In dark mode every level adds a 1 px ring of light so surfaces stay visible.',
      },
      {
        slug: 'motion',
        label: 'Motion',
        description: 'Spring and fade motion tokens in SolidUI, and how they drop to zero with the reduce-motion setting.',
      },
    ],
  },
  {
    group: 'Components',
    pages: [
      component('accordion', 'Accordion', 'Sections that open and close under their headings, built on Radix Accordion: single or multiple, with a height that grows in and a chevron that turns over.'),
      component('alert', 'Alert', 'A message that stays in the page: info, success, warning or danger, with a title, a description, actions and an optional close button.'),
      component('avatar', 'Avatar', 'A profile picture with initials as the fallback, an online status dot, and AvatarGroup to stack a few with a +N.'),
      component('badge', 'Badge', 'Status pills that use the theme tokens, so they read well in light and dark.'),
      component('breadcrumb', 'Breadcrumb', 'Where the current page sits in the site: a nav with an ordered list of links, the current page marked, and the middle of a long trail folded into a menu.'),
      { ...component('button', 'Button', 'A pill or rounded button with variants, sizes, icons and a spring press. Accessible, themeable, light and dark.'), layout: 'article' },
      component('card', 'Card', 'A surface with a large radius and a soft shadow: default, muted, brand and interactive cards with header, content and footer.'),
      { ...component('checkbox', 'Checkbox', 'A box people tick to turn an option on or off, alone or in a list, with an indeterminate state for select all. Real checkbox on the web, labelled row on React Native.'), layout: 'article' },
      component('combobox', 'Combobox', 'Pick one option from a long list by typing: a field like Select’s with a search box over the list, filtered as you type, ignoring case and accents.'),
      component('command', 'Command', 'A search field over a list of places and actions, filtered as you type and run with the arrow keys and Enter. In a dialog, it is the ⌘K palette.'),
      component('date-picker', 'DatePicker', 'A field that opens a calendar to pick a day or a range, in the locale’s words and week. Calendar on its own, too. Keyboard-ready, no date library.'),
      component('dialog', 'Dialog', 'A modal built on Radix Dialog: a bottom sheet on phones and a centered window on larger screens, with focus kept inside.'),
      component('dropdown-menu', 'DropdownMenu', 'A menu of actions built on Radix DropdownMenu, with icons, shortcuts, danger items, checkbox and radio items. A bottom sheet on React Native.'),
      component('empty', 'Empty', 'What a list, a table or a page shows while it has nothing in it: an icon, a title, a line on what to do, and the action that fixes it.'),
      { ...component('field', 'Field and Fieldset', 'Field wires a label, a hint and an error to any control: inputs, selects, radio groups, steppers. Fieldset titles a group of checkboxes or fields.'), layout: 'article' },
      component('file-upload', 'FileUpload', 'A drop zone and the files picked, with image previews, sizes and upload bars. Checks type, size and count; uploading is up to you.'),
      { ...component('input', 'Input', 'A single-line text input on a gray fill that rises to a surface on focus, with icons or a button at either end. HTML types on the web, keyboard props on React Native.'), layout: 'article' },
      component('input-otp', 'InputOTP', 'A one-time code, one character per slot: paste it whole, or let the phone fill it from a text message. Takes a Field’s label and error.'),
      component('kbd', 'Kbd', 'Keyboard keys and shortcuts as hints: mod+k becomes ⌘ K on a Mac and Ctrl K elsewhere. useShortcut binds them.'),
      component('navbar', 'Navbar', 'The bar at the top of a site or an app: brand, links and actions, with a menu button and a drawer on narrow screens. Folds by its own width.'),
      component('nav-item', 'NavItem', 'A navigation link with an icon, a count and a current-page state, for navbars, sidebars and menu drawers. Works with your router’s Link.'),
      component('pagination', 'Pagination', 'Moves through pages of results: arrows, page numbers and ellipses that keep the same width, or a compact “3 of 20”. Works with your router’s Link.'),
      component('popover', 'Popover', 'A small panel that opens from a button for filters, quick edits and details, built on Radix Popover. A bottom sheet on React Native.'),
      component('progress', 'Progress', 'A bar that shows how far a task has got, with a label and its value, or a sweeping segment when the amount isn’t known.'),
      component('quantity-stepper', 'QuantityStepper', 'A minus, value, plus control whose number rolls with each change and shakes at its limits.'),
      { ...component('radio-group', 'RadioGroup', 'One choice out of a few, all in view: real radio inputs on the web, where Tab enters once and the arrow keys move the choice, and labelled rows on React Native.'), layout: 'article' },
      component('segmented-control', 'SegmentedControl', 'A few options side by side, one chosen, with a thumb that slides on a spring. Keyboard and form friendly.'),
      component('select', 'Select', 'A select built on Radix Select, with typeahead, keyboard support, groups and icons, and a hidden native select so forms get the value.'),
      component('separator', 'Separator', 'A thin line between groups of content, across or up and down, with optional text in the middle such as “or”. Decorative unless you say otherwise.'),
      component('sidebar', 'Sidebar', 'A column of navigation beside the page for apps and dashboards: it folds away, and becomes a drawer on narrow screens. Web only.'),
      component('skeleton', 'Skeleton', 'Placeholders in the shape of content that’s still loading, so the layout doesn’t jump. They pulse softly and hold still under reduced motion.'),
      component('slider', 'Slider', 'Pick a number or a range by dragging along a track, built on Radix Slider: keyboard steps, a value bubble, and a spring thumb.'),
      component('spinner', 'Spinner', 'A spinning ring for work in progress that takes the text color and is announced to screen readers. Button’s loading state uses it.'),
      { ...component('switch', 'Switch', 'An on or off setting applied the moment it is flipped, with a spring thumb and contrast-checked track colors. When to use it rather than a Checkbox.'), layout: 'article' },
      component('table', 'Table', 'Rows and columns of data in a real table: sortable heads, selectable rows, amounts lined up at the end, totals, and an empty state. Scrolls sideways when wide.'),
      component('tabs', 'Tabs', 'Tabs built on Radix Tabs with a sliding thumb, arrow-key navigation and panels that fade in.'),
      component('tag-input', 'TagInput', 'A text box that turns what you type into tags: Enter or a comma adds one, a pasted list adds them all. Validation, a maximum, no repeats.'),
      { ...component('textarea', 'Textarea', 'Multi-line text input with the look of Input that can grow with its text up to a maximum, with a character count and a feedback form as examples.'), layout: 'article' },
      component('time-picker', 'TimePicker', 'A field that opens columns of hours and minutes, with AM/PM where the locale uses it. The value is HH:mm, like a time input.'),
      component('toast', 'Toast', 'Toast notifications built on Radix Toast: success, error and action toasts that stack, swipe away, pause while hovered and reach screen readers.'),
      component('toggle', 'Toggle', 'A button that stays pressed until it’s pressed again, and ToggleGroup for a row of them: one on at most, or any number, with arrow keys between them.'),
      component('tooltip', 'Tooltip', 'A short label over an element while it’s hovered or focused, built on Radix Tooltip. Shows on a long press on React Native.'),
    ],
  },
  {
    group: 'Marketing',
    pages: [
      {
        slug: 'marketing',
        label: 'Overview',
        title: 'Marketing sections for React',
        description:
          'Twelve marketing blocks for React and Tailwind CSS: hero, features, bento, pricing, testimonials, CTA and footer, with live previews at real viewport widths.',
      },
      marketing('hero', 'Hero', 'The first section of a landing page: an announcement, the title, the main actions and a picture of the product, split or centered.'),
      marketing('section', 'Section', 'The frame of a marketing page: bands with a tone (canvas, panel, brand or dark), a section header with an eyebrow, and an optional backdrop.'),
      marketing('feature', 'Feature and Split', 'Features with an icon, a title and a line, in a grid of up to four columns, and Split to put text beside a picture.'),
      marketing('bento', 'Bento', 'A grid of cards of different widths, each with a picture and a feature: the most visual way to show what a product does.'),
      marketing('logo-cloud', 'LogoCloud', 'Customer and partner logos in a row, muted until hovered, under a short line.'),
      marketing('stats', 'Stats', 'A few numbers that back up a claim, in tabular figures, in a panel with hairlines or each under a hairline.'),
      marketing('steps', 'Steps', 'How it works in a few numbered steps, side by side with a line joining them, or stacked on phones.'),
      marketing('testimonial', 'Testimonial and Rating', 'Customer quotes in cards with a rating and the author, a featured one on the brand color with a result, and read-only star ratings.'),
      marketing('pricing', 'PricingCard', 'Pricing plans in cards of equal height: name, price, button and what is included, with a recommended plan in dark.'),
      marketing('cta-banner', 'CtaBanner', 'The last push of a page: a large brand, dark or muted panel with a title, the actions and an optional picture.'),
      marketing('footer', 'Footer', 'A site footer with the brand, columns of links, a newsletter form and a bottom row for the copyright.'),
      marketing('device-frames', 'Device frames', 'A browser window and a phone to frame screenshots or live components in heroes and feature sections.'),
    ],
  },
  {
    group: 'Patterns',
    pages: [
      {
        slug: 'checkout',
        label: 'Checkout',
        title: 'Checkout pattern',
        description: 'SolidUI components together in a checkout: a product card, a quantity stepper, a form and a total.',
      },
      {
        slug: 'landing-page',
        label: 'Landing page',
        title: 'Landing page pattern',
        description: 'The marketing components together in a landing page: hero, logos, bento, stats, steps, testimonials, pricing, FAQ, call to action and footer.',
      },
    ],
  },
];

export const docsPages: DocsPage[] = docsNav.flatMap((g) => g.pages);

/** The id of a group's heading on the docs home (/docs#group-Components). */
export const groupId = (group: string) => `group-${group.replace(/\s+/g, '-')}`;

export function findDocsPage(slug: string) {
  const index = docsPages.findIndex((p) => p.slug === slug);
  if (index < 0) return undefined;
  return {
    page: docsPages[index],
    group: docsNav.find((g) => g.pages.includes(docsPages[index]))!.group,
    prev: docsPages[index - 1],
    next: docsPages[index + 1],
  };
}
