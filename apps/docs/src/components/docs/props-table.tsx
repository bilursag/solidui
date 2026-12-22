import * as React from 'react';
import { cx } from '@/lib/cx';
import { slugify } from '@/lib/slugify';
import { ONLY_ATTRIBUTE, type Platform } from '@/lib/platform';
import { ScrollRegion } from './scroll-region';

export type ApiProp = {
  name: string;
  type: string;
  default?: string;
  description: string;
  /** Only on these platforms; shown when that platform is selected. Both by default. */
  platforms?: Platform[];
  required?: boolean;
  /**
   * The component the row belongs to, on a page with two tables whose props
   * share names (Field and Fieldset): the anchor becomes <page>-prop-<of>-<name>
   * and the search shows "<of> <name>". Leave it out on the page's main component.
   */
  of?: string;
  /** Anchors an earlier version of the page gave this prop ("leading / trailing"), kept for old links. */
  aliases?: string[];
};

/** The row's anchor: <page>-prop-<name>, or <page>-prop-<of>-<name>. Mirrored in scripts/search-index.mjs. */
export const propAnchor = (page: string, row: Pick<ApiProp, 'name' | 'of'>) =>
  `${page}-prop-${slugify(row.of ? `${row.of}-${row.name}` : row.name)}`;

/** A long union type wraps after each |, never inside a member. */
function TypeText({ type }: { type: string }) {
  const parts = type.split(' | ');
  return (
    <>
      {parts.map((part, i) => (
        <React.Fragment key={i}>
          {i > 0 && <> |<wbr /> </>}
          <span className="whitespace-nowrap">{part}</span>
        </React.Fragment>
      ))}
    </>
  );
}

/**
 * The API reference: Prop, Type, Default, Description. Each row keeps the id
 * the search links to (<page>-prop-<name>) and takes the search's brief tint
 * (data-flash). Rows of one platform hide while the other is selected.
 * Below 640 px the rows stack (name and type, default, description); the
 * table roles are set explicitly so they survive the change of display.
 */
export function PropsTable({ page, rows, caption }: { page: string; rows: ApiProp[]; caption: string }) {
  return (
    <ScrollRegion label={caption} className="rounded-mk-md border border-mk-line">
      <table role="table" className="w-full border-collapse text-left font-marketing max-sm:block sm:min-w-[40rem]">
        <caption className="sr-only">{caption}</caption>
        <thead role="rowgroup" className="max-sm:sr-only">
          <tr role="row" className="border-b border-mk-line bg-panel text-doc-caption font-medium text-ink-2">
            <th role="columnheader" scope="col" className="w-[24%] px-4 py-2.5 font-medium">Prop</th>
            <th role="columnheader" scope="col" className="w-[30%] px-4 py-2.5 font-medium">Type</th>
            <th role="columnheader" scope="col" className="w-[12%] px-4 py-2.5 font-medium">Default</th>
            <th role="columnheader" scope="col" className="px-4 py-2.5 font-medium">Description</th>
          </tr>
        </thead>
        <tbody role="rowgroup" className="max-sm:block">
          {rows.map((r) => {
            const only = r.platforms?.length === 1 ? r.platforms[0] : undefined;
            return (
              <tr
                key={propAnchor(page, r)}
                role="row"
                id={propAnchor(page, r)}
                {...(only ? { [ONLY_ATTRIBUTE]: only } : {})}
                className={cx(
                  'border-b border-mk-line align-top transition-colors duration-700 last:border-b-0 data-flash:bg-brand-tint',
                  'max-sm:grid max-sm:gap-1.5 max-sm:px-4 max-sm:py-3.5',
                )}
              >
                <td role="cell" className="px-4 py-3 max-sm:p-0">
                  <span className="font-doc-mono text-doc-code font-medium text-ink">
                    {r.aliases?.map((a) => <span key={a} id={a} />)}
                    {r.name}
                  </span>
                  {r.required && <span className="ml-2 font-marketing text-doc-caption font-medium text-ink-2">Required</span>}
                </td>
                <td role="cell" className="px-4 py-3 font-doc-mono text-[0.75rem] leading-relaxed text-ink-2 max-sm:p-0">
                  <TypeText type={r.type} />
                </td>
                <td role="cell" className="px-4 py-3 font-doc-mono text-[0.75rem] leading-relaxed text-ink-2 max-sm:p-0">
                  <span aria-hidden className="font-marketing sm:hidden">Default: </span>
                  {r.default ?? "—"}
                </td>
                <td role="cell" className="px-4 py-3 text-doc-small text-ink-2 max-sm:p-0">{r.description}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </ScrollRegion>
  );
}
