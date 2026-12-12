# @bilursag/solidui-tokens

## 0.8.0

## 0.7.0

## 0.6.0

## 0.5.3

## 0.5.2

## 0.5.1

### Patch Changes

- 4e1a45d: The packages' homepage and READMEs now point to the docs site, https://solidui.fmnzs.dev.

## 0.5.0

## 0.4.0

## 0.3.0

### Minor Changes

- 0afb544: Button: `shape="rounded"` (rounded corners instead of a pill; a square with `size="icon"`) and a `tinted` variant (brand tint + brand ink). New tokens `brand-tint-hover` and `brand-tint-press`, derived so `brand-ink` keeps AA on them; `brand-ink` itself is unchanged.
- 2426abd: SolidUI has its own default brand: the ink of its logo, `#181b1d` with white text in light mode and near-white `#f3f4f6` with near-black text in dark mode (`DEFAULT_BRAND`, new `DEFAULT_BRAND_DARK`). It replaces the indigo `#4b48e0`; to keep it, pass `createTheme({ brand: '#4b48e0' })` or run `npx @bilursag/solidui-tokens theme --brand "#4b48e0"`. Near-black and near-white brands now get a visible hover and press (they move toward the text color, within its contrast), and near-gray brands keep their hue in the gradient instead of turning violet.
- 0afb544: Switch (web + native): `checked` / `defaultChecked` / `onCheckedChange`, sizes `sm` and `md`, works inside `<Field>`. The thumb slides on the spring and stretches while pressed; on native, a selection haptic and a 44 px touch target. New contrast check: `on-brand` on `ink-3` (the thumb on the off track).

## 0.2.1

## 0.2.0
