# @bilursag/solidui-tokens

## 0.17.0

## 0.16.0

## 0.15.0

### Minor Changes

- 91fc7fa: Controls are a step lower on a desktop. On the web, the control heights are now CSS variables (`--sui-control-xs` … `--sui-control-xl`) that step down where `desktopMedia` matches (a wide screen with a mouse or a trackpad), like the type scale already does: xs 32, sm 36, md 40, lg 44 and xl 48 px instead of 36, 44, 52, 56 and 64. Buttons, inputs, selects, the date picker, segmented controls, tabs, pagination and accordions shrink together, so they still line up. Phones, tablets and React Native keep the touch heights. The desktop heights are exported as `desktopSize`.

## 0.14.2

## 0.14.1

## 0.14.0

## 0.13.0

## 0.12.0

## 0.11.0

## 0.10.0

## 0.9.0

### Minor Changes

- b681818: On the web, text steps down one size on a desktop (a screen at least 768 px wide with a mouse or a trackpad), where the phone sizes read large: buttons 17 → 15 px, `body` 16 → 15, `body-sm` 15 → 14, `label` 14 → 13, `caption` 13 → 12 and `heading` 20 → 18. `display`, `title` and `micro` stay as they are. Phones, tablets and narrow windows keep the touch sizes, and inputs keep 16 px there so iOS doesn't zoom in when they get focus. Control heights don't change. React Native is unchanged.

  Each style in `typeScale` gains an optional `desktop` size, and `desktopMedia` is the media query. In `web.css` the `text-*` utilities now read `--sui-text-*` variables, so you can set your own sizes by overriding them.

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
