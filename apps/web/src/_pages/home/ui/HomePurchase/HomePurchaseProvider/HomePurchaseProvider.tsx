'use client';

import { useMemo, useState } from 'react';

import { getHomePurchaseOffers, selectHomePurchase } from '@/features/shopping-cart';

import { HomePurchaseContext } from '../use-home-purchase';

import type { ReactNode } from 'react';
import type { ProductOffer } from '@/entities/product';

export interface HomePurchaseProviderProps {
  offer: ProductOffer | null;
  children: ReactNode;
}

export const HomePurchaseProvider = (props: HomePurchaseProviderProps) => {
  const { offer, children } = props;
  const [requested, setRequested] = useState<string>();
  const catalog = useMemo(() => getHomePurchaseOffers(offer), [offer]);
  const selection = selectHomePurchase(catalog, requested);

  return (
    <HomePurchaseContext.Provider value={{ ...selection, offers: catalog.offers, offer, setRequested }}>
      {children}
    </HomePurchaseContext.Provider>
  );
};
