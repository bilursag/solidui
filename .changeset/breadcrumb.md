---
"@bilursag/solidui-react": minor
"@bilursag/solidui-native": minor
---

Add Breadcrumb: where the current page sits in the site. The parts are `Breadcrumb`, `BreadcrumbList`, `BreadcrumbItem`, `BreadcrumbLink`, `BreadcrumbPage`, `BreadcrumbSeparator` and `BreadcrumbEllipsis`, the same as in shadcn. On the web it's a nav named "Breadcrumb" around an ordered list. Links highlight on hover and take your router's Link with `asChild`; the current page has `aria-current="page"`. Long labels end in an ellipsis. Separators are a chevron or your own text, hidden from screen readers. `BreadcrumbEllipsis` is a button that can open a DropdownMenu with the folded levels. On React Native, links take `onPress` (or `<Link asChild>` with Expo Router) and an `icon`, and the current screen is announced as selected.
