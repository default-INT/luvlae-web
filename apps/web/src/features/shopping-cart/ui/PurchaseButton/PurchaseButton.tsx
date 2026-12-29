'use client';

import { useState } from 'react';

import { money } from '@/shared/lib/money';

import { toCartOffer } from '../../model/cart';
import { hasPurchasePrice } from '../../model/purchase-price';
import { useCart } from '../../model/useCart';

import styles from './styles.module.scss';

import type { ProductOffer, PurchaseOffer } from '@/entities/product';
import type { Dictionary } from '@/shared/config/i18n';

export interface PurchaseButtonProps {
  offer: ProductOffer | null;
  selected?: PurchaseOffer;
  variant?: 'home' | 'product';
  copy: Dictionary['commerce'];
}

export const PurchaseButton = (props: PurchaseButtonProps) => {
  const { offer, selected, copy, variant = 'product' } = props;
  const { add, busy, pending, ready } = useCart();
  const [addError, setAddError] = useState(false);
  const available = offer?.salesEnabled && hasPurchasePrice(selected) && selected.availableQuantity > 0;
  const disabled = !ready || busy || !!pending || !available;
  const hasPrice = hasPurchasePrice(selected);

  const addPack = () => {
    if (disabled || !offer || !selected) return;

    setAddError(!add(toCartOffer(offer, selected), 1));
  };

  return (
    <>
      <button type='button' className={variant === 'home' ? styles.home : styles.add} disabled={disabled} onClick={addPack}>
        {copy.addToCart}
        {hasPrice && (
          <span className={variant === 'product' ? styles.mobilePrice : undefined}>
            {` — ${money(selected.price.unitAmount, selected.price.currency)}`}
          </span>
        )}
      </button>
      {addError && <p role='alert'>{copy.cartLimit}</p>}
    </>
  );
};
