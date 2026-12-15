---
"@bilursag/solidui-react": minor
"@bilursag/solidui-native": minor
---

Add TagInput: a text box that turns what you type into tags, such as topics, labels or email addresses. Enter (the return key on React Native) or a comma adds one, and pasting "a, b, c" or a list on several lines adds them all; `delimiters` changes the characters. Each tag is a chip with an ✕. Backspace in the empty box removes the last tag; on the web ← moves to the tags, where Backspace or Delete removes the one in focus. Repeats are turned down ignoring case (`allowDuplicates` lets them in), and so are tags that `validate` refuses or past `max`: `onReject` says why, after `onValueChange`, and the text stays in the box to fix. `addOnBlur` (on by default) adds what's typed when the box loses focus. `name` sends one form value per tag on the web. Looks like Input, with `size`, `invalid` and `disabled`; inside a Field it takes the label, the hint and the error. Screen readers hear each tag added or removed; `labels` translates that and the ✕ button's name.
