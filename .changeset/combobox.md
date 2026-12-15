---
"@bilursag/solidui-react": minor
"@bilursag/solidui-native": minor
---

Add Combobox, to pick one option from a long list by typing. The field looks like Select's, and the list has a search box on top: typing filters it, ignoring case and accents, and an item's `keywords` find it too. The chosen option is ticked. Parts: `ComboboxTrigger` with `ComboboxValue`, then `ComboboxContent` with `ComboboxInput`, `ComboboxList`, `ComboboxEmpty`, `ComboboxGroup`, `ComboboxSeparator` and `ComboboxItem`. Inside a Field it takes the label, the hint and the error. `search`, `onSearchChange` and `shouldFilter={false}` let you filter yourself, for instance with results from a server. On the web it's built on Popover and Command: ↑ ↓ move through the list, Enter picks, the chosen option is highlighted when it opens again, and `name` adds a hidden form input. On React Native the list opens in a bottom sheet whose search box takes the keyboard.

Command: when nothing is highlighted yet, an item marked `data-checked` is highlighted first and scrolled into view, instead of the first item. Combobox uses this for the chosen option.
