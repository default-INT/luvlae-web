import { ShippingAddressForm } from '@/features/shopping-cart';
import { defaultLocale } from '@/shared/config/i18n';
import { getDictionary } from '@/shared/lib/i18n/index.server';
import { SiteFooter } from '@/widgets/SiteFooter';

import styles from './styles.module.scss';

export const ShippingAddressPage = async () => {
  const dictionary = await getDictionary(defaultLocale);
  const { commerce } = dictionary;
  const { delivery } = commerce;

  return (
    <>
      <main className={styles.main}>
        <ol className={styles.steps} role='list' aria-label={delivery.stepsLabel}>
          <li aria-label={delivery.cartCompleted}>
            <span className={styles.completed} aria-hidden='true'>
              <svg width='14' height='14' viewBox='0 0 16 16' fill='none'>
                <path d='m3 8 3 3 7-7' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'/>
              </svg>
            </span>
            {delivery.cartStep}
          </li>
          <li aria-current='step'>
            <span className={styles.current} aria-hidden='true'>2</span>
            {delivery.deliveryStep}
          </li>
          <li aria-label={delivery.paymentUpcoming}>
            <span className={styles.upcoming} aria-hidden='true'>3</span>
            {delivery.paymentStep}
          </li>
        </ol>
        <div className={styles.card}>
          <h1>{commerce.shippingAddressTitle}</h1>
          <ShippingAddressForm copy={commerce}/>
        </div>
      </main>
      <SiteFooter dictionary={dictionary}/>
    </>
  );
};
