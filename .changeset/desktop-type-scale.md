---
"@bilursag/solidui-tokens": minor
"@bilursag/solidui-react": minor
---

On the web, text steps down one size on a desktop (a screen at least 768 px wide with a mouse or a trackpad), where the phone sizes read large: buttons 17 → 15 px, `body` 16 → 15, `body-sm` 15 → 14, `label` 14 → 13, `caption` 13 → 12 and `heading` 20 → 18. `display`, `title` and `micro` stay as they are. Phones, tablets and narrow windows keep the touch sizes, and inputs keep 16 px there so iOS doesn't zoom in when they get focus. Control heights don't change. React Native is unchanged.

Each style in `typeScale` gains an optional `desktop` size, and `desktopMedia` is the media query. In `web.css` the `text-*` utilities now read `--sui-text-*` variables, so you can set your own sizes by overriding them.
