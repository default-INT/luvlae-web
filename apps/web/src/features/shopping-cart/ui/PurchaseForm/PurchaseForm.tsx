'use client';

import { product } from '@/entities/product';
import { money } from '@/shared/lib/money';

import { hasPurchasePrice } from '../../model/purchase-price';
import { useCart } from '../../model/useCart';
import { PackSelector } from '../PackSelector';
import { PurchaseButton } from '../PurchaseButton';
import { PurchasePolicyTags } from '../PurchasePolicyTags';

import styles from './styles.module.scss';

import type { ProductOffer, PurchaseOffer } from '@/entities/product';
import type { Dictionary } from '@/shared/config/i18n';

export interface PurchaseFormProps {
  offer: ProductOffer | null;
  offers: PurchaseOffer[];
  selected?: PurchaseOffer;
  invalid: boolean;
  onChange?: (id: string) => void;
  copy: Dictionary['commerce'];
  variant?: 'home' | 'product';
  savingsLabel?: string;
}

export const PurchaseForm = (props: PurchaseFormProps) => {
  const { offer, offers, selected, invalid, onChange, copy, variant = 'product', savingsLabel } = props;
  const { busy, pending } = useCart();
  const home = variant === 'home';
  const awaitingChoice = home && offers.length > 0 && !selected;

  const price = hasPurchasePrice(selected)
    ? money(selected.price.unitAmount, selected.price.currency)
    : copy.priceUnavailable;

  const available = !!offer?.salesEnabled && !!selected && selected.availableQuantity > 0;
  const unavailable = !offer || (!awaitingChoice && !selected);

  return (
    <div className={home ? styles.home : styles.purchase}>
      {offers.length > 0 && (
        <PackSelector
          storefront={offer?.storefront}
          offers={offers}
          standard={offer?.purchaseOffers?.find(option => option.offerId === 'standard')}
          selected={selected?.offerId}
          disabled={busy || !!pending || !onChange}
          copy={copy}
          onChange={onChange}
          variant={variant}
          savingsLabel={savingsLabel}
        />
      )}
      {offer && !unavailable && invalid && <p role='alert'>{copy.invalidPack}</p>}
      <p className={styles.price} aria-live='polite'>
        <span>{copy.packTotal}{home ? '' : ': '}</span>
        <strong>{awaitingChoice ? '—' : price}</strong>
      </p>
      <PurchaseButton key={selected?.offerId} offer={offer} selected={selected} copy={copy} variant={variant}/>
      <PurchasePolicyTags copy={copy} className={home ? styles.policies : styles.productPolicies}/>
      {unavailable && (
        <p role='alert'>
          {copy.offerError}{' '}
          {home ? (
            <button type='button' className={styles.retry} onClick={() => window.location.reload()}>{copy.retry}</button>
          ) : <a href={product.bestValuePath}>{copy.retry}</a>}
        </p>
      )}
      {selected && (!home || !available) && (
        <p className={available ? `${styles.availability} ${styles.inStock}` : styles.availability} role='status'>
          {available ? copy.inStock : copy.soldOut}
        </p>
      )}
    </div>
  );
};
