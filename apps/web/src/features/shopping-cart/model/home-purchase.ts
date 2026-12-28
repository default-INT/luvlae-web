import { resolveOfferRequest } from '@/entities/product';

import { selectPurchaseOffer } from './cart';

import type { ProductOffer } from '@/entities/product';

export const getHomePurchaseOffers = (offer: ProductOffer | null) => {
  const catalog = offer?.purchaseOffers ?? [];
  const initialId = resolveOfferRequest(offer, 'best-value');
  const configured = offer?.storefront?.homeOfferIds ?? [];
  const offers = [...new Set(configured)].flatMap(id => catalog.filter(option => option.offerId === id)).slice(0, 3);
  return { offers, initialId };
};

export const selectHomePurchase = (catalog: ReturnType<typeof getHomePurchaseOffers>, requested?: string) => {
  const { offers, initialId } = catalog;
  const selection = selectPurchaseOffer(offers, requested ?? initialId);
  return { selected: selection.selected, invalid: requested !== undefined && selection.invalid };
};
