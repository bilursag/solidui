'use client';

import * as React from 'react';
import { ArrowUpRight, Code2, Eye, Monitor, Moon, Smartphone, Sun, Tablet } from 'lucide-react';
import { Button, SegmentedControl, SegmentedControlItem, Tooltip, TooltipContent, TooltipTrigger, cn } from '@bilursag/solidui-react';
import type { ColorScheme } from '@bilursag/solidui-tokens';
import { CodeBlock } from '../docs/code-block';
import { useScheme } from '../preview';
import type { BlockConfig, BlockHeight } from './block-frame';
import { brandKeys, brands, type BrandKey } from './brands';

const viewports = {
  desktop: { label: 'Desktop', width: 1280, icon: Monitor },
  tablet: { label: 'Tablet', width: 768, icon: Tablet },
  mobile: { label: 'Mobile', width: 390, icon: Smartphone },
} as const;
type Viewport = keyof typeof viewports;

const blockUrl = (id: string, scheme: ColorScheme, brand: BrandKey) => `/examples/blocks/${id}?scheme=${scheme}&brand=${brand}`;

/**
 * Talks to an iframe's BlockFrame: follows the height it reports and sends it the
 * scheme and the brand. Its first height message says it is listening, so the
 * config goes again then (a message sent on load can arrive before hydration).
 */
function useBlockChannel(frame: React.RefObject<HTMLIFrameElement | null>, config: Omit<BlockConfig, 'type'>, initialHeight: number) {
  const [height, setHeight] = React.useState(initialHeight);
  const configRef = React.useRef(config);
  configRef.current = config;
  const send = React.useCallback(() => {
    frame.current?.contentWindow?.postMessage({ type: 'sui-block-config', ...configRef.current } satisfies BlockConfig, window.location.origin);
  }, [frame]);
  React.useEffect(() => {
    let ready = false;
    const onMessage = (e: MessageEvent<BlockHeight>) => {
      if (e.origin !== window.location.origin || e.source !== frame.current?.contentWindow) return;
      if (e.data?.type !== 'sui-block-height' || !(e.data.height > 0)) return;
      setHeight(Math.ceil(e.data.height));
      if (!ready) {
        ready = true;
        send();
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [frame, send]);
  React.useEffect(send, [send, config.scheme, config.brand]);
  return height;
}

/** The width of an element, kept up to date. */
function useWidth<T extends HTMLElement>() {
  const ref = React.useRef<T>(null);
  const [width, setWidth] = React.useState(0);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, width] as const;
}

function IconToggle({
  label, pressed, onClick, children,
}: { label: string; pressed?: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={label}
          aria-pressed={pressed}
          onClick={onClick}
          className={cn('size-8 text-ink-2 [&_svg:not([class*=size-])]:size-4', pressed && 'bg-fill text-ink')}
        >
          {children}
        </Button>
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}

/**
 * A marketing block in an iframe at a real viewport width (1280, 768 or 390 px),
 * scaled down to fit the column, with its code a tab away. The scheme and the
 * brand switch inside the iframe without reloading it.
 */
export function BlockPreview({
  id, title, code, initialHeight = 640, defaultViewport = 'desktop',
}: {
  /** The block's id in blocks.tsx. */
  id: string;
  /** What the preview shows, above it. */
  title: string;
  code: string;
  initialHeight?: number;
  defaultViewport?: Viewport;
}) {
  const pageScheme = useScheme();
  const [chosenScheme, setChosenScheme] = React.useState<ColorScheme | null>(null);
  const scheme: ColorScheme = chosenScheme ?? pageScheme ?? 'light';
  const [brand, setBrand] = React.useState<BrandKey>('blue');
  const [tab, setTab] = React.useState<'preview' | 'code'>('preview');
  const [viewport, setViewport] = React.useState<Viewport>(defaultViewport);
  const frame = React.useRef<HTMLIFrameElement>(null);
  const height = useBlockChannel(frame, { scheme, brand }, initialHeight);
  const [stage, stageWidth] = useWidth<HTMLDivElement>();
  // The first URL only: later changes go by message, so the iframe keeps its state.
  const [src] = React.useState(() => blockUrl(id, 'light', 'blue'));

  const vw = viewports[viewport].width;
  const padded = viewport !== 'desktop';
  const available = Math.max(stageWidth - (padded ? 48 : 0), 1);
  const scale = stageWidth ? Math.min(1, available / vw) : 1;

  return (
    <figure className="sui-marketing flex min-w-0 flex-col overflow-hidden rounded-mk-xl border border-mk-line bg-surface font-marketing">
      <figcaption className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-mk-line py-2 pl-4 pr-2">
        <span className="mr-auto min-w-0 truncate text-[0.8125rem] font-medium text-ink">{title}</span>
        <SegmentedControl size="sm" value={tab} onValueChange={(v) => setTab(v as 'preview' | 'code')} aria-label="Show">
          <SegmentedControlItem value="preview"><Eye className="size-3.5" aria-hidden /> Preview</SegmentedControlItem>
          <SegmentedControlItem value="code"><Code2 className="size-3.5" aria-hidden /> Code</SegmentedControlItem>
        </SegmentedControl>
        <div className={cn('flex items-center gap-0.5', tab === 'code' && 'invisible')} role="group" aria-label="Preview options">
          {(Object.keys(viewports) as Viewport[]).map((v) => {
            const Icon = viewports[v].icon;
            return (
              <IconToggle key={v} label={`${viewports[v].label}, ${viewports[v].width} px`} pressed={viewport === v} onClick={() => setViewport(v)}>
                <Icon />
              </IconToggle>
            );
          })}
          <span aria-hidden className="mx-1 h-5 w-px bg-mk-line" />
          <IconToggle label={scheme === 'dark' ? 'Light mode' : 'Dark mode'} onClick={() => setChosenScheme(scheme === 'dark' ? 'light' : 'dark')}>
            {scheme === 'dark' ? <Sun /> : <Moon />}
          </IconToggle>
          <div className="flex items-center gap-1 px-1.5" role="radiogroup" aria-label="Brand color">
            {brandKeys.map((k) => (
              <button
                key={k}
                type="button"
                role="radio"
                aria-checked={brand === k}
                aria-label={brands[k].label}
                title={brands[k].label}
                onClick={() => setBrand(k)}
                className={cn(
                  'size-4 rounded-full ring-1 ring-mk-line-strong ring-offset-2 ring-offset-surface transition-shadow focus-visible:focus-ring',
                  brand === k ? 'ring-2 ring-ink' : 'hover:ring-ink-3',
                )}
                style={{ background: brands[k].swatch }}
              />
            ))}
          </div>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button asChild variant="ghost" size="icon-sm" className="size-8 text-ink-2 [&_svg:not([class*=size-])]:size-4">
                <a href={blockUrl(id, scheme, brand)} target="_blank" rel="noreferrer" aria-label="Open in a new tab">
                  <ArrowUpRight />
                </a>
              </Button>
            </TooltipTrigger>
            <TooltipContent>Open in a new tab</TooltipContent>
          </Tooltip>
        </div>
      </figcaption>

      <div
        ref={stage}
        hidden={tab !== 'preview'}
        className={cn('relative overflow-hidden', padded && 'bg-mk-subtle px-6 py-6')}
      >
        <div
          className={cn('relative mx-auto overflow-hidden', padded && 'rounded-mk-lg border border-mk-line-strong')}
          style={{ width: vw * scale + (padded ? 2 : 0), height: height * scale + (padded ? 2 : 0) }}
        >
          <iframe
            ref={frame}
            src={src}
            title={`${title}: preview`}
            loading="lazy"
            className="block origin-top-left border-0"
            style={{ width: vw, height, transform: `scale(${scale})` }}
          />
        </div>
      </div>
      {tab === 'code' && <CodeBlock code={code} className="rounded-none border-0 shadow-none" />}
    </figure>
  );
}

/**
 * A live, scaled-down, inert snapshot of a block for the overview gallery, at a
 * desktop width: the top of a tall block, a short one centered.
 */
export function BlockThumb({ id, scheme, className }: { id: string; scheme: ColorScheme | null; className?: string }) {
  const [box, width] = useWidth<HTMLDivElement>();
  const frame = React.useRef<HTMLIFrameElement>(null);
  const [src] = React.useState(() => blockUrl(id, 'light', 'blue'));
  const height = useBlockChannel(frame, { scheme: scheme ?? 'light', brand: 'blue' }, 800);
  const scale = width ? width / 1280 : 0.25;
  const boxHeight = width * (10 / 16);
  const offset = Math.max(0, (boxHeight - height * scale) / 2);
  return (
    <div
      ref={box}
      aria-hidden
      className={cn('pointer-events-none relative aspect-[16/10] overflow-hidden', 'bg-canvas', className)}
    >
      <iframe
        ref={frame}
        src={src}
        tabIndex={-1}
        title=""
        loading="lazy"
        className="absolute left-0 origin-top-left border-0"
        style={{ top: offset, width: 1280, height: Math.max(height, 800), transform: `scale(${scale})` }}
      />
    </div>
  );
}
