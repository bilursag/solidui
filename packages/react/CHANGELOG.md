# @bilursag/solidui-react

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
