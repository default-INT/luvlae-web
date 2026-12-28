'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { startTransition, useOptimistic } from 'react';

import { resolveOfferRequest } from '@/entities/product';

import { selectPurchaseOffer } from '../../model/cart';
import { PurchaseForm } from '../PurchaseForm';

import type { ProductPurchaseProps } from './ProductPurchase';

export const PurchaseFromQuery = (props: ProductPurchaseProps) => {
  const { offer } = props;
  const search = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const requested = (search?.getAll('offer').length ?? 0) > 1 ? '' : search?.get('offer') ?? 'best-value';
  const [optimisticRequested, setOptimisticRequested] = useOptimistic(requested);
  const offers = offer?.purchaseOffers ?? [];
  const selection = selectPurchaseOffer(offers, resolveOfferRequest(offer, optimisticRequested));

  const selectOffer = (id: string) => {
    const query = new URLSearchParams(window.location.search);
    query.set('offer', id);

    startTransition(() => {
      setOptimisticRequested(id);
      router.push(`${pathname}?${query}`, { scroll: false });
    });
  };

  return <PurchaseForm {...props} offers={offers} {...selection} onChange={selectOffer}/>;
};
