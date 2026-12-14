---
"@bilursag/solidui-react": minor
"@bilursag/solidui-native": minor
---

Add Calendar and DatePicker, with no date library.

**Calendar** is a month of days for picking one day, or a range with `mode="range"` (`{ from, to }`).

- Month and weekday names come from `locale`, and so does the first day of the week. Where the platform can't tell, the week starts on Monday; `weekStartsOn` overrides it.
- `min`, `max` and `disabledDates` turn days off.
- The chosen day sits on the brand, a range is one tinted strip, and today has a dot.
- On the web it's a grid that works from the keyboard. The arrows move by day and week, Page Up/Down by month (with Shift, by year), and Home/End go to the ends of the week. While you choose the end of a range, the days up to the one under the pointer are shown as a preview.

**DatePicker** is a field that looks like Select and opens a Calendar. On the web it opens in a popover, with focus on the chosen day. On React Native it opens in a bottom sheet.

- It writes the date in the locale's format; `formatOptions` changes that.
- Picking a day, or the last day of a range, closes it.
- Inside a Field it takes the label and the error.
- On the web, `name` adds a hidden input for forms (2026-12-14).
- `labels` translates what screen readers hear.
- On React Native, days give on the spring when pressed, with a selection haptic.
