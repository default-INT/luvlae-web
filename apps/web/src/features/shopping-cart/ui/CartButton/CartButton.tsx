'use client';

import { cartKey } from '../../model/cart';
import { useCart } from '../../model/useCart';

import styles from './styles.module.scss';

import type { Dictionary } from '@/shared/config/i18n';

interface Props {
  copy: Dictionary['commerce'];
  compact?: boolean;
}

export const CartButton = (props: Props) => {
  const { copy, compact } = props;
  const { items, offers, setOpen } = useCart();
  const count = items.reduce((sum, item) => sum + item.quantity * (offers[cartKey(item)]?.unitsPerPack ?? 1), 0);
  const buttonClass = compact ? `${styles.button} ${styles.compact}` : styles.button;
  const countClass = count === 0 ? `${styles.count} ${styles.empty}` : styles.count;

  return (
    <button
      className={buttonClass}
      onClick={() => setOpen(true)}
      aria-haspopup='dialog'
      aria-label={`${copy.cart}: ${count} ${copy.boxes}`}
    >
      <svg width='21' height='21' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.6' aria-hidden='true'>
        <path d='M3 3h2l2.5 12h12l2-8H6M9 20h.01M18 20h.01' strokeLinecap='round' strokeLinejoin='round'/>
      </svg>
      {!compact && <span>{copy.cart}</span>}
      <span className={countClass} aria-live='polite'>{count}</span>
    </button>
  );
};
