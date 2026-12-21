import { CodeFrame } from './code-frame';

/**
 * A code block on the docs pages that keep the original layout: the
 * documentation code frame (code-frame.tsx), with its file name or caption,
 * highlighting, copy button, and a keyboard-scrollable body when the code is
 * wider than the block. The rest of the site (home, theme builder) keeps
 * components/code.tsx, so it does not load the frame and the highlighter.
 */
export function CodeBlock({ code, title = 'Example', className }: { code: string; title?: string; className?: string }) {
  const lang = /\.css$/i.test(title) ? 'css' : /terminal|shell/i.test(title) ? 'bash' : 'tsx';
  return <CodeFrame code={code} title={title} lang={lang} className={className} />;
}
