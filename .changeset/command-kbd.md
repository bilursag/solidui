---
"@bilursag/solidui-react": minor
"@bilursag/solidui-native": minor
---

New `Command`, `CommandDialog` and `Kbd`. Command is a search field over a list of places and actions. Typing filters the list, ignoring case and accents, and `keywords` add synonyms. ↑ ↓ move the highlight and Enter runs it while focus stays in the field. Groups with no matches hide, `CommandEmpty` shows when nothing matches, and `shouldFilter={false}` lets you filter results from a server yourself. `CommandDialog` puts it near the top of the screen as a ⌘K palette: `shortcut="mod+k"` opens and closes it from anywhere, and the search starts empty each time. On React Native it is a bottom sheet that brings the keyboard up. `Kbd` draws keys and shortcuts as hints: `keys="mod+k"` becomes ⌘ K on Apple devices and Ctrl K elsewhere, and screen readers hear the key names. On the web, `useShortcut` runs a handler when the keys are pressed anywhere on the page; shortcuts without ⌘, Ctrl or Alt don't fire while you type in a field.
