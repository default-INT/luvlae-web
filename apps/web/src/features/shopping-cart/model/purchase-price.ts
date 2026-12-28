import type { PurchaseOffer } from '@/entities/product';

export const hasPurchasePrice = (offer?: PurchaseOffer): offer is PurchaseOffer => {
  const amount = offer?.price?.unitAmount;
  return typeof amount === 'number' && Number.isSafeInteger(amount) && amount > 0;
};

export const getPackSavings = (offer: PurchaseOffer, standard?: PurchaseOffer) => {
  if (!hasPurchasePrice(standard) || !hasPurchasePrice(offer) || standard.price.currency !== offer.price.currency) return 0;

  return Math.max(0, standard.price.unitAmount * offer.unitsPerPack - offer.price.unitAmount);
};
