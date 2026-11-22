# @solidui/native

[SolidUI](https://github.com/bilursag/solidui) for React Native (NativeWind v4 + Reanimated): Text, Button, Input + Field, Card, Badge, BrandGradient and ThemeProvider — the same API and look as `@solidui/react`.

```bash
npx expo install @solidui/native nativewind react-native-reanimated react-native-worklets expo-haptics expo-linear-gradient expo-font
```

```js
// tailwind.config.js
module.exports = {
  content: ['./App.tsx', './src/**/*.{ts,tsx}', './node_modules/@solidui/native/lib/**/*.js'],
  presets: [require('nativewind/preset'), require('@solidui/native/tailwind-preset')],
};
```

```tsx
import { Button, ThemeProvider, createTheme } from '@solidui/native';
import { fonts } from '@solidui/native/fonts'; // useFonts(fonts)

const theme = createTheme({ brand: '#0a7d5a' });

<ThemeProvider scheme="light" theme={theme}>
  <Button>Continue</Button>
</ThemeProvider>
```

Full setup: https://github.com/bilursag/solidui

MIT — see [LICENSE](LICENSE). Fonts: SIL OFL 1.1 (assets/fonts).
