import Image from 'next/image';
import Link from 'next/link';
import { Suspense } from 'react';

import { siteUrl } from '@/shared/config/site';
import { getOfferSchema, product } from '@/entities/product';
import { getProductOffer } from '@/entities/product/index.server';
import { ProductPurchase } from '@/features/shopping-cart';
import { defaultLocale } from '@/shared/config/i18n';
import { getDictionary } from '@/shared/lib/i18n/index.server';
import { ArrowUpRightIcon } from '@/shared/ui/ArrowUpRightIcon';
import { Reveal } from '@/shared/ui/Reveal';
import { ProductGallery } from '@/widgets/ProductGallery';
import { SiteFooter } from '@/widgets/SiteFooter';

import { ProductViewEvent } from '../ProductViewEvent';

import { AnimatedDisclosure } from './ui/AnimatedDisclosure';
import styles from './styles.module.scss';

export const ProductPage = async () => {
  const [dictionary, offer] = await Promise.all([
    getDictionary(defaultLocale), getProductOffer(product.sku),
  ]);

  const { productPage: page, commerce } = dictionary;

  const guides = [
    {
      label: page.mobile.ingredients,
      title: page.resources.ingredientsTitle,
      body: page.routine.stepOneBody,
      href: '/ingredients',
    },
    {
      label: page.mobile.howTo,
      title: page.resources.howToTitle,
      body: page.routine.stepTwoBody,
      href: '/how-to-use-berberine-patches',
    },
    {
      label: page.mobile.safety,
      title: page.resources.safetyTitle,
      body: page.routine.stepFourBody,
      href: '/berberine-patch-safety',
    },
  ];

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: page.home, item: siteUrl('/') },
      { '@type': 'ListItem', position: 2, name: page.breadcrumbCurrent, item: siteUrl('/products/berberine-patches') },
    ],
  };

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: page.hero.title,
    description: page.schemaDescription,
    brand: { '@type': 'Brand', name: page.schemaBrand },
    image: siteUrl('/images/luvlae-berberine-patches-box-and-patch-sheet.webp'),
    size: page.hero.detailTwoValue,
    url: siteUrl('/products/berberine-patches'),
    sku: product.sku,
    offers: getOfferSchema(offer, product.path),
  };

  return (
    <>
      <main className={styles.main}>
        <p className={styles.countBanner}>
          <span>{page.mobile.countBanner}</span>
          {['left', 'right'].map(side => (
            <svg
              className={styles.bannerRays}
              data-side={side}
              key={side}
              viewBox='0 0 12 16'
              fill='none'
              aria-hidden='true'
            >
              <path pathLength={1} d='M2 5l6-4'/>
              <path pathLength={1} d='M2 8l9-1'/>
              <path pathLength={1} d='M2 11l7 3'/>
            </svg>
          ))}
        </p>
        <div className={styles.container}>
          <section id='purchase' className={styles.hero} aria-labelledby='product-title'>
            <div className={styles.heroMedia}>
              <ProductGallery
                dictionary={page.hero}
                unitsSoldCount={commerce.unitsSoldCount}
                unitsSoldLabel={commerce.unitsSoldLabel}
              />
            </div>
            <div className={styles.heroCopy}>
              <div className={styles.titleRow}>
                <div className={styles.titleHeading}>
                  <svg
                    className={styles.titleHeart}
                    viewBox='0 0 52 24'
                    fill='none'
                    aria-hidden='true'
                  >
                    <path className={styles.heartTrail} pathLength={1} d='M18 15c7 3 13 3 20 0 5-2 9-3 13-3'/>
                    <path
                      pathLength={1}
                      d='M1 22c8-1 16-6 20-12 3-5 0-9-3-8-2 0-4 2-4 4-2-3-6-4-7-1-2 4 4 8 11 10'
                    />
                  </svg>
                  <h1 id='product-title'>{page.hero.title}</h1>
                  <svg className={styles.titleRays} viewBox='0 0 12 16' fill='none' aria-hidden='true'>
                    <path pathLength={1} d='M2 5l6-4'/>
                    <path pathLength={1} d='M2 8l9-1'/>
                    <path pathLength={1} d='M2 11l7 3'/>
                  </svg>
                </div>
              </div>
              <div className={styles.mobileIntro}>
                <p>{page.mobile.subtitle}</p>
                <strong className={styles.countBadge}>{page.hero.badge}</strong>
                <ul>
                  <li>
                    <svg
                      width={15}
                      height={15}
                      viewBox='0 0 18 18'
                      fill='none'
                      stroke='currentColor'
                      strokeWidth={1.5}
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      aria-hidden='true'
                    >
                      <path d='m10 1.5-6.5 8h4L6 16.5l6.5-8h-4L10 1.5Z'/>
                    </svg>
                    {page.mobile.easyToApply}
                  </li>
                  <li>
                    <svg
                      width={15}
                      height={15}
                      viewBox='0 0 18 18'
                      fill='none'
                      stroke='currentColor'
                      strokeWidth={1.5}
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      aria-hidden='true'
                    >
                      <path d='M1 9s3-5 8-5 8 5 8 5-3 5-8 5-8-5-8-5Z'/>
                      <circle cx='9' cy='9' r='2.5'/>
                    </svg>
                    {page.mobile.discreet}
                  </li>
                  <li>
                    <svg
                      width={15}
                      height={15}
                      viewBox='0 0 18 18'
                      fill='none'
                      stroke='currentColor'
                      strokeWidth={1.5}
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      aria-hidden='true'
                    >
                      <rect x='1.5' y='6' width='15' height='9.5' rx='1.5'/>
                      <path d='M6.5 6V4a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v2M5 6v9.5M13 6v9.5'/>
                    </svg>
                    {page.mobile.travelFriendly}
                  </li>
                </ul>
              </div>
              <ProductPurchase offer={offer} copy={commerce}/>
            </div>
          </section>
        </div>

        <section
          className={`${styles.productDetails} ${styles.container}`}
          id='product-details'
          aria-labelledby='mobile-routine-title'
        >
          <div className={styles.lifestyle}>
            <Image
              src='/images/main/luvlae-mobile-routine-background.webp'
              alt={page.mobile.routineImageAlt}
              fill
              sizes={[
                '(min-width: 1244px) 1152px',
                '(min-width: 1024px) calc(100vw - 92px)',
                '(min-width: 760px) 50vw',
                'calc(100vw - 40px)',
              ].join(', ')}
            />
            <Reveal>
              <h2 id='mobile-routine-title'>
                <span className={styles.routineTitleLead}>
                  {page.mobile.routineTitleLead}
                  <svg className={styles.routineStar} viewBox='0 0 20 20' fill='none' aria-hidden='true'>
                    <path pathLength={1} d='M10 1c1 6 3 8 9 9-6 1-8 3-9 9-1-6-3-8-9-9 6-1 8-3 9-9Z'/>
                  </svg>
                </span>{' '}
                {page.mobile.routineTitleEnd}
              </h2>
              <p>{page.mobile.routineBody}</p>
            </Reveal>
          </div>
          <script src='/scripts/animated-disclosure.js' async/>
          <div className={styles.disclosures}>
            {guides.map(guide => (
              <AnimatedDisclosure key={guide.href} label={guide.label}>
                <p>{guide.body}</p>
                <Link href={guide.href}>{guide.title} <ArrowUpRightIcon/></Link>
              </AnimatedDisclosure>
            ))}
            <AnimatedDisclosure label={page.mobile.policies}>
              <p>{commerce.shippingLine} {commerce.guaranteeLine}</p>
              <Link href='/shipping'>{dictionary.siteFooter.shipping}</Link>
              <Link href='/returns'>{dictionary.siteFooter.returns}</Link>
            </AnimatedDisclosure>
          </div>
          <Reveal className={styles.mobileReviews}>
            <Link href='/reviews'>{page.mobile.reviews}</Link>
            <svg className={styles.reviewRays} viewBox='0 0 12 16' fill='none' aria-hidden='true'>
              <path pathLength={1} d='M2 5l4-4'/>
              <path pathLength={1} d='M2 8l9-1'/>
              <path pathLength={1} d='M2 11l8 3'/>
            </svg>
          </Reveal>
          <div className={styles.mobileGuides}>
            <Link href='/science/berberine-patches'>{dictionary.siteFooter.science}</Link>
            <Link href='/faq'>{dictionary.siteFooter.faq}</Link>
          </div>
        </section>

      </main>
      <SiteFooter dictionary={dictionary}/>
      {offer && <Suspense><ProductViewEvent offer={offer}/></Suspense>}
      <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}/>
      <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}/>
    </>
  );
};
