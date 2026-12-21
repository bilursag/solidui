'use client';

import * as React from 'react';
import { Check, ChevronDown, Copy } from 'lucide-react';
import {
  DEFAULT_PACKAGE_MANAGER, createPackageManagerStore, installCommand, installVerb, packageManagers, parsePackageManager,
} from '@/lib/package-manager';
import {
  Button, DropdownMenu, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuTrigger, cn,
} from '@bilursag/solidui-react';

export function useCopy(text: string) {
  const [copied, setCopied] = React.useState(false);
  const copy = React.useCallback(async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // No clipboard permission: the text stays visible to copy by hand.
    }
  }, [text]);
  return { copied, copy };
}

export function CodeInline({ code, className }: { code: string; className?: string }) {
  const { copied, copy } = useCopy(code);
  return (
    <div className={cn('flex w-fit max-w-full items-center gap-1 rounded-pill bg-fill py-1 pl-4 pr-1', className)}>
      <code className="truncate font-mono text-caption text-ink">{code}</code>
      <Button
        variant="ghost"
        size="icon-sm"
        className="size-control-xs shrink-0"
        onClick={copy}
        aria-label={copied ? 'Copied' : 'Copy'}
      >
        {copied ? <Check /> : <Copy />}
      </Button>
    </div>
  );
}

export function CodeBlock({ code, title = 'Example', className }: { code: string; title?: string; className?: string }) {
  const { copied, copy } = useCopy(code.trim());
  return (
    <div className={cn('overflow-hidden rounded-card bg-fill', className)}>
      <div className="flex items-center justify-between py-1.5 pl-5 pr-2">
        <span className="text-caption font-semibold text-ink-2">{title}</span>
        <Button variant="ghost" size="xs" onClick={copy} aria-label={copied ? 'Code copied' : 'Copy code'}>
          {copied ? <Check /> : <Copy />} {copied ? 'Copied' : 'Copy'}
        </Button>
      </div>
      <pre className="overflow-x-auto px-5 pb-5 font-mono text-caption leading-relaxed text-ink">
        <code>{code.trim()}</code>
      </pre>
    </div>
  );
}

/** The browser's store: one for the page, shared by every install command (lib/package-manager.ts). */
const pmStore = createPackageManagerStore({
  storage: () => (typeof window === 'undefined' ? null : window.localStorage),
  listen: (onChange) => {
    window.addEventListener('storage', onChange);
    return () => window.removeEventListener('storage', onChange);
  },
});
const serverPackageManager = () => DEFAULT_PACKAGE_MANAGER;

/**
 * The chosen package manager, shared by every install command: choosing in one
 * updates the others at once (and the site's other tabs). The server and the
 * hydration render use the default, then the remembered choice, so the markup
 * always matches.
 */
function usePackageManager() {
  const pm = React.useSyncExternalStore(pmStore.subscribe, pmStore.get, serverPackageManager);
  return [pm, pmStore.set] as const;
}

/** Install command with a package-manager switch (remembered in this browser). */
export function InstallTabs({ pkg, className }: { pkg: string; className?: string }) {
  const [pm, choose] = usePackageManager();
  const command = installCommand(pm, pkg);
  const { copied, copy } = useCopy(command);
  return (
    <div className={cn('flex w-full max-w-xl flex-col gap-2', className)}>
      <div role="tablist" aria-label="Package manager" className="flex gap-1 px-1">
        {packageManagers.map((m) => (
          <button
            key={m}
            role="tab"
            aria-selected={pm === m}
            onClick={() => choose(m)}
            className={cn(
              'rounded-pill px-3 py-1 font-mono text-caption font-semibold transition-colors focus-visible:focus-ring',
              pm === m ? 'bg-surface text-ink shadow-soft' : 'text-ink-2 hover:text-ink',
            )}
          >
            {m}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-2 rounded-pill bg-surface py-1.5 pl-5 pr-1.5 shadow-soft">
        <span aria-hidden className="font-mono text-body-sm text-ink-3">$</span>
        <code className="min-w-0 flex-1 truncate font-mono text-body-sm text-ink">{command}</code>
        <Button size="sm" variant="secondary" onClick={copy} aria-label={copied ? 'Copied' : 'Copy install command'}>
          {copied ? <Check /> : <Copy />}
          <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy'}</span>
        </Button>
      </div>
    </div>
  );
}

/**
 * The install command on one line, for the homepage: the package manager's
 * command is a small menu to switch manager, then the package and a copy
 * button. Marketing look (hairline, 8 px). The whole command reads as one line.
 * `font`: the docs pass font-doc-mono (Geist Mono); the homepage keeps the default.
 */
export function InstallCommand({ pkg, className, font = 'font-mono' }: { pkg: string; className?: string; font?: 'font-mono' | 'font-doc-mono' }) {
  const [pm, choose] = usePackageManager();
  const command = installCommand(pm, pkg);
  const { copied, copy } = useCopy(command);
  return (
    <div
      className={cn(
        'flex h-10 w-fit max-w-full items-center rounded-mk-md border border-mk-line bg-surface text-[0.75rem] text-ink shadow-mk-xs sm:text-[0.8125rem]',
        font,
        className,
      )}
    >
      <DropdownMenu>
        <DropdownMenuTrigger
          aria-label={`${installVerb(pm)}: change the package manager`}
          className="flex h-full shrink-0 items-center gap-1 rounded-l-mk-md pl-3 pr-1.5 text-ink-2 transition-colors duration-(--sui-dur-fast) ease-mk hover:bg-mk-subtle hover:text-ink focus-visible:focus-ring"
        >
          {installVerb(pm)}
          <ChevronDown aria-hidden className="size-3.5" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className={cn('sui-marketing min-w-36', font)}>
          <DropdownMenuRadioGroup value={pm} onValueChange={(v) => { const m = parsePackageManager(v); if (m) choose(m); }}>
            {packageManagers.map((m) => (
              <DropdownMenuRadioItem key={m} value={m}>{m}</DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      <code className={cn('min-w-0 truncate pl-1 pr-2', font)}>{pkg}</code>
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy “${command}”`}
        className="mr-1 flex size-8 shrink-0 items-center justify-center rounded-mk-sm text-ink-2 transition-colors duration-(--sui-dur-fast) ease-mk hover:bg-mk-subtle hover:text-ink focus-visible:focus-ring [&_svg]:size-4"
      >
        {copied ? <Check aria-hidden /> : <Copy aria-hidden />}
      </button>
      <span role="status" className="sr-only">{copied ? 'Copied to the clipboard' : ''}</span>
    </div>
  );
}
