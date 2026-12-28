'use client';

import { ActionLink } from '@/shared/ui/ActionLink';
import { product } from '@/entities/product';
import { hasPurchasePrice, PurchaseButton } from '@/features/shopping-cart';
import { money } from '@/shared/lib/money';

import { useHomePurchase } from '../use-home-purchase';

import styles from './styles.module.scss';

import type { Dictionary } from '@/shared/config/i18n';

export interface HomeRepeatPurchaseProps {
  copy: Dictionary['commerce'];
}

export const HomeRepeatPurchase = (props: HomeRepeatPurchaseProps) => {
  const { copy } = props;
  const { offer, offers, selected } = useHomePurchase();

  if (!offers.length) return <ActionLink href={product.path}>{copy.exploreProduct}</ActionLink>;

  if (!selected) return <ActionLink href='#purchase'>{copy.choosePack}</ActionLink>;

  const available = !!offer?.salesEnabled && selected.availableQuantity > 0;
  const price = hasPurchasePrice(selected) ? money(selected.price.unitAmount, selected.price.currency) : copy.priceUnavailable;

  return (
    <div className={styles.repeat}>
      <p className={styles.summary}>
        <span>{selected.unitsPerPack}-{copy.packWord} · {selected.patchesPerPack} {copy.patches}</span>
        <strong>{price}</strong>
      </p>
      <PurchaseButton key={selected.offerId} offer={offer} selected={selected} copy={copy} variant='home'/>
      {!available && <p role='status'>{copy.soldOut}</p>}
    </div>
  );
};
