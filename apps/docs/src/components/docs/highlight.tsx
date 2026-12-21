import * as React from 'react';
import { tokenize } from '@/components/home/code-lines';

/*
 * Syntax colors for the docs code blocks. TSX goes through the homepage's
 * small tokenizer (home/code-lines.tsx, no dependency); shell and CSS only
 * mark comments and strings. Colors are CSS variables per scheme
 * (app/globals.css, --doc-syn-*), each at 5:1 or more on the code surface.
 */

export type CodeLang = 'tsx' | 'bash' | 'css' | 'text';

const tsxClass: Record<ReturnType<typeof tokenize>[number]['kind'], string> = {
  keyword: 'text-(--doc-syn-keyword)',
  string: 'text-(--doc-syn-string)',
  tag: 'text-(--doc-syn-tag)',
  type: 'text-(--doc-syn-tag)',
  attr: 'text-(--doc-syn-attr)',
  number: 'text-(--doc-syn-number)',
  punct: 'text-(--doc-syn-muted)',
  comment: 'text-(--doc-syn-muted) italic',
  text: '',
  plain: '',
};

/** Comments and quoted strings, for shell and CSS. */
function lightTokens(code: string, lang: 'bash' | 'css'): { cls: string; value: string }[] {
  const pattern = lang === 'bash' ? /(#[^\n]*)|("[^"\n]*"|'[^'\n]*')/g : /(\/\*[\s\S]*?\*\/)|("[^"\n]*"|'[^'\n]*')/g;
  const out: { cls: string; value: string }[] = [];
  let last = 0;
  for (const m of code.matchAll(pattern)) {
    // In shell, # only starts a comment at the start of a line or after a space.
    if (lang === 'bash' && m[1] && m.index > 0 && !/\s/.test(code[m.index - 1])) continue;
    if (m.index > last) out.push({ cls: '', value: code.slice(last, m.index) });
    out.push({ cls: m[1] ? 'text-(--doc-syn-muted) italic' : 'text-(--doc-syn-string)', value: m[0] });
    last = m.index + m[0].length;
  }
  if (last < code.length) out.push({ cls: '', value: code.slice(last) });
  return out;
}

export function Highlighted({ code, lang = 'tsx' }: { code: string; lang?: CodeLang }) {
  if (lang === 'text') return <>{code}</>;
  const tokens =
    lang === 'tsx'
      ? tokenize(code).map((t) => ({ cls: tsxClass[t.kind], value: t.value }))
      : lightTokens(code, lang);
  return (
    <>
      {tokens.map((t, i) => (t.cls ? <span key={i} className={t.cls}>{t.value}</span> : <React.Fragment key={i}>{t.value}</React.Fragment>))}
    </>
  );
}
