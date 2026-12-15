---
"@bilursag/solidui-react": minor
"@bilursag/solidui-native": minor
---

Add InputOTP: a one-time code, one character per slot. It is a single text field under the slots, so pasting the whole code, the code the phone offers from a text message (`autocomplete="one-time-code"`; `textContentType="oneTimeCode"` on iOS and `autoComplete="sms-otp"` on Android), screen readers and forms work as with any input. Typing fills the next slot and Backspace clears the last one. `length` (6 by default), `pattern` (`'digits'`, `'alphanumeric'` or a RegExp for one character; others are dropped, so a pasted 123-456 becomes 123456), `groups` to split the slots with a dash, `onComplete` when the last slot is filled, and `size` and `invalid` as on Input. Inside a Field it takes the label, the hint and the error. In a narrow container the slots shrink to fit.
