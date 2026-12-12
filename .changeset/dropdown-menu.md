---
"@bilursag/solidui-react": minor
"@bilursag/solidui-native": minor
---

New `DropdownMenu`: a list of actions that opens from a button, with `DropdownMenuItem` (an icon, a shortcut hint and a `danger` variant), `DropdownMenuCheckboxItem`, `DropdownMenuRadioGroup` and `DropdownMenuRadioItem`, `DropdownMenuLabel`, `DropdownMenuGroup` and `DropdownMenuSeparator`. On the web it's built on Radix DropdownMenu, with keyboard navigation and typeahead, and grows in on the spring like Select's list. On React Native it opens as a bottom sheet, like an action sheet, and an item's `onSelect` runs once the sheet has closed, so it can open another dialog or navigate.
