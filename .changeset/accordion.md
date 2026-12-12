---
"@bilursag/solidui-react": minor
"@bilursag/solidui-native": minor
---

Add Accordion: sections that open and close under their headings, with `type="single"` (and `collapsible`) or `type="multiple"`, a `filled` or `plain` variant, and an optional icon before each label. On the web it's built on Radix Accordion (keyboard navigation between headings, panels named by their headings, `headingLevel` to fit the page outline); on React Native the trigger reports its expanded state and the panel unmounts once closed. The panel's height grows in and the chevron turns over on the spring, instantly with reduced motion.
