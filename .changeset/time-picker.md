---
"@bilursag/solidui-react": minor
"@bilursag/solidui-native": minor
---

Add TimePicker: a field that opens a panel to pick a time of day, with a column of hours, one of minutes, and AM/PM where the locale writes times that way. It looks like DatePicker and writes the time in the locale's words, but the value is always `"HH:mm"` on a 24-hour clock, like `<input type="time">`, and `name` sends it with a form (web). Picking in a column changes the time at once; Done, Enter, Escape or a click outside close it. `minuteStep` (5 by default), `min` and `max` (hours and minutes outside are off; on a 12-hour clock an hour switches to the half of the day that allows it), `hourCycle` (12 or 24, else the locale's), `locale`, `labels` to translate, and `size`, `invalid` and `disabled` as on DatePicker. From the keyboard, ↑ ↓ pick in a column and ← → move between columns. Inside a Field it takes the label and the error. On React Native the columns open in a bottom sheet, with a selection haptic.
