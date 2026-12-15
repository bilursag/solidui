/** Which characters a slot takes: digits (the default), letters and digits, or your own test for one character. */
export type InputOTPPattern = 'digits' | 'alphanumeric' | RegExp;

/** One character at a time, against the pattern. Internal. */
export function otpCharTest(pattern: InputOTPPattern = 'digits'): (char: string) => boolean {
  if (pattern === 'digits') return (c) => c >= '0' && c <= '9';
  if (pattern === 'alphanumeric') return (c) => /^[A-Za-z0-9]$/.test(c);
  // Without the g and y flags, so test() doesn't keep a position between calls.
  const re = new RegExp(pattern.source, pattern.flags.replace(/[gy]/g, ''));
  return (c) => re.test(c);
}

/** The characters of `text` that the pattern takes, up to `length`: "123 456" and "123-456" both give "123456". Internal. */
export function otpSanitize(text: string, length: number, test: (char: string) => boolean) {
  return Array.from(text).filter(test).join('').slice(0, length);
}

/** The slot indexes a separator goes after, from `groups`: [3, 3] → {2}. Internal. */
export function otpSeparatorsAfter(groups: number[] | undefined, length: number) {
  const after = new Set<number>();
  if (!groups) return after;
  let end = 0;
  for (const g of groups.slice(0, -1)) {
    end += g;
    if (end > 0 && end < length) after.add(end - 1);
  }
  return after;
}
