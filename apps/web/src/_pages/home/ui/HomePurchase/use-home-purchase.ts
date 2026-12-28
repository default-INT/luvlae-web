'use client';

import { createContext, useContext } from 'react';

import type { ProductOffer, PurchaseOffer } from '@/entities/product';
import type { selectHomePurchase } from '@/features/shopping-cart';

type HomePurchase = ReturnType<typeof selectHomePurchase> & {
  offers: PurchaseOffer[];
  offer: ProductOffer | null;
  setRequested: (id: string) => void;
};

export const HomePurchaseContext = createContext<HomePurchase | null>(null);

export const useHomePurchase = () => {
  const purchase = useContext(HomePurchaseContext);

  if (!purchase) throw new Error('Home purchase requires HomePurchaseProvider');

  return purchase;
};
