'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';

import { product } from '@/entities/product';
import { money } from '@/shared/lib/money';
import { Drawer } from '@/shared/ui/Drawer';
import { QuantityInput } from '@/shared/ui/QuantityInput';

import { cartKey, toCartOffer } from '../../model/cart';
import { packSuggestion } from '../../model/pack-suggestion';
import { useCart } from '../../model/useCart';
import { PurchasePolicyTags } from '../PurchasePolicyTags';

import { CartPackSelect } from './ui/CartPackSelect';
import styles from './styles.module.scss';

import type { Dictionary } from '@/shared/config/i18n';

interface Props { copy: Dictionary['commerce'] }

export const CartDrawer = (props: Props) => {
  const { copy } = props;

  const {
    open, setOpen, items, offers, offerErrors, update, replaceOffer, remove, busy: cartBusy, cancelling, pending, error,
    checkout, cancelCheckout, optimizePacks,
  } = useCart();

  const [savingsNotice, setSavingsNotice] = useState('');
  const [merging, setMerging] = useState(false);
  const changing = useRef(false);
  const itemElements = useRef(new Map<string, HTMLElement>());
  const busy = cartBusy || merging;
  const router = useRouter();
  const knownPrices = items.every(item => offers[cartKey(item)]);
  const subtotal = items.reduce((sum, item) => sum + (offers[cartKey(item)]?.price.unitAmount ?? 0) * item.quantity, 0);
  const subtotalLabel = knownPrices ? money(subtotal) : '—';
  const checkoutLabel = pending ? copy.resumeCheckout : copy.continueCheckout;
  const busyLabel = cancelling ? copy.cancellingCheckout : copy.creatingOrder;
  const close = () => setOpen(false);

  const proceedToCheckout = async () => {
    if (!pending) {
      close();
      router.push('/checkout');
      return;
    }

    const id = await checkout(copy);

    if (id) router.push(`/orders/${id}/checkout`);
  };

  return (
    <Drawer
      open={open}
      onClose={close}
      className={styles.drawer}
      closeDisabled={merging}
      fitVisualViewport
      labelledBy='cart-title'
    >
      <div className={styles.scroll}>
        <div className={styles.heading}>
          <span className={styles.brand}>LUVLAE</span>
          <button type='button' className={styles.close} disabled={merging} onClick={close} aria-label={copy.close}/>
        </div>
        <div className={styles.selectionBackdrop}>
          <div className={styles.banner}>
            <svg className={styles.heart} viewBox='0 0 94 40' fill='none' aria-hidden='true'>
              <path pathLength={1} d='M28 27c22 16 45-14 65-6' stroke='#8aa7d9' strokeWidth='1.5' strokeLinecap='round'/>
              <path
                pathLength={1}
                d='M1 38c16-4 30-10 36-22 8-17-7-21-13-9-10-11-23 2-9 13l13 7'
                stroke='currentColor'
                strokeWidth='1.5'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
            </svg>
            <h2 id='cart-title'>{copy.yourCart}</h2>
            <svg
              className={styles.rays}
              viewBox='0 0 24 26'
              fill='none'
              stroke='currentColor'
              strokeWidth='1.5'
              strokeLinecap='round'
              aria-hidden='true'
            >
              <path pathLength={1} d='M2 10 7 2'/>
              <path pathLength={1} d='M8 16 19 9'/>
              <path pathLength={1} d='M11 23 22 22'/>
            </svg>
          </div>
          {items.length === 0 && <div className={styles.empty}>
            <span aria-hidden='true'>↗</span>
            <h3>{copy.emptyTitle}</h3>
            <p>{copy.emptyDescription}</p>
            <Link href={product.bestValuePath} onClick={close}>{copy.exploreProduct}</Link>
          </div>}
          {items.length > 0 && <section className={styles.items} aria-labelledby='cart-selection'>
            <h3 id='cart-selection'>{copy.yourSelection}</h3>
            {items.map(item => {
              const key = cartKey(item);
              const offer = offers[key];
              const boxes = offer?.unitsPerPack ?? 1;

              const suggestion = items.find(line => line.sku === item.sku) === item
                ? packSuggestion(items, offers, item.sku) : null;

              const changePack = async (offerId: string) => {
                setSavingsNotice('');
                const selected = offer?.purchaseOffers?.find(value => value.offerId === offerId);

                if (!offer || !selected || changing.current) return;

                changing.current = true;
                setMerging(true);

                try {
                  if (!await cancelCheckout(copy)) return;

                  const source = itemElements.current.get(key);
                  const destination = itemElements.current.get(cartKey({ sku: item.sku, offerId }));
                  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                  let animation: Animation | undefined;

                  try {
                    if (source && destination && source !== destination && !reduced) {
                      const direction = destination.getBoundingClientRect().top < source.getBoundingClientRect().top ? -1 : 1;
                      animation = source.animate([
                        { height: `${source.getBoundingClientRect().height}px`, opacity: 1, overflow: 'hidden' },
                        { height: '0px', paddingTop: '0px', paddingBottom: '0px', borderBottomWidth: '0px',
                          opacity: 0, transform: `translateY(${direction * 24}px)`, overflow: 'hidden' },
                      ], { duration: 240, easing: 'ease-in-out', fill: 'forwards' });
                      await animation.finished.catch(() => {});
                    }

                    const replaced = replaceOffer(item.sku, item.offerId ?? 'standard', toCartOffer({
                      ...offer, availableQuantity: offer.availableBoxes ?? offer.availableQuantity,
                    }, selected));

                    if (replaced && destination && !reduced) { destination.animate([
                      { backgroundColor: 'var(--color-surface-muted)' }, { backgroundColor: 'transparent' },
                    ], { duration: 500, easing: 'ease-out' }); }
                  } finally {
                    animation?.cancel();
                  }
                } finally {
                  changing.current = false;
                  setMerging(false);
                }
              };

              return (
                <article
                  className={styles.item}
                  key={key}
                  ref={element => {
                    if (element) itemElements.current.set(key, element);
                    else itemElements.current.delete(key);
                  }}
                >
                  <Image
                    className={styles.productImage}
                    src='/images/main/luvlae-home-purchase-box-and-patch-sheet.webp'
                    alt=''
                    width={1254}
                    height={1254}
                    sizes='(max-width: 480px) 45vw, 205px'
                  />
                  <div className={styles.itemBody}>
                    <Link href={product.bestValuePath} onClick={close}>{offer?.name ?? product.name}</Link>
                    {offer && <>
                      <p>{boxes}-{copy.packWord} · {boxes * product.count} {copy.patches}</p>
                      <strong>{money(offer.price.unitAmount * item.quantity)}</strong>
                    </>}
                    {!offer && <p>{copy.priceUnavailable}</p>}
                    {offerErrors[key] && <p role='alert'>{offerErrors[key]}</p>}
                    {offer && item.quantity > offer.availableQuantity && <p role='alert'>{copy.stockError}</p>}
                  </div>
                  {!!offer?.purchaseOffers?.length && <div className={styles.pack}>
                    <CartPackSelect
                      offers={offer.purchaseOffers}
                      value={item.offerId ?? 'standard'}
                      disabled={busy}
                      copy={copy}
                      onChange={changePack}
                    />
                  </div>}
                  <div className={styles.controls}>
                    <QuantityInput
                      className={styles.sets}
                      label={copy.sets}
                      value={item.quantity}
                      disabled={busy}
                      decreaseLabel={copy.decreaseQuantity}
                      increaseLabel={copy.increaseQuantity}
                      onChange={async quantity => {
                        setSavingsNotice('');

                        if (await cancelCheckout(copy)) update(item.sku, quantity, item.offerId);
                      }}
                    />
                    <button
                      type='button'
                      className={styles.remove}
                      disabled={busy}
                      onClick={async () => {
                        if (await cancelCheckout(copy)) remove(item.sku, item.offerId);
                      }}
                    >{copy.remove}</button>
                  </div>
                  {suggestion && <div className={styles.suggestion}>
                    <p><strong>{copy.betterPack}</strong></p>
                    <p>{suggestion.plan.selections.map(({ offer: pack, quantity }) =>
                      `${quantity} × ${pack.unitsPerPack}-${copy.packWord}`).join(' + ')}
                    {' · '}{suggestion.boxes} {copy.boxes}{' · '}{money(suggestion.plan.total)}</p>
                    <p>{copy.saveLabel} {money(suggestion.savings)}</p>
                    <button type='button' disabled={busy} onClick={async () => {
                      if (changing.current) return;

                      changing.current = true;
                      setMerging(true);

                      try {
                        if (!await cancelCheckout(copy)) return;

                        const saved = optimizePacks(item.sku);

                        if (saved > 0) setSavingsNotice(`${copy.packApplied} ${copy.savedLabel} ${money(saved)}`);
                      } finally { changing.current = false; setMerging(false); }
                    }}>{copy.applyPack}</button>
                  </div>}
                </article>
              );
            })}
          </section>}
        </div>
        {items.length > 0 && <>
          <section className={styles.summary} aria-labelledby='cart-summary'>
            <h3 id='cart-summary'>{copy.orderSummary}</h3>
            <dl className={styles.totals}>
              <div>
                <dt>{copy.subtotal}</dt>
                <dd><strong>{subtotalLabel}</strong></dd>
              </div>
              <div>
                <dt>{copy.standardShipping}</dt>
                <dd className={styles.free}>{copy.freeShippingCost}</dd>
              </div>
              <div>
                <dt>{copy.taxes}</dt>
                <dd>{copy.taxesCalculated}</dd>
              </div>
              <div className={styles.total}>
                <dt>{copy.subtotalPlusShipping}</dt>
                <dd>{subtotalLabel}</dd>
              </div>
            </dl>
            <p className={styles.paymentNote}>{copy.finalTotalAtPayment}</p>
          </section>
          <div className={styles.actions}>
            {savingsNotice && <p role='status'>{savingsNotice}</p>}
            {pending && <p>{copy.pendingCheckout}</p>}
            {error && <p role='alert' className={styles.error}>{error === 'CART_LIMIT' ? copy.cartLimit : error}</p>}
            <button type='button' className={styles.checkout} disabled={busy} onClick={proceedToCheckout}>
              {busy ? busyLabel : checkoutLabel}
            </button>
            {pending && <button
              type='button'
              className={styles.cancel}
              disabled={busy}
              onClick={() => void cancelCheckout(copy)}
            >{cancelling ? busyLabel : copy.cancelCheckout}</button>}
            <button type='button' className={styles.continue} disabled={merging} onClick={close}>{copy.continueShopping}</button>
          </div>
          <footer className={styles.footer}>
            <PurchasePolicyTags stacked copy={copy} onNavigate={close}/>
            <div className={styles.footerLinks}>
              <span className={styles.patches} aria-hidden='true'>
                <svg className={styles.sparkle} viewBox='0 0 20 20' fill='none'>
                  <path d='M10 1c1 6 3 8 9 9-6 1-8 3-9 9-1-6-3-8-9-9 6-1 8-3 9-9Z' stroke='currentColor' strokeWidth='1.3'/>
                </svg>
              </span>
              <Link href='/shipping' onClick={close}>{copy.shippingLink}</Link>
              <span aria-hidden='true'>/</span>
              <Link href='/returns' onClick={close}>{copy.refundPolicy}</Link>
            </div>
          </footer>
        </>}
      </div>
    </Drawer>
  );
};
