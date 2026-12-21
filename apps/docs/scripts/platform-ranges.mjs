/**
 * Which platform a piece of a page's source belongs to, for the search index
 * (search-index.mjs): React or React Native content sits inside
 * <PlatformOnly platform="…">. No side effects, so tests can import it.
 */

/** The stretches of a source inside <PlatformOnly platform="…">…</PlatformOnly>, nesting included. */
export function platformRanges(source) {
  const ranges = [];
  const stack = [];
  for (const m of source.matchAll(/<PlatformOnly\b[^>]*?\splatform="(react|native)"[^>]*>|<\/PlatformOnly>/g)) {
    if (m[0].startsWith('</')) {
      const open = stack.pop();
      if (open) ranges.push({ start: open.start, end: m.index, platform: open.platform });
    } else {
      stack.push({ start: m.index, platform: m[1] });
    }
  }
  return ranges;
}

/** The platform of the content at `index`: the innermost PlatformOnly around it, if any. */
export const platformAt = (ranges, index) =>
  ranges.filter((r) => r.start <= index && index < r.end).sort((a, b) => b.start - a.start)[0]?.platform;
