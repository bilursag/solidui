# @bilursag/solidui-native

[SolidUI](https://solidui.fmnzs.dev) for React Native (NativeWind v4 + Reanimated): Accordion, Alert, Avatar, Badge, BrandGradient, Breadcrumb, Button, Calendar, Card, Checkbox, Combobox, Command, DatePicker, Dialog, DropdownMenu, Empty, FileUpload, Input + Field + Fieldset, InputOTP, Kbd, Navbar, NavItem, Pagination, Popover, Progress, QuantityStepper, RadioGroup, SegmentedControl, Select, Separator, Skeleton, Slider, Spinner, Switch, Table, Tabs, TagInput, Text, Textarea, ThemeProvider, TimePicker, Toast, Toggle + ToggleGroup and Tooltip — the same API and look as `@bilursag/solidui-react`.

```bash
npx expo install @bilursag/solidui-native nativewind react-native-reanimated react-native-worklets expo-haptics expo-linear-gradient expo-font react-native-safe-area-context
```

```js
// tailwind.config.js
module.exports = {
  content: ['./App.tsx', './src/**/*.{ts,tsx}', './node_modules/@bilursag/solidui-native/lib/**/*.js'],
  presets: [require('nativewind/preset'), require('@bilursag/solidui-native/tailwind-preset')],
};
```

```tsx
import { Button, ThemeProvider, createTheme } from '@bilursag/solidui-native';
import { fonts } from '@bilursag/solidui-native/fonts'; // useFonts(fonts)

const theme = createTheme({ brand: '#0a7d5a' });

<ThemeProvider scheme="light" theme={theme}>
  <Button>Continue</Button>
</ThemeProvider>
```

Full setup, docs and live examples: https://solidui.fmnzs.dev (source: https://github.com/bilursag/solidui)

MIT — see [LICENSE](LICENSE). Fonts: SIL OFL 1.1 (assets/fonts).
