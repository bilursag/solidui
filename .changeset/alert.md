---
"@bilursag/solidui-react": minor
"@bilursag/solidui-native": minor
---

Add Alert: a message that stays in the page. Variants: default, brand, success, warning and danger (`destructive` is an alias). Each is tinted with its color and has a mark in front: a filled circle with an i, a tick or a !. Pass `icon` for your own icon, or `null` for none. Use `AlertTitle`, `AlertDescription` and `AlertActions` inside it, and `onDismiss` adds a close button (`dismissLabel` names it). Danger alerts are announced at once (role="alert" on the web, an assertive live region on Android); the rest are announced politely.
