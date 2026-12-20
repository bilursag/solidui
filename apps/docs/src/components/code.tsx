'use client';

import * as React from 'react';
import { Check, Copy } from 'lucide-react';
import { DEFAULT_PACKAGE_MANAGER, createPackageManagerStore, installCommand, packageManagers } from '@/lib/package-manager';
import { Button, cn } from '@bilursag/solidui-react';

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
