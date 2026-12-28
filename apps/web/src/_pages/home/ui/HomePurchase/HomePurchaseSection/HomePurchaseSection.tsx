import { ProductRating } from '@/entities/product/index.ui';
import { Reveal } from '@/shared/ui/Reveal';
import { ProductGallery } from '@/widgets/ProductGallery';

import { HomePurchaseForm } from '../HomePurchaseForm';

import styles from './styles.module.scss';

import type { Dictionary } from '@/shared/config/i18n';

export interface HomePurchaseSectionProps {
  dictionary: Dictionary;
}

export const HomePurchaseSection = (props: HomePurchaseSectionProps) => {
  const { dictionary } = props;
  const { home, productPage, commerce } = dictionary;

  const benefits = [
    { label: home.hero.featureTwo, path: 'M12 2c0 6-4 10-10 10 6 0 10 4 10 10 0-6 4-10 10-10-6 0-10-4-10-10Z' },
    {
      label: home.hero.featureOne,
      path: 'M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12Zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
    },
    { label: home.hero.featureThree, path: 'M5 8h14l2 13H3L5 8Zm4 2V6a3 3 0 0 1 6 0v4' },
  ];

  const images = [
    {
      src: '/images/main/luvlae-home-purchase-box-and-patch-sheet.webp',
      alt: home.redesign.purchaseGallery.pack,
      width: 1254,
      height: 1254,
    },
    {
      src: '/images/main/luvlae-home-purchase-daily-wear.webp',
      alt: home.redesign.purchaseGallery.wear,
      width: 1254,
      height: 1254,
    },
    {
      src: '/images/main/luvlae-home-purchase-application-steps.webp',
      alt: home.redesign.purchaseGallery.application,
      width: 1254,
      height: 1254,
    },
    {
      src: '/images/main/luvlae-home-purchase-everyday-activities.webp',
      alt: home.redesign.purchaseGallery.lifestyle,
      width: 1254,
      height: 1254,
    },
    {
      src: '/images/main/luvlae-home-purchase-60-patch-box-and-calendar.webp',
      alt: home.redesign.purchaseGallery.supply,
      width: 1254,
      height: 1254,
    },
  ];

  return (
    <Reveal>
      <section className={styles.section} id='purchase' aria-labelledby='purchase-heading'>
        <div className={styles.intro}>
          <ProductRating copy={home.feedback} href='/reviews' variant='inline'/>
          <h2 id='purchase-heading'>
            {productPage.hero.title}{' '}
            <span className={styles.productSubtitle}>{home.redesign.purchaseSubtitle}</span>
          </h2>
          <p>{home.redesign.purchaseDescription}</p>
          <ul className={styles.benefits}>
            {benefits.map(({ label, path }) => (
              <li key={label}>
                <svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' aria-hidden='true'>
                  <path d={path}/>
                </svg>
                {label}
              </li>
            ))}
          </ul>
        </div>
        <ProductGallery dictionary={productPage.hero} variant='home' images={images}/>
        <div className={styles.form}>
          <HomePurchaseForm copy={commerce} savingsLabel={home.redesign.packSavings}/>
        </div>
      </section>
    </Reveal>
  );
};
