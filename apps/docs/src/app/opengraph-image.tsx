import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { defaultTheme } from '@bilursag/solidui-tokens';
import { site } from '@/lib/site';

// The card shown when a SolidUI link is shared (and in some search results). Rendered once at build time.
export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const c = defaultTheme.colors.light;

/** Open Runde, SolidUI's text face (OFL), copied to assets/fonts: the image renderer takes .woff, not .woff2. */
function font(weight: 600 | 700) {
  return readFile(join(process.cwd(), 'assets/fonts', `open-runde-latin-${weight}-normal.woff`));
}

function Pill({ children, dark }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        height: 64,
        padding: '0 30px',
        borderRadius: 999,
        fontSize: 26,
        fontWeight: 600,
        background: dark ? c.brand : c.surface,
        color: dark ? c['on-brand'] : c.ink,
        boxShadow: dark ? 'none' : '0 2px 10px rgba(20,20,20,0.08)',
      }}
    >
      {children}
    </div>
  );
}

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background: c.canvas,
          color: c.ink,
          fontFamily: 'Open Runde',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
          <svg width="84" height="84" viewBox="0 0 343 343">
            <rect width="343" height="343" rx="77" fill={c.brand} />
            <g fill="#FFFFFF" transform="translate(69 41) scale(.78)">
              <g transform="translate(-126 -260)">
                <path d="M218 449 C173 446 141 421 141 382 C141 355 157 334 182 322 L320 264 C346 253 373 265 384 290 C396 317 383 342 357 353 L229 403 C207 412 198 433 218 449 Z" />
                <path d="M310 391 C357 398 388 423 388 461 C388 489 370 511 344 522 L195 584 C168 595 140 582 130 558 C118 532 132 504 158 493 L294 439 C317 430 331 407 310 391 Z" />
              </g>
            </g>
          </svg>
          <div style={{ fontSize: 52, fontWeight: 700, letterSpacing: -1 }}>{site.name}</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2, maxWidth: 980 }}>
            Soft components for React and React Native.
          </div>
          <div style={{ fontSize: 32, fontWeight: 600, color: c['ink-2'] }}>
            Tailwind CSS v4 · NativeWind · themes checked against WCAG AA
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <Pill dark>npm i @bilursag/solidui-react</Pill>
          <Pill>solidui.fmnzs.dev</Pill>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Open Runde', data: await font(600), weight: 600, style: 'normal' },
        { name: 'Open Runde', data: await font(700), weight: 700, style: 'normal' },
      ],
    },
  );
}
