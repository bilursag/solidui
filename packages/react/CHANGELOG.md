# @bilursag/solidui-react

## 0.17.0

### Minor Changes

- 54bdd1e: Add FileUpload: a drop zone and the list of files picked. On the web, clicking the zone (or pressing Enter on it) opens the file dialog, and files can be dropped on it; on React Native it opens the picker you pass in `pick` (expo-document-picker or expo-image-picker assets go straight in; under React Native Web it defaults to the browser's dialog). `accept` ("image/\*", ".pdf", "application/pdf"), `maxSize` in bytes, `maxFiles` and `multiple` (off: one file, and a new one replaces it) decide what gets in. Files turned down call `onReject` with the reason (`'type'`, `'size'`, `'duplicate'` for the same name and size, or `'max'`), after `onValueChange`. Each file shows as a row with a preview for images (the file icon for others and for images that don't load), its size, an ✕ and, with `progress`, an upload bar: uploading is up to you. `description` and `icon` dress the zone, `locale` formats the sizes, and `formatBytes` is exported. `name` sends the files with a form on the web. Inside a Field it takes the label, the hint and the error. Screen readers hear each file added or removed; `labels` translates the text.
- 42aa230: Add InputOTP: a one-time code, one character per slot. It is a single text field under the slots, so pasting the whole code, the code the phone offers from a text message (`autocomplete="one-time-code"`; `textContentType="oneTimeCode"` on iOS and `autoComplete="sms-otp"` on Android), screen readers and forms work as with any input. Typing fills the next slot and Backspace clears the last one. `length` (6 by default), `pattern` (`'digits'`, `'alphanumeric'` or a RegExp for one character; others are dropped, so a pasted 123-456 becomes 123456), `groups` to split the slots with a dash, `onComplete` when the last slot is filled, and `size` and `invalid` as on Input. Inside a Field it takes the label, the hint and the error. In a narrow container the slots shrink to fit.
- 1619a8a: Add TagInput: a text box that turns what you type into tags, such as topics, labels or email addresses. Enter (the return key on React Native) or a comma adds one, and pasting "a, b, c" or a list on several lines adds them all; `delimiters` changes the characters. Each tag is a chip with an ✕. Backspace in the empty box removes the last tag; on the web ← moves to the tags, where Backspace or Delete removes the one in focus. Repeats are turned down ignoring case (`allowDuplicates` lets them in), and so are tags that `validate` refuses or past `max`: `onReject` says why, after `onValueChange`, and the text stays in the box to fix. `addOnBlur` (on by default) adds what's typed when the box loses focus. `name` sends one form value per tag on the web. Looks like Input, with `size`, `invalid` and `disabled`; inside a Field it takes the label, the hint and the error. Screen readers hear each tag added or removed; `labels` translates that and the ✕ button's name.
- 1b9ae33: Add TimePicker: a field that opens a panel to pick a time of day, with a column of hours, one of minutes, and AM/PM where the locale writes times that way. It looks like DatePicker and writes the time in the locale's words, but the value is always `"HH:mm"` on a 24-hour clock, like `<input type="time">`, and `name` sends it with a form (web). Picking in a column changes the time at once; Done, Enter, Escape or a click outside close it. `minuteStep` (5 by default), `min` and `max` (hours and minutes outside are off; on a 12-hour clock an hour switches to the half of the day that allows it), `hourCycle` (12 or 24, else the locale's), `locale`, `labels` to translate, and `size`, `invalid` and `disabled` as on DatePicker. From the keyboard, ↑ ↓ pick in a column and ← → move between columns. Inside a Field it takes the label and the error. On React Native the columns open in a bottom sheet, with a selection haptic.

### Patch Changes

- @bilursag/solidui-tokens@0.17.0

## 0.16.0

### Minor Changes

- c66815f: Add Combobox, to pick one option from a long list by typing. The field looks like Select's, and the list has a search box on top: typing filters it, ignoring case and accents, and an item's `keywords` find it too. The chosen option is ticked. Parts: `ComboboxTrigger` with `ComboboxValue`, then `ComboboxContent` with `ComboboxInput`, `ComboboxList`, `ComboboxEmpty`, `ComboboxGroup`, `ComboboxSeparator` and `ComboboxItem`. Inside a Field it takes the label, the hint and the error. `search`, `onSearchChange` and `shouldFilter={false}` let you filter yourself, for instance with results from a server. On the web it's built on Popover and Command: ↑ ↓ move through the list, Enter picks, the chosen option is highlighted when it opens again, and `name` adds a hidden form input. On React Native the list opens in a bottom sheet whose search box takes the keyboard.

  Command: when nothing is highlighted yet, an item marked `data-checked` is highlighted first and scrolled into view, instead of the first item. Combobox uses this for the chosen option.

- 7b0c9b3: Add Empty: what a list, a table or a page shows while it has nothing in it. Inside it go `EmptyMedia` (an icon in a soft circle, or with `variant="default"` an illustration as it is), `EmptyTitle`, `EmptyDescription` and `EmptyActions`, centered with room around them. `variant="fill"` puts it on the gray fill with large corners, to mark out an area of a page. On React Native, `EmptyMedia` takes an `icon` component.
- 40ccae2: Add Separator: a thin line in the theme's line color between groups of content, across (default) or up and down with `orientation="vertical"`. Give it text, such as `<Separator>or</Separator>`, and the text sits in the middle of the line. It's decorative by default, so screen readers skip it. Pass `decorative={false}` when it splits the content into parts, and it's announced as a separator.
- 5286f15: Add Toggle and ToggleGroup. A Toggle is a button that stays pressed until it's pressed again, such as bold in an editor or a favorite. The `ghost` variant (the default) is quiet while off and takes the brand tint while on. The `secondary` variant sits on the gray fill while off and takes the brand color while on, because a tint would barely differ from the fill. Sizes are `sm`, `md` and `lg`, with `shape` like Button's, and it's square with an icon alone. ToggleGroup puts a few in a row that work as one: `type="single"` keeps at most one on, and `type="multiple"` any number. Its items take the group's variant, size and shape. On the web they're built on Radix Toggle and ToggleGroup: screen readers hear aria-pressed, and Tab enters the group once while the arrow keys move between its items. On React Native they're toggle buttons with a selection haptic.

### Patch Changes

- @bilursag/solidui-tokens@0.16.0

## 0.15.0

### Minor Changes

- 91fc7fa: Controls are a step lower on a desktop. On the web, the control heights are now CSS variables (`--sui-control-xs` … `--sui-control-xl`) that step down where `desktopMedia` matches (a wide screen with a mouse or a trackpad), like the type scale already does: xs 32, sm 36, md 40, lg 44 and xl 48 px instead of 36, 44, 52, 56 and 64. Buttons, inputs, selects, the date picker, segmented controls, tabs, pagination and accordions shrink together, so they still line up. Phones, tablets and React Native keep the touch heights. The desktop heights are exported as `desktopSize`.

### Patch Changes

- Updated dependencies [91fc7fa]
  - @bilursag/solidui-tokens@0.15.0

## 0.14.2

### Patch Changes

- 2f6100f: The first day of the week is right without Intl week info. Calendar and DatePicker read it from `Intl.Locale`, which Hermes on React Native and Firefox don't provide, so the week started on Monday there even for locales like `en-US`. A small CLDR table now covers those runtimes: the locale's region, else its language's most likely region, and the `-u-fw-` extension.

  On React Native Web, screen reader hints are no longer dropped: a Field's hint or error, a Checkbox description, a tooltip and any `accessibilityHint` become the element's description (`aria-describedby`). iOS and Android keep `accessibilityHint`. A tooltip that repeats its button's label is no longer read twice.

  - @bilursag/solidui-tokens@0.14.2

## 0.14.1

### Patch Changes

- @bilursag/solidui-tokens@0.14.1

## 0.14.0

### Minor Changes

- f7216f2: Add Calendar and DatePicker, with no date library.

  **Calendar** is a month of days for picking one day, or a range with `mode="range"` (`{ from, to }`).

  - Month and weekday names come from `locale`, and so does the first day of the week. Where the platform can't tell, the week starts on Monday; `weekStartsOn` overrides it.
  - `min`, `max` and `disabledDates` turn days off.
  - The chosen day sits on the brand, a range is one tinted strip, and today has a dot.
  - On the web it's a grid that works from the keyboard. The arrows move by day and week, Page Up/Down by month (with Shift, by year), and Home/End go to the ends of the week. While you choose the end of a range, the days up to the one under the pointer are shown as a preview.

  **DatePicker** is a field that looks like Select and opens a Calendar. On the web it opens in a popover, with focus on the chosen day. On React Native it opens in a bottom sheet.

  - It writes the date in the locale's format; `formatOptions` changes that.
  - Picking a day, or the last day of a range, closes it.
  - Inside a Field it takes the label and the error.
  - On the web, `name` adds a hidden input for forms (2026-12-14).
  - `labels` translates what screen readers hear.
  - On React Native, days give on the spring when pressed, with a selection haptic.

- b8e5081: Add Table: rows and columns of data. Build it from `Table`, `TableHeader`, `TableBody`, `TableFooter`, `TableRow`, `TableHead`, `TableCell`, `TableEmpty` and `TableCaption`.

  - Rows are split by a hairline. By default the table sits on a soft surface; `variant="plain"` drops the surface for a table that is already inside a Card.
  - `size` is `sm` or `md`.
  - `align="end"` lines numbers up with tabular figures.
  - A `TableHead` with `sort` and `onSort` becomes a button with an arrow.
  - A row with `selected` sits on the brand tint.
  - `TableFooter` holds totals, and `TableEmpty` spans every column with a message.

  On the web it is a real `<table>`. Sorted heads set `aria-sort`, and the box scrolls sideways when the table is wider than the page; `containerProps` reaches that box.

  On React Native the views are announced as a table, with its rows and cells.

  - `columns` gives each column its flex or width and its alignment, so heads and cells line up.
  - `minWidth` makes the table scroll sideways.
  - Rows take `onPress`, with a selection haptic.
  - `labels` translates what screen readers hear for a sorted column.

### Patch Changes

- @bilursag/solidui-tokens@0.14.0

## 0.13.0

### Minor Changes

- 5d7ae45: Add Breadcrumb: where the current page sits in the site. The parts are `Breadcrumb`, `BreadcrumbList`, `BreadcrumbItem`, `BreadcrumbLink`, `BreadcrumbPage`, `BreadcrumbSeparator` and `BreadcrumbEllipsis`, the same as in shadcn. On the web it's a nav named "Breadcrumb" around an ordered list. Links highlight on hover and take your router's Link with `asChild`; the current page has `aria-current="page"`. Long labels end in an ellipsis. Separators are a chevron or your own text, hidden from screen readers. `BreadcrumbEllipsis` is a button that can open a DropdownMenu with the folded levels. On React Native, links take `onPress` (or `<Link asChild>` with Expo Router) and an `icon`, and the current screen is announced as selected.
- 1c4fefd: Add Pagination: moves through pages of results (‹ 1 … 5 6 7 … 20 ›). Give it `page`, `count` and `onPageChange` and it draws the whole control. The current page sits on a dark pill (`aria-current="page"` on the web, announced as selected on React Native). The arrows stay in place and turn off at the ends, but keep focus. Past the first pages the control keeps the same width. `siblingCount` and `boundaryCount` choose how many pages show, `size` is `sm` or `md`, `compact` shows only the arrows and "3 of 20" (a polite live region), and `labels` translates what screen readers hear. On the web, `getHref` makes the pages links. For your router's Link, build it from the parts (`PaginationContent`, `PaginationItem`, `PaginationLink`, `PaginationPrevious`, `PaginationNext`, `PaginationEllipsis`, with `asChild`), using `paginationRange()` to pick the pages. On React Native, pages give on the spring with a selection haptic.

### Patch Changes

- @bilursag/solidui-tokens@0.13.0

## 0.12.0

### Minor Changes

- da917b0: Add Alert: a message that stays in the page. Variants: default, brand, success, warning and danger (`destructive` is an alias). Each is tinted with its color and has a mark in front: a filled circle with an i, a tick or a !. Pass `icon` for your own icon, or `null` for none. Use `AlertTitle`, `AlertDescription` and `AlertActions` inside it, and `onDismiss` adds a close button (`dismissLabel` names it). Danger alerts are announced at once (role="alert" on the web, an assertive live region on Android); the rest are announced politely.
- c40ec55: Add Slider: pick a number, or a range with `[from, to]`, by dragging along a track. Callbacks give back the shape you passed: a number or an array. `onValueCommit` runs once when the thumb is let go. Also `min`, `max`, `step` and `minStepsBetweenThumbs`. `formatValue` gives the value as text for screen readers and for the bubble that `showValue` shows above the thumb. `thumbLabels` names each thumb of a range, and inside a Field the label names it. The white knob grows on the spring while pressed. Two sizes. On the web it's built on Radix Slider (arrow keys, Page Up/Down, Home/End, and `name` for forms); on React Native you can touch anywhere on the track, each thumb is adjustable for screen readers, and steps tick with haptics.

### Patch Changes

- @bilursag/solidui-tokens@0.12.0

## 0.11.0

### Minor Changes

- ec7bbc6: Add Accordion: sections that open and close under their headings, with `type="single"` (and `collapsible`) or `type="multiple"`, a `filled` or `plain` variant, and an optional icon before each label. On the web it's built on Radix Accordion (keyboard navigation between headings, panels named by their headings, `headingLevel` to fit the page outline); on React Native the trigger reports its expanded state and the panel unmounts once closed. The panel's height grows in and the chevron turns over on the spring, instantly with reduced motion.
- 7723b3e: Add Progress: a bar that shows how far a task has got. It fills on the spring as `value` changes (out of `max`, 100 by default); without a value it's indeterminate and a segment sweeps across, more slowly under reduced motion. An optional `label` above it names it, `showValue` shows the value, and `formatValue` turns it into your own text ("5 of 12"), which screen readers also hear. Three sizes and four tones (brand, success, warning, danger).

### Patch Changes

- @bilursag/solidui-tokens@0.11.0

## 0.10.0

### Minor Changes

- 31bfca6: Field works with every control, and there's a new Fieldset.

  - `QuantityStepper` now takes its name and description from a surrounding `Field`, on the web through aria-labelledby and aria-describedby, and on React Native as its accessibilityLabel and accessibilityHint.
  - On the web, a Field around a group control (RadioGroup, SegmentedControl, QuantityStepper) no longer points its `<label for>` at an element that doesn't exist; the group takes the label by aria-labelledby.
  - `Fieldset`: a titled group of controls that each have their own label, like a few checkboxes or an address. It takes `legend`, `hint`, `error`, `optional` and `orientation`. An error marks every control inside as invalid. On the web, `disabled` disables everything inside, and Input dims inside a disabled fieldset as well. On React Native the legend is a header.
  - Fix: SelectTrigger's focus ring and error ring weren't drawn on the web (outline-none left the outline style at none).

- c2f33e5: Popover: a small panel that opens from a button and stays until you close it, for filters, quick edits and details.

  - Web: built on Radix Popover. Focus moves in, and Escape or a click outside closes it, sending focus back to the button. It's 288 px wide on the surface with the overlay shadow, flips and shifts to stay on screen, and scrolls when it doesn't fit.
  - The parts are `Popover`, `PopoverTrigger`, `PopoverAnchor`, `PopoverClose`, `PopoverContent` (with `container`), `PopoverHeader`, `PopoverTitle` (it names the panel for screen readers) and `PopoverDescription`.
  - React Native: the same parts, opening as Dialog's bottom sheet. `side`, `align` and `sideOffset` are accepted and ignored.

- c497530: Sidebar: `collapsible="icon"` folds the column to a 68 px rail of icons instead of hiding it. Each NavItem shows only its icon (a dot stands in for its badge) and its label opens in a tooltip on the side; the header keeps its logo and the group labels fade out in place. NavItem takes a `tooltip` prop to change that text, and the aside is now `group/sidebar`, so your own content can follow its `data-state`.
- 1a9ea45: Spinner and Skeleton.

  - `Spinner`: the ring from Button's loading state as its own component, in sm, md and lg (16, 20 and 32 px). On the web it takes the text color. It's announced as "Loading" (`label` translates it, and `label={null}` makes it decorative). Under reduced motion it keeps turning, slower. On React Native it's the same ring drawn with Reanimated, with a `color` prop, and Button's `loading` now uses it instead of ActivityIndicator, so both platforms look the same.
  - `Skeleton` and `SkeletonText`: placeholders in the shape of content that's still loading, in rounded, pill or circle shapes and sized with classes. SkeletonText draws lines as tall as the text around them, so nothing jumps when the content arrives. They pulse softly, hold still under reduced motion, and are hidden from screen readers.

- 3119995: New `Tooltip`, with `TooltipTrigger`, `TooltipContent` and an optional `TooltipProvider`: a short label for an element, as a small inverted bubble.

  - On the web it's built on Radix Tooltip. It opens on hover after 300 ms and also on keyboard focus, closes with Escape, and is announced as the element's description. Each `Tooltip` works on its own; in a `TooltipProvider` (a toolbar, for instance) its tooltips share the delay, so moving to the next one opens it at once.
  - On React Native it shows on a long press, with a light haptic, above the element (or below when there's no room), for 1.5 s or until the next tap. A text tooltip becomes the element's `accessibilityHint`.

  `Badge` now forwards its ref, so it can be a `TooltipTrigger` on React 18 too.

### Patch Changes

- @bilursag/solidui-tokens@0.10.0

## 0.9.0

### Minor Changes

- b681818: On the web, text steps down one size on a desktop (a screen at least 768 px wide with a mouse or a trackpad), where the phone sizes read large: buttons 17 → 15 px, `body` 16 → 15, `body-sm` 15 → 14, `label` 14 → 13, `caption` 13 → 12 and `heading` 20 → 18. `display`, `title` and `micro` stay as they are. Phones, tablets and narrow windows keep the touch sizes, and inputs keep 16 px there so iOS doesn't zoom in when they get focus. Control heights don't change. React Native is unchanged.

  Each style in `typeScale` gains an optional `desktop` size, and `desktopMedia` is the media query. In `web.css` the `text-*` utilities now read `--sui-text-*` variables, so you can set your own sizes by overriding them.

### Patch Changes

- Updated dependencies [b681818]
  - @bilursag/solidui-tokens@0.9.0

## 0.8.0

### Minor Changes

- 666d32a: New `Sidebar` for the web: a column of navigation beside the page, for apps and dashboards. It's built from `SidebarLayout`, `Sidebar`, `SidebarHeader`, `SidebarContent`, `SidebarGroup` (with a `label`), `SidebarFooter`, `SidebarInset` and `SidebarTrigger`, and `useSidebar()` gives you its state.

  You write the content once. When there's room it's a sticky column that `SidebarTrigger` folds away. Below `collapse` (640, 768 by default, or 1024 px of the layout's own width, a container query) the same content opens in a drawer, and following a link there closes it. Sidebar is web-only: on React Native, Expo Router and React Navigation already give you drawers and tabs.

### Patch Changes

- @bilursag/solidui-tokens@0.8.0

## 0.7.0

### Minor Changes

- a4e537a: New `Navbar`, the bar at the top of a site or an app, built from `NavbarBrand`, `NavbarLinks`, `NavbarActions` and `NavbarMenu`. Below a width (`collapse`: 640, 768 by default, or 1024 px) the links fold into a menu button that opens a drawer from the side. You can put the same `NavbarLinks` in the bar and in the menu: its `NavItem`s are a row of size `sm` in the bar and a column of size `md` in the drawer. Following a link in the drawer closes it, and so does widening past the fold. On the web it folds by the navbar's own width (a container query), so it also works inside a narrow panel, and it's sticky, on the canvas color, blurred. On React Native it folds by its measured width and leaves room for the status bar. `NavItem` now takes its default size from the navbar it's in.

### Patch Changes

- @bilursag/solidui-tokens@0.7.0

## 0.6.0

### Minor Changes

- fb3b493: New `Avatar` and `AvatarGroup`. An avatar shows a picture, or the person's initials on the brand tint while it loads, when there is none or when it fails. With no name either, it shows a silhouette. It comes in five sizes (24 to 64 px), as a circle or with rounded corners, and takes an optional status dot (online, away, busy or offline) that screen readers hear after the name. `AvatarGroup` overlaps a few avatars with a ring between them and turns the rest into one "+N" avatar with `max`. `initials()` is exported too.
- 18eccaf: New `Command`, `CommandDialog` and `Kbd`. Command is a search field over a list of places and actions. Typing filters the list, ignoring case and accents, and `keywords` add synonyms. ↑ ↓ move the highlight and Enter runs it while focus stays in the field. Groups with no matches hide, `CommandEmpty` shows when nothing matches, and `shouldFilter={false}` lets you filter results from a server yourself. `CommandDialog` puts it near the top of the screen as a ⌘K palette: `shortcut="mod+k"` opens and closes it from anywhere, and the search starts empty each time. On React Native it is a bottom sheet that brings the keyboard up. `Kbd` draws keys and shortcuts as hints: `keys="mod+k"` becomes ⌘ K on Apple devices and Ctrl K elsewhere, and screen readers hear the key names. On the web, `useShortcut` runs a handler when the keys are pressed anywhere on the page; shortcuts without ⌘, Ctrl or Alt don't fire while you type in a field.
- 9edd6e3: `DialogContent` takes `placement="left"` or `placement="right"`: a full-height drawer that slides in from that edge, for a menu, a cart or a side panel. `size` sets its width (320, 384 or 448 px) and it leaves 48 px of scrim on narrow screens. Inside it, `DialogFooter` keeps its actions stacked and sits at the bottom. On React Native, drag the drawer back toward its edge to close it.
- a114ae9: New `DropdownMenu`: a list of actions that opens from a button, with `DropdownMenuItem` (an icon, a shortcut hint and a `danger` variant), `DropdownMenuCheckboxItem`, `DropdownMenuRadioGroup` and `DropdownMenuRadioItem`, `DropdownMenuLabel`, `DropdownMenuGroup` and `DropdownMenuSeparator`. On the web it's built on Radix DropdownMenu, with keyboard navigation and typeahead, and grows in on the spring like Select's list. On React Native it opens as a bottom sheet, like an action sheet, and an item's `onSelect` runs once the sheet has closed, so it can open another dialog or navigate.
- d6d3bf2: New `NavItem`: a link in a navigation, with an icon, the label and an optional count (`badge`). The current page (`active`) sits on the gray fill in semibold and is marked `aria-current="page"`. It comes in two sizes, `sm` (36 px) for a navbar and `md` (at least 44 px) for a sidebar or a menu drawer, with rounded or pill corners. On the web, `asChild` styles your router's `Link`; on React Native, wrap it in Expo Router's `<Link asChild>`.

### Patch Changes

- @bilursag/solidui-tokens@0.6.0

## 0.5.3

### Patch Changes

- becb5b0: The font files are now exported as `@bilursag/solidui-react/fonts/*`, so apps can preload the ones their first screen uses (for example `open-runde-latin-500.woff2`).
  - @bilursag/solidui-tokens@0.5.3

## 0.5.2

### Patch Changes

- b8912ad: Open Runde now ships split by script with a unicode-range per file, so a page in a Latin script downloads about 27 KB per weight instead of the whole ~160 KB font. No glyph was removed: Latin Extended, Vietnamese, Cyrillic, Greek and symbols load only when the text uses them. `@fontsource/open-runde` is no longer a dependency.
  - @bilursag/solidui-tokens@0.5.2

## 0.5.1

### Patch Changes

- 4e1a45d: The packages' homepage and READMEs now point to the docs site, https://solidui.fmnzs.dev.
- Updated dependencies [4e1a45d]
  - @bilursag/solidui-tokens@0.5.1

## 0.5.0

### Minor Changes

- 6c9320b: Select, Tabs and Toast (web + native).

  - Select, SelectTrigger, SelectValue, SelectContent, SelectItem, SelectGroup, SelectLabel, SelectSeparator. The trigger looks like Input (`size`, `invalid`, an icon) and works inside `<Field>`. Web: built on Radix Select (new dependency `@radix-ui/react-select`): typeahead, arrow keys and a hidden native select for forms; the list grows in from the trigger on the spring; `position` (`popper` | `item-aligned`) and `container` on SelectContent. Native: the list opens in a bottom sheet with the chosen option ticked and a selection haptic; `title` on SelectContent.
  - Tabs, TabsList, TabsTrigger, TabsContent. The list is SegmentedControl's track (`size`, `shape`, `block`), so the thumb slides on the spring; the panel fades in. Web: built on Radix Tabs (new dependency `@radix-ui/react-tabs`). Native: screen readers hear tabs; a selection haptic.
  - Toast: place `<Toaster />` once and call `toast()`, `toast.success()`, `toast.error()` or `toast.dismiss()` from anywhere. Variants `default`, `success` and `danger`, an optional icon and one action; at most three on screen. Web: built on Radix Toast (new dependency `@radix-ui/react-toast`): announced to screen readers, paused while hovered or focused, swipe to dismiss, F8 jumps to them; `position` `bottom`, `top`, `bottom-right` or `top-right`. Native: springs in from the bottom or top, success and error haptics, announced to screen readers, swipe sideways to dismiss.

### Patch Changes

- @bilursag/solidui-tokens@0.5.0

## 0.4.0

### Minor Changes

- 5101b16: SegmentedControl, Textarea and Dialog (web + native).

  - SegmentedControl / SegmentedControlItem: `value`, `defaultValue`, `onValueChange`, sizes `sm` (36 px) and `md` (44 px), `shape` (`pill` | `rounded`), `block`, `disabled`. A thumb slides on the spring to the chosen segment; segments share the width equally. On the web they are radio inputs (Tab enters once, arrow keys move the choice, forms get the value); on native, a selection haptic and `icon` on each item.
  - Textarea: the Input look for multi-line text, works inside `<Field>`. Web: `rows` (3), `autoResize` with `maxRows` (CSS field-sizing). Native: grows with its text from `rows` to `maxRows`.
  - Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose. Web: built on Radix Dialog (new dependency `@radix-ui/react-dialog`); `placement` `responsive` (a bottom sheet under 640 px, centered above), `center` or `bottom`; `size`, `showClose`, `closeLabel`, `container`. Native: a bottom sheet you can drag down to close, or `placement="center"`; the back button closes it. Native now needs `react-native-safe-area-context` (a new peer dependency) to keep the sheet clear of the home indicator.

### Patch Changes

- @bilursag/solidui-tokens@0.4.0

## 0.3.0

### Minor Changes

- 0afb544: Button: `shape="rounded"` (rounded corners instead of a pill; a square with `size="icon"`) and a `tinted` variant (brand tint + brand ink). New tokens `brand-tint-hover` and `brand-tint-press`, derived so `brand-ink` keeps AA on them; `brand-ink` itself is unchanged.
- 349565f: Checkbox and RadioGroup / RadioGroupItem (web + native). Checkbox: `checked` (`boolean | 'indeterminate'`), `defaultChecked`, `onCheckedChange`; RadioGroup: `value`, `defaultValue`, `onValueChange`, `orientation`. Sizes `sm` (20 px) and `md` (24 px), both work inside `<Field>`. On the web they are real inputs (forms, labels, required and arrow keys work natively); on native they take `label` and `description` and the whole row is pressable. Field (web) now gives its label an id, so a RadioGroup inside it is named by aria-labelledby.
- 2426abd: SolidUI has its own default brand: the ink of its logo, `#181b1d` with white text in light mode and near-white `#f3f4f6` with near-black text in dark mode (`DEFAULT_BRAND`, new `DEFAULT_BRAND_DARK`). It replaces the indigo `#4b48e0`; to keep it, pass `createTheme({ brand: '#4b48e0' })` or run `npx @bilursag/solidui-tokens theme --brand "#4b48e0"`. Near-black and near-white brands now get a visible hover and press (they move toward the text color, within its contrast), and near-gray brands keep their hue in the gradient instead of turning violet.
- 0afb544: Switch (web + native): `checked` / `defaultChecked` / `onCheckedChange`, sizes `sm` and `md`, works inside `<Field>`. The thumb slides on the spring and stretches while pressed; on native, a selection haptic and a 44 px touch target. New contrast check: `on-brand` on `ink-3` (the thumb on the off track).

### Patch Changes

- Updated dependencies [0afb544]
- Updated dependencies [2426abd]
- Updated dependencies [0afb544]
  - @bilursag/solidui-tokens@0.3.0

## 0.2.1

### Patch Changes

- @bilursag/solidui-tokens@0.2.1

## 0.2.0

### Minor Changes

- 0125471: New `QuantityStepper` (web and React Native): the number rolls up or down with each change, and at a limit it shakes (with a warning buzz on phones) instead of doing nothing. On React Native it is a single "adjustable" element for VoiceOver and TalkBack, with a selection tick on each change.

  `Button` with `loading` now crossfades: the label fades out while the spinner grows in, instead of a hard swap.

  All motion follows the reduced-motion setting. The web animations live in `styles.css` / `no-fonts.css`, so keep importing one of them.

### Patch Changes

- @bilursag/solidui-tokens@0.2.0
