'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { LockIcon } from '@/shared/ui/LockIcon';

import { useCart } from '../../model/useCart';

import styles from './styles.module.scss';
import { ShippingStateSelect } from './ui/ShippingStateSelect';

import type { ShippingAddress } from '@/entities/order';
import type { Dictionary } from '@/shared/config/i18n';
import type { FormEvent } from 'react';

interface Props {
  copy: Dictionary['commerce'];
}

export const ShippingAddressForm = (props: Props) => {
  const { copy } = props;
  const { delivery } = copy;
  const { ready, items, pending, busy, error, checkout, cancelCheckout } = useCart();
  const router = useRouter();

  const proceed = async (address?: ShippingAddress) => {
    const id = await checkout(copy, address);

    if (id) router.push(`/orders/${id}/checkout`);
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const text = (name: string) => String(fields.get(name) ?? '').trim();
    const line2 = text('line2');

    await proceed({
      recipientName: text('recipientName'),
      line1: text('line1'),
      ...(line2 ? { line2 } : {}),
      city: text('city'),
      state: text('state'),
      postalCode: text('postalCode'),
      country: 'US',
    });
  };

  if (!ready) return <p role='status'>{copy.loadingAddress}</p>;

  if (!items.length && !pending) {
    return (
      <p>{copy.emptyTitle} <Link href='/products/berberine-patches?offer=best-value'>{copy.exploreProduct}</Link></p>
    );
  }

  return (
    <div className={styles.content}>
      {pending ? (
        <div className={styles.form}>
          <p>{copy.pendingCheckout}</p>
          <button type='button' className={styles.button} disabled={busy} onClick={() => void proceed()}>
            {copy.resumeCheckout}
          </button>
          <button
            type='button'
            className={styles.secondary}
            disabled={busy}
            onClick={() => void cancelCheckout(copy)}
          >
            {copy.cancelCheckout}
          </button>
        </div>
      ) : (
        <form className={styles.form} onSubmit={submit}>
          <p className={styles.shippingBanner}>
            <svg
              width='20'
              height='20'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='1.7'
              aria-hidden='true'
            >
              <path d='M3 5h11v12H3zM14 9h4l3 4v4h-7'/>
              <circle cx='7' cy='18' r='2'/>
              <circle cx='18' cy='18' r='2'/>
            </svg>
            <span><strong>{delivery.freeStandardShipping}</strong> · {copy.contiguousUnitedStates}</span>
            <svg width='15' height='18' viewBox='0 0 15 18' fill='none' aria-hidden='true'>
              <path d='m2 6 3-4m2 8 6-4m-5 8 5 1' stroke='#fa5294' strokeWidth='1.7' strokeLinecap='round'/>
            </svg>
          </p>
          <fieldset disabled={busy} className={styles.fields}>
            <label>
              {copy.recipientName}
              <input name='recipientName' autoComplete='shipping name' maxLength={100} required/>
            </label>
            <label>
              {copy.addressLineOne}
              <input name='line1' autoComplete='shipping address-line1' maxLength={200} required/>
            </label>
            <label>
              <span>{copy.addressLineTwo} <span className={styles.optional}>{delivery.optional}</span></span>
              <input name='line2' autoComplete='shipping address-line2' maxLength={200}/>
            </label>
            <div className={styles.addressRow}>
              <label>
                {copy.addressCity}
                <input name='city' autoComplete='shipping address-level2' maxLength={100} required/>
              </label>
              <ShippingStateSelect
                label={copy.addressState}
                placeholder={copy.chooseState}
                requiredMessage={delivery.stateRequired}
                disabled={busy}
              />
            </div>
            <div className={`${styles.addressRow} ${styles.postalRow}`}>
              <label>
                {copy.addressZip}
                <input
                  name='postalCode'
                  autoComplete='shipping postal-code'
                  pattern='[0-9]{5}(-[0-9]{4})?'
                  maxLength={10}
                  required
                />
              </label>
              <label className={styles.country}>
                {delivery.country}
                <input value={delivery.unitedStates} readOnly/>
              </label>
            </div>
            <p className={styles.addressReminder}>
              <svg
                width='16'
                height='16'
                viewBox='0 0 16 16'
                fill='none'
                stroke='currentColor'
                strokeWidth='1.4'
                aria-hidden='true'
              >
                <circle cx='8' cy='8' r='6.5'/>
                <path d='M8 7.5v3.7m0-6.5v.1' strokeLinecap='round'/>
              </svg>
              {delivery.addressReminder}
            </p>
            <button type='submit' className={`${styles.button} ${styles.submit}`}>
              <LockIcon/>
              {busy ? copy.creatingOrder : copy.continuePayment}
            </button>
          </fieldset>
        </form>
      )}
      {error && <p role='alert' className={styles.error}>{error}</p>}
      {!pending && <p className={styles.reviewReminder}>{delivery.reviewReminder}</p>}
      <p className={styles.policies}>
        <Link href='/shipping'>{copy.shippingLink}</Link>
        <span aria-hidden='true'>/</span>
        <Link href='/returns'>{copy.refundPolicy}</Link>
      </p>
    </div>
  );
};
