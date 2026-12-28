'use client';

import { ActionLink } from '@/shared/ui/ActionLink';
import { product } from '@/entities/product';
import { PurchaseForm } from '@/features/shopping-cart';

import { OfferListAnalytics } from '../OfferListAnalytics';
import { useHomePurchase } from '../use-home-purchase';

import type { Dictionary } from '@/shared/config/i18n';

interface Props {
  copy: Dictionary['commerce'];
  savingsLabel: string;
}

export const HomePurchaseForm = (props: Props) => {
  const { copy, savingsLabel } = props;
  const { offer, offers, selected, invalid, setRequested } = useHomePurchase();

  if (!offers.length) return <ActionLink href={product.path}>{copy.exploreProduct}</ActionLink>;

  return (
    <OfferListAnalytics offers={offers} selected={selected?.offerId}>
      <PurchaseForm
        offer={offer}
        offers={offers}
        selected={selected}
        invalid={invalid}
        onChange={setRequested}
        variant='home'
        copy={copy}
        savingsLabel={savingsLabel}
      />
    </OfferListAnalytics>
  );
};
