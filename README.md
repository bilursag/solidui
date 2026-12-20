# SolidUI

Soft, borderless, pill-shaped components for **React** (Tailwind CSS v4) and **React Native** (NativeWind), built on one set of design tokens. Give it your brand color and it derives the rest of the palette, then checks every text/background pair against WCAG AA.

**Docs, live examples and the theme builder: [solidui.fmnzs.dev](https://solidui.fmnzs.dev)**

| Package | What it is |
|---|---|
| [`@bilursag/solidui-tokens`](packages/tokens) | Colors, type scale, radii, motion; `createTheme`, the contrast checker and the theme CLI |
| [`@bilursag/solidui-react`](packages/react) | Web components: Accordion, Alert, Avatar, Badge, Breadcrumb, Button, Calendar, Card, Checkbox, Combobox, Command, DatePicker, Dialog, DropdownMenu, Empty, FileUpload, Input + Field + Fieldset, InputOTP, Kbd, Navbar, NavItem, Pagination, Popover, Progress, QuantityStepper, RadioGroup, SegmentedControl, Select, Separator, Sidebar, Skeleton, Slider, Spinner, Switch, Table, Tabs, TagInput, Textarea, TimePicker, Toast, Toggle + ToggleGroup, Tooltip; marketing sections: Hero, Section, Feature, Bento, LogoCloud, Stats, Steps, Testimonial, Rating, PricingCard, CtaBanner, Footer, BrowserFrame and PhoneFrame |
| [`@bilursag/solidui-native`](packages/native) | The same components for React Native, plus Text, ThemeProvider and BrandGradient |

## Web (React + Tailwind CSS v4)

```bash
npm install @bilursag/solidui-react
# or: yarn add @bilursag/solidui-react · pnpm add @bilursag/solidui-react
```

In your Tailwind entry CSS:

```css
@import "tailwindcss";
@import "@bilursag/solidui-react/styles.css";
```

```tsx
import { Button, Card, CardHeader, CardTitle, Field, Input } from '@bilursag/solidui-react';

export function SignUp() {
  return (
    <Card>
      <CardHeader><CardTitle>Create an account</CardTitle></CardHeader>
      <Field label="Email" hint="We never share it.">
        <Input type="email" placeholder="you@example.com" />
      </Field>
      <Button block>Continue</Button>
    </Card>
  );
}
```

- Dark mode: add the `dark` class to `<html>` (or any ancestor). `light` forces light mode inside a dark area.
- Next.js App Router: the components are marked `'use client'`, so they work from Server Components.
- Your own fonts: import `@bilursag/solidui-react/no-fonts.css` instead and set `--sui-font-rounded` / `--sui-font-heading`.

## React Native (Expo + NativeWind v4)

```bash
npx expo install @bilursag/solidui-native nativewind react-native-reanimated react-native-worklets expo-haptics expo-linear-gradient expo-font react-native-safe-area-context
npm install -D tailwindcss@^3.4
```

`tailwind.config.js`:

```js
module.exports = {
  content: [
    './App.tsx',
    './src/**/*.{ts,tsx}',
    './node_modules/@bilursag/solidui-native/lib/**/*.js', // the classes SolidUI uses
  ],
  presets: [require('nativewind/preset'), require('@bilursag/solidui-native/tailwind-preset')],
};
```

Set up NativeWind as usual (`babel.config.js` with `jsxImportSource: 'nativewind'`, `metro.config.js` with `withNativeWind`, a `global.css` with the three `@tailwind` directives). Passing `inlineRem: 16` to `withNativeWind` makes rem-based spacing match the web.

```tsx
import './global.css';
import { useFonts } from 'expo-font';
import { useColorScheme } from 'react-native';
import { Button, ThemeProvider } from '@bilursag/solidui-native';
import { fonts } from '@bilursag/solidui-native/fonts';

export default function App() {
  const [loaded] = useFonts(fonts);
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  if (!loaded) return null;
  return (
    <ThemeProvider scheme={scheme}>
      <Button onPress={() => {}}>Continue</Button>
    </ThemeProvider>
  );
}
```

## Theming

The default brand is SolidUI's own ink: `#181b1d` with white text, and near-white `#f3f4f6` with near-black text in dark mode. Neutrals and status colors stay fixed; the brand group (`brand`, hover, press, tint, ink, `on-brand`, focus, gradient) is derived from one color, and text on it switches between white and near-black to keep its contrast.

**Web**: generate the CSS once and import it after SolidUI:

```bash
npx @bilursag/solidui-tokens theme --brand "#0a7d5a" --out src/solidui-theme.css
# ✓ 56 contrast checks pass (WCAG AA)
```

```css
@import "tailwindcss";
@import "@bilursag/solidui-react/styles.css";
@import "./solidui-theme.css";
```

**Native**: build the theme in JS and pass it to the provider.

```tsx
import { createTheme, ThemeProvider } from '@bilursag/solidui-native';

const theme = createTheme({ brand: '#0a7d5a' }); // outside render

<ThemeProvider scheme={scheme} theme={theme}>…</ThemeProvider>
```

`createTheme` options: `brand` (one hex, or `{ light, dark }`), `accent` (second gradient color), `colors` (exact overrides per token and scheme) and `fonts` (web font stacks). Use `checkContrast(theme)` to see every pair and its ratio.

## Development

```bash
npm install
npm run build        # tokens → react → native
npm test             # token and theme tests
npm run typecheck
npm run dev -w docs           # docs site: landing, /docs and the /theme builder (localhost:3000)
npm run start -w playground   # Expo app with every native component
```

Releases use [Changesets](https://github.com/changesets/changesets): run `npx changeset`, merge the "Version packages" PR, and CI publishes to npm.

## Credits

The visual language and spring curve come from [Plush UI](https://github.com/dominikmartn/plush-ui) by Dominik Martin (MIT). Open Runde and Montserrat are under the SIL Open Font License 1.1. See [LICENSE](LICENSE).
