# @bilursag/solidui-react

[SolidUI](https://solidui.fmnzs.dev) for React and Tailwind CSS v4: Accordion, Alert, Avatar, Badge, Breadcrumb, Button, Calendar, Card, Checkbox, Combobox, Command, DatePicker, Dialog, DropdownMenu, Empty, FileUpload, Input + Field + Fieldset, InputOTP, Kbd, Navbar, NavItem, Pagination, Popover, Progress, QuantityStepper, RadioGroup, SegmentedControl, Select, Separator, Sidebar, Skeleton, Slider, Spinner, Switch, Table, Tabs, TagInput, Textarea, TimePicker, Toast, Toggle + ToggleGroup and Tooltip, plus marketing sections for landing pages: Hero, Section, Feature, Bento, LogoCloud, Stats, Steps, Testimonial, Rating, PricingCard, CtaBanner, Footer, BrowserFrame and PhoneFrame. Soft surfaces, pill-shaped controls, spring motion and WCAG-checked themes.

```bash
npm install @bilursag/solidui-react
```

```css
/* your Tailwind entry CSS */
@import "tailwindcss";
@import "@bilursag/solidui-react/styles.css";
```

```tsx
import { Button } from '@bilursag/solidui-react';

<Button>Continue</Button>
```

The marketing sections share the theme but have their own editorial look: Geist, small radii and hairlines. Components inside them (a Button in a Hero) take it too; add `className="sui-marketing"` to your own wrapper to bring others in, and `className="sui-core"` to give the core look back to a product shown inside one (an app in a `BrowserFrame`). See [MARKETING_DESIGN.md](MARKETING_DESIGN.md).

Re-brand with `npx @bilursag/solidui-tokens theme --brand "#0a7d5a" --out solidui-theme.css` and import that file after the styles. Docs, live examples and the theme builder: https://solidui.fmnzs.dev

MIT — see [LICENSE](LICENSE).
