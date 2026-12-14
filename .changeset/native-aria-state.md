---
'@bilursag/solidui-native': patch
---

Accessibility state now reaches the web. Components set `aria-*` props instead of `accessibilityState`, `accessibilityValue`, `accessibilityElementsHidden`, `importantForAccessibility`, `accessibilityViewIsModal` and `accessibilityLiveRegion`: React Native reads both, but React Native Web only turns `aria-*` into DOM attributes, so checked, selected, expanded and busy states, hidden backdrops and modal sheets were lost there. On the web the current page of NavItem, Pagination and BreadcrumbPage is `aria-current="page"`, and the chosen Calendar day and Select option are `aria-pressed`. QuantityStepper on the web is a named group with labelled − and + buttons (new `decrementLabel` and `incrementLabel`, as in `@bilursag/solidui-react`) and announces its number. Dialog and Tooltip backdrops are out of the tab order.
