'use client';

import * as React from 'react';
import { BrowserFrame, PhoneFrame, toast } from '@bilursag/solidui-react';
import { Themed, useScheme } from '../preview';
import { BrandPicker, useDemoBrand } from './demo-brand';
import { initialOrders, type OrderStatus, type Period } from './demo-data';
import { DemoDashboard, type View } from './demo-dashboard';
import { DemoMobile } from './demo-mobile';

/**
 * The hero's product demo: one fictional shop, Halden, on a desktop and a phone.
 * Everything inside the frames is SolidUI core components in the core look
 * (`sui-core` undoes the Marketing scope the frames sit in), painted with the
 * chosen brand by the theme engine. Only the demo changes brand; the page stays
 * neutral. The brand is shared with the component showcase (DemoBrandProvider).
 */
export function ProductDemo() {
  const scheme = useScheme();
  const { theme } = useDemoBrand();
  const [orders, setOrders] = React.useState(initialOrders);
  const [period, setPeriod] = React.useState<Period>('7d');
  const [view, setView] = React.useState<View>('overview');
  const [portal, setPortal] = React.useState<HTMLElement | null>(null);

  const setStatus = React.useCallback((id: string, status: OrderStatus) => {
    setOrders((all) => all.map((o) => (o.id === id ? { ...o, status } : o)));
    toast.success(status === 'shipped' ? `Order #${id} shipped` : `Order #${id} refunded`, {
      description: 'Demo data: nothing is sent.',
    });
  }, []);

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 md:justify-between lg:ml-28">
        <p className="text-mk-small text-ink-2">
          A live demo made of SolidUI components. <span className="text-ink">Try it.</span>
        </p>
        <BrandPicker name="demo-brand" scheme={scheme ?? 'light'} />
      </div>

      <Themed theme={theme} scheme={scheme} className="relative bg-transparent">
        {/* Menus open here, inside the brand and the core look. */}
        <div ref={setPortal} className="sui-core" />
        {/* From 1024 px the phone hangs below the dashboard's lower-left corner, over the empty
            part of the sidebar under its links, so it hides nothing the dashboard shows. */}
        <div className="relative lg:pb-40">
          <BrowserFrame url="halden.app/admin" className="hidden md:block lg:ml-28">
            <div className="sui-core">
              <DemoDashboard
                orders={orders}
                onStatus={setStatus}
                period={period}
                onPeriod={setPeriod}
                view={view}
                onView={setView}
                portal={portal}
              />
            </div>
          </BrowserFrame>
          <PhoneFrame className="mx-auto w-64 md:hidden lg:absolute lg:bottom-0 lg:left-0 lg:block lg:w-56">
            <div className="sui-core h-full">
              <DemoMobile orders={orders} onStatus={setStatus} />
            </div>
          </PhoneFrame>
        </div>
      </Themed>
    </div>
  );
}
