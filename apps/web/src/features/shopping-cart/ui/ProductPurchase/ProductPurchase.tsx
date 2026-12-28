'use client';

import { Suspense } from 'react';

import { resolveOfferRequest } from '@/entities/product';

import { selectPurchaseOffer } from '../../model/cart';
import { PurchaseForm } from '../PurchaseForm';

import { PurchaseFromQuery } from './PurchaseFromQuery';

import type { ProductOffer } from '@/entities/product';
import type { Dictionary } from '@/shared/config/i18n';

export interface ProductPurchaseProps {
  offer: ProductOffer | null;
  copy: Dictionary['commerce'];
}

// The PDP HTML is edge-cached for every query string, so ?offer= is applied on the client.
export const ProductPurchase = (props: ProductPurchaseProps) => {
  const { offer } = props;
  const offers = offer?.purchaseOffers ?? [];
  const selection = selectPurchaseOffer(offers, resolveOfferRequest(offer, 'best-value'));

  return (
    <Suspense fallback={<PurchaseForm {...props} offers={offers} {...selection}/>}>
      <PurchaseFromQuery {...props}/>
    </Suspense>
  );
};
