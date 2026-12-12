---
"@bilursag/solidui-react": patch
---

Open Runde now ships split by script with a unicode-range per file, so a page in a Latin script downloads about 27 KB per weight instead of the whole ~160 KB font. No glyph was removed: Latin Extended, Vietnamese, Cyrillic, Greek and symbols load only when the text uses them. `@fontsource/open-runde` is no longer a dependency.
