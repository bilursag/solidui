'use client';

import * as React from 'react';
import { cn } from '@bilursag/solidui-react';
import { createTheme, themeToCss, type ColorScheme } from '@bilursag/solidui-tokens';
import { blocks } from './blocks';
import { brands, isBrandKey, type BrandKey } from './brands';

/** What a BlockPreview sends to its iframe to switch the scheme or the brand without a reload. */
export type BlockConfig = { type: 'sui-block-config'; scheme: ColorScheme; brand: BrandKey };
/** What the iframe sends back whenever its content changes height. */
export type BlockHeight = { type: 'sui-block-height'; height: number };

/**
 * One marketing block alone on the page, for the docs' iframes. Its own document,
 * so the theme can be written as global CSS (themeToCss), nested .dark sections included.
 */
export function BlockFrame({ block, scheme: initialScheme, brand: initialBrand }: { block: string; scheme: ColorScheme; brand: BrandKey }) {
  const [scheme, setScheme] = React.useState(initialScheme);
  const [brand, setBrand] = React.useState(initialBrand);
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!el || window.parent === window) return;
    const post = () => window.parent.postMessage({ type: 'sui-block-height', height: el.offsetHeight } satisfies BlockHeight, window.location.origin);
    const ro = new ResizeObserver(post);
    ro.observe(el);
    post();
    const onMessage = (e: MessageEvent<BlockConfig>) => {
      if (e.origin !== window.location.origin || e.data?.type !== 'sui-block-config') return;
      setScheme(e.data.scheme === 'dark' ? 'dark' : 'light');
      if (isBrandKey(e.data.brand)) setBrand(e.data.brand);
    };
    window.addEventListener('message', onMessage);
    return () => {
      ro.disconnect();
      window.removeEventListener('message', onMessage);
    };
  }, []);

  // The page around the block (below a short one, behind an overscroll) takes the scheme too.
  React.useEffect(() => {
    document.body.classList.remove('light', 'dark');
    document.body.classList.add(scheme);
  }, [scheme]);

  const css = React.useMemo(() => themeToCss(createTheme({ brand: brands[brand].brand })), [brand]);
  const render = blocks[block];
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div ref={ref} data-block={block} className={cn(scheme, 'bg-canvas text-ink')}>
        {render ? render() : <p className="p-8 text-ink-2">No block called “{block}”.</p>}
      </div>
    </>
  );
}
