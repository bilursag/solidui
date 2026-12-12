---
"@bilursag/solidui-react": minor
"@bilursag/solidui-native": minor
---

Select, Tabs and Toast (web + native).

- Select, SelectTrigger, SelectValue, SelectContent, SelectItem, SelectGroup, SelectLabel, SelectSeparator. The trigger looks like Input (`size`, `invalid`, an icon) and works inside `<Field>`. Web: built on Radix Select (new dependency `@radix-ui/react-select`): typeahead, arrow keys and a hidden native select for forms; the list grows in from the trigger on the spring; `position` (`popper` | `item-aligned`) and `container` on SelectContent. Native: the list opens in a bottom sheet with the chosen option ticked and a selection haptic; `title` on SelectContent.
- Tabs, TabsList, TabsTrigger, TabsContent. The list is SegmentedControl's track (`size`, `shape`, `block`), so the thumb slides on the spring; the panel fades in. Web: built on Radix Tabs (new dependency `@radix-ui/react-tabs`). Native: screen readers hear tabs; a selection haptic.
- Toast: place `<Toaster />` once and call `toast()`, `toast.success()`, `toast.error()` or `toast.dismiss()` from anywhere. Variants `default`, `success` and `danger`, an optional icon and one action; at most three on screen. Web: built on Radix Toast (new dependency `@radix-ui/react-toast`): announced to screen readers, paused while hovered or focused, swipe to dismiss, F8 jumps to them; `position` `bottom`, `top`, `bottom-right` or `top-right`. Native: springs in from the bottom or top, success and error haptics, announced to screen readers, swipe sideways to dismiss.
