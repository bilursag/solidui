import { cn } from '@bilursag/solidui-react';

/*
 * Server-side code rendering for the homepage's cross-platform examples: a
 * small TSX highlighter (enough for the short, known examples, not a general
 * parser) and a line alignment of two versions of a file. Runs on the server
 * only, so no highlighter ships to the browser; the client gets the finished
 * markup.
 */

type Kind = 'keyword' | 'string' | 'tag' | 'type' | 'attr' | 'number' | 'punct' | 'comment' | 'text' | 'plain';
type Token = { kind: Kind; value: string };

const keywords = new Set([
  'import', 'from', 'export', 'default', 'function', 'return', 'const', 'let', 'async', 'await', 'try', 'catch',
  'finally', 'type', 'interface', 'if', 'else', 'new', 'true', 'false', 'null', 'undefined', 'void',
]);

/**
 * Splits TSX into tokens. A stack of modes tells JSX apart from code: a tag
 * (`<Button …>`), an element's children (text), and `{…}` expressions inside
 * either. A `<` right after a name is a generic (`Promise<void>`), not a tag.
 */
export function tokenize(source: string): Token[] {
  const out: Token[] = [];
  type Mode = { m: 'code' } | { m: 'brace' } | { m: 'tag'; closing: boolean; named: boolean } | { m: 'children' };
  const stack: Mode[] = [{ m: 'code' }];
  const top = () => stack[stack.length - 1];
  const push = (kind: Kind, value: string) => out.push({ kind, value });
  let i = 0;
  const lastSignificant = () => {
    for (let k = out.length - 1; k >= 0; k--) {
      const v = out[k].value.trimEnd();
      if (v) return v[v.length - 1];
    }
    return '';
  };

  while (i < source.length) {
    const mode = top();
    const rest = source.slice(i);

    if (mode.m === 'children') {
      if (rest[0] === '<') {
        const closing = rest[1] === '/';
        push('punct', closing ? '</' : '<');
        i += closing ? 2 : 1;
        stack.push({ m: 'tag', closing, named: false });
      } else if (rest[0] === '{') {
        push('punct', '{');
        i += 1;
        stack.push({ m: 'brace' });
      } else {
        const text = /^[^<{]+/.exec(rest)![0];
        push('text', text);
        i += text.length;
      }
      continue;
    }

    if (mode.m === 'tag') {
      const ws = /^\s+/.exec(rest);
      if (ws) { push('plain', ws[0]); i += ws[0].length; continue; }
      if (rest.startsWith('/>')) {
        push('punct', '/>');
        i += 2;
        stack.pop();
        continue;
      }
      if (rest[0] === '>') {
        push('punct', '>');
        i += 1;
        stack.pop();
        // An opening tag starts its children; a closing tag ends its parent's.
        if (mode.closing) stack.pop();
        else stack.push({ m: 'children' });
        continue;
      }
      if (rest[0] === '{') { push('punct', '{'); i += 1; stack.push({ m: 'brace' }); continue; }
      const str = /^("[^"]*"|'[^']*')/.exec(rest);
      if (str) { push('string', str[0]); i += str[0].length; continue; }
      const name = /^[A-Za-z_$][\w$.-]*/.exec(rest);
      if (name) {
        push(mode.named ? 'attr' : 'tag', name[0]);
        mode.named = true;
        i += name[0].length;
        continue;
      }
      push('punct', rest[0]);
      i += 1;
      continue;
    }

    // Code, at the top or inside {…}.
    const ws = /^\s+/.exec(rest);
    if (ws) { push('plain', ws[0]); i += ws[0].length; continue; }
    const comment = /^\/\/[^\n]*/.exec(rest);
    if (comment) { push('comment', comment[0]); i += comment[0].length; continue; }
    const str = /^('(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"|`(?:\\.|[^`\\])*`)/.exec(rest);
    if (str) { push('string', str[0]); i += str[0].length; continue; }
    if (rest[0] === '<' && /^<[A-Za-z/>]/.test(rest) && !/[\w$)\]]/.test(lastSignificant())) {
      if (rest[1] === '>') {
        // A fragment, <>.
        push('punct', '<>');
        i += 2;
        stack.push({ m: 'children' });
        continue;
      }
      push('punct', '<');
      i += 1;
      stack.push({ m: 'tag', closing: false, named: false });
      continue;
    }
    if (mode.m === 'brace' && rest[0] === '{') { push('punct', '{'); i += 1; stack.push({ m: 'brace' }); continue; }
    if (mode.m === 'brace' && rest[0] === '}') { push('punct', '}'); i += 1; stack.pop(); continue; }
    const num = /^\d[\d_.]*/.exec(rest);
    if (num) { push('number', num[0]); i += num[0].length; continue; }
    const word = /^[A-Za-z_$][\w$]*/.exec(rest);
    if (word) {
      const w = word[0];
      push(keywords.has(w) ? 'keyword' : /^[A-Z]/.test(w) ? 'type' : 'plain', w);
      i += w.length;
      continue;
    }
    push('punct', rest.startsWith('=>') ? '=>' : rest[0]);
    i += rest.startsWith('=>') ? 2 : 1;
  }

  return out;
}

/** The tokens, line by line. */
export function toLines(source: string): Token[][] {
  const lines: Token[][] = [[]];
  for (const token of tokenize(source)) {
    token.value.split('\n').forEach((part, n) => {
      if (n > 0) lines.push([]);
      if (part) lines[lines.length - 1].push({ kind: token.kind, value: part });
    });
  }
  return lines;
}

/**
 * Lines up two versions of a file (a longest common subsequence of their
 * lines). Each row holds a line of each side or nothing; rows where the two
 * sides differ are marked, and a side with fewer differing lines gets empty
 * rows so the rest stays level.
 */
export function alignLines(a: string[], b: string[]) {
  const dp = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }
  const rows: { a: number | null; b: number | null; same: boolean }[] = [];
  let i = 0;
  let j = 0;
  let onlyA: number[] = [];
  let onlyB: number[] = [];
  const flush = () => {
    for (let k = 0; k < Math.max(onlyA.length, onlyB.length); k++) {
      rows.push({ a: onlyA[k] ?? null, b: onlyB[k] ?? null, same: false });
    }
    onlyA = [];
    onlyB = [];
  };
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && a[i] === b[j]) {
      flush();
      rows.push({ a: i++, b: j++, same: true });
    } else if (j >= b.length || (i < a.length && dp[i + 1][j] >= dp[i][j + 1])) {
      onlyA.push(i++);
    } else {
      onlyB.push(j++);
    }
  }
  flush();
  return rows;
}

// Restrained colors on the graphite surface; each passes 7:1 against it.
const kindClass: Record<Kind, string> = {
  keyword: 'text-[#c8b9f2]',
  string: 'text-[#a9d6b2]',
  tag: 'text-[#9dc6f0]',
  type: 'text-[#9dc6f0]',
  attr: 'text-[#e6cb98]',
  number: 'text-[#efb995]',
  punct: 'text-ink-2',
  comment: 'italic text-ink-3',
  text: 'text-ink',
  plain: 'text-ink',
};

/**
 * One side of a comparison: numbered lines, the platform-specific ones marked
 * with a bar on the left and a lighter row, and empty rows where the other side
 * has extra lines (only while both sides show, from 1280 px). The markers are
 * hidden from screen readers; the list of differences under the code says the
 * same in words.
 */
export function CodeLines({
  source,
  rows,
  side,
  label,
}: {
  source: string;
  rows: ReturnType<typeof alignLines>;
  side: 'a' | 'b';
  label: string;
}) {
  const lines = toLines(source);
  return (
    <pre
      tabIndex={0}
      aria-label={label}
      className="overflow-x-auto py-4 font-mono text-[0.75rem] leading-[1.75] outline-none [scrollbar-width:thin] focus-visible:outline-solid focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus sm:text-[0.8125rem]"
    >
      <code className="block w-max min-w-full">
        {rows.map((row, r) => {
          const n = row[side];
          const marked = !row.same;
          if (n === null) {
            return (
              <span
                key={r}
                aria-hidden
                className="block select-none bg-white/[0.035] shadow-[inset_2px_0_0_var(--sui-ink-3)] max-xl:hidden"
              >
                {'\u00a0'}
              </span>
            );
          }
          return (
            <span
              key={r}
              data-marked={marked || undefined}
              className={cn('flex pr-5', marked && 'bg-white/[0.045] shadow-[inset_2px_0_0_var(--sui-ink-2)]')}
            >
              <span aria-hidden className={cn('w-4 shrink-0 select-none sm:w-12 sm:pr-5 sm:text-right', marked ? 'sm:text-ink-2' : 'sm:text-ink-3')}>
                <span className="max-sm:hidden">{n + 1}</span>
              </span>
              <span className="whitespace-pre">
                {lines[n].length === 0
                  ? '\u00a0'
                  : lines[n].map((t, k) => (
                      <span key={k} className={kindClass[t.kind]}>
                        {t.value}
                      </span>
                    ))}
              </span>
            </span>
          );
        })}
      </code>
    </pre>
  );
}
