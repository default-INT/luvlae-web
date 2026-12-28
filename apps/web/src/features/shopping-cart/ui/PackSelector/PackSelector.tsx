import { useId } from 'react';

import { interpolate } from '@/shared/lib/i18n';
import { money } from '@/shared/lib/money';

import { getPackSavings, hasPurchasePrice } from '../../model/purchase-price';

import styles from './styles.module.scss';

import type { PurchaseOffer, ProductStorefront } from '@/entities/product';
import type { Dictionary } from '@/shared/config/i18n';

interface Props {
  offers: PurchaseOffer[];
  standard?: PurchaseOffer;
  selected?: string;
  disabled: boolean;
  storefront?: ProductStorefront;
  onChange?: (offerId: string) => void;
  copy: Dictionary['commerce'];
  variant: 'home' | 'product';
  savingsLabel?: string;
}

export const PackSelector = (props: Props) => {
  const { offers, standard, selected, disabled, onChange, copy, storefront, variant, savingsLabel } = props;
  const name = useId();
  const home = variant === 'home';

  return (
    <fieldset className={home ? `${styles.selector} ${styles.home}` : styles.selector} disabled={disabled}>
      <legend>{copy.choosePack}</legend>
      {offers.map(offer => {
        const highlighted = offer.offerId === storefront?.highlightedOfferId;
        const savings = savingsLabel ? getPackSavings(offer, standard) : 0;
        const hasPrice = hasPurchasePrice(offer);
        const boxCount = `${offer.unitsPerPack} ${offer.unitsPerPack === 1 ? copy.box : copy.boxes}`;
        const details = `${boxCount} · ${offer.patchesPerPack} ${copy.patches}`;
        const pack = `${offer.unitsPerPack}-${copy.packWord}`;

        return (
          <label
            className={highlighted ? `${styles.option} ${styles.highlighted}` : styles.option}
            key={offer.offerId}
            data-offer-id={home ? offer.offerId : undefined}
          >
            <input
              type='radio'
              name={name}
              value={offer.offerId}
              checked={selected === offer.offerId}
              disabled={!hasPrice || offer.availableQuantity < 1}
              onChange={() => onChange?.(offer.offerId)}
            />
            <span className={styles.details}>
              {home ? <><b>{pack}</b><small>{details}</small></> : `${pack} · ${details}`}
              {savingsLabel && savings > 0 && (
                <small>{interpolate(savingsLabel, { amount: money(savings, offer.price.currency) })}</small>
              )}
              {offer.availableQuantity < 1 && <small>{copy.soldOut}</small>}
            </span>
            <strong className={styles.amount}>
              {highlighted && (
                <span className={styles.badge}>
                  {storefront.highlightBadge === 'bestValue' ? copy.bestValue : copy.recommended}
                </span>
              )}
              {hasPrice ? money(offer.price.unitAmount, offer.price.currency) : copy.priceUnavailable}
            </strong>
          </label>
        );
      })}
    </fieldset>
  );
};
