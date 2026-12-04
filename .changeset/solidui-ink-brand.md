---
"@bilursag/solidui-tokens": minor
"@bilursag/solidui-react": minor
"@bilursag/solidui-native": minor
---

SolidUI has its own default brand: the ink of its logo, `#181b1d` with white text in light mode and near-white `#f3f4f6` with near-black text in dark mode (`DEFAULT_BRAND`, new `DEFAULT_BRAND_DARK`). It replaces the indigo `#4b48e0`; to keep it, pass `createTheme({ brand: '#4b48e0' })` or run `npx @bilursag/solidui-tokens theme --brand "#4b48e0"`. Near-black and near-white brands now get a visible hover and press (they move toward the text color, within its contrast), and near-gray brands keep their hue in the gradient instead of turning violet.
