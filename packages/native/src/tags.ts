/**
 * TagInput's rules: how typed or pasted text becomes tags, and which ones get in.
 * The same file lives in @bilursag/solidui-react (src/lib/tags.ts).
 */

/** Why a tag was not added. */
export type TagRejectReason = 'invalid' | 'duplicate' | 'max';

export interface TagRules {
  max?: number;
  allowDuplicates?: boolean;
  validate?: (tag: string, tags: string[]) => boolean;
}

/** Splits text on the delimiters and on line breaks, trimmed, empty pieces dropped. */
export function splitTags(text: string, delimiters: string[]) {
  const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = ['[\\n\\r]', ...delimiters.filter(Boolean).map(escape)];
  return text
    .split(new RegExp(parts.join('|')))
    .map((t) => t.trim())
    .filter(Boolean);
}

/** Whether `text` holds a delimiter or a line break, so it ends a tag. */
export function endsTag(text: string, delimiters: string[]) {
  return /[\n\r]/.test(text) || delimiters.some((d) => d && text.includes(d));
}

/**
 * Adds the pieces in order, past the rules: a repeat (ignoring case, also within
 * the pieces), one `validate` refuses, or one past `max` is turned down.
 */
export function addTags(tags: string[], pieces: string[], { max, allowDuplicates, validate }: TagRules) {
  const next = [...tags];
  const rejected: { tag: string; reason: TagRejectReason }[] = [];
  for (const tag of pieces) {
    const reason: TagRejectReason | null =
      max !== undefined && next.length >= max
        ? 'max'
        : !allowDuplicates && next.some((t) => t.toLowerCase() === tag.toLowerCase())
          ? 'duplicate'
          : validate && !validate(tag, next)
            ? 'invalid'
            : null;
    if (reason) rejected.push({ tag, reason });
    else next.push(tag);
  }
  return { next, added: next.slice(tags.length), rejected };
}
