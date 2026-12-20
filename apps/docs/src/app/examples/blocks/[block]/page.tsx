import type { Metadata } from 'next';
import { BlockFrame } from '@/components/marketing/block-frame';
import { isBrandKey } from '@/components/marketing/brands';

export const metadata: Metadata = {
  title: 'Marketing block',
  robots: { index: false },
};

/** One marketing block alone, for the iframes of the marketing docs: /examples/blocks/hero-split?scheme=dark&brand=violet */
export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ block: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { block } = await params;
  const sp = await searchParams;
  return <BlockFrame block={block} scheme={sp.scheme === 'dark' ? 'dark' : 'light'} brand={isBrandKey(sp.brand) ? sp.brand : 'blue'} />;
}
