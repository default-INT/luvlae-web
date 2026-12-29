import { randomInt } from 'node:crypto';

import Image from 'next/image';
import Link from 'next/link';
import { Suspense } from 'react';

import { siteUrl } from '@/shared/config/site';
import { getOfferSchema, product } from '@/entities/product';
import { ProductRating } from '@/entities/product/index.ui';
import { getProductOffer } from '@/entities/product/index.server';
import { ProductPurchase } from '@/features/shopping-cart';
import { defaultLocale } from '@/shared/config/i18n';
import { getDictionary } from '@/shared/lib/i18n/index.server';
import { ArrowUpRightIcon } from '@/shared/ui/ArrowUpRightIcon';
import { ActionLink } from '@/shared/ui/ActionLink';
import { Reveal } from '@/shared/ui/Reveal';
import { ProductGallery } from '@/widgets/ProductGallery';
import { SiteFooter } from '@/widgets/SiteFooter';

import { CustomerStory } from '../CustomerStory';
import { ProductFaq } from '../ProductFaq';
import { ProductViewEvent } from '../ProductViewEvent';

import { AnimatedDisclosure } from './ui/AnimatedDisclosure';
import styles from './styles.module.scss';

export const ProductPage = async () => {
  const [dictionary, offer] = await Promise.all([
    getDictionary(defaultLocale), getProductOffer(product.sku),
  ]);

  const { productPage: page, commerce } = dictionary;
  const { feedback, reviews } = dictionary.home;
  const customerReviews = Object.values(reviews.items);
  const titleReviewIndex = randomInt(customerReviews.length);
  const otherReviewIndex = randomInt(customerReviews.length - 1);
  const galleryReviewIndex = otherReviewIndex < titleReviewIndex ? otherReviewIndex : otherReviewIndex + 1;

  const facts = [
    { title: page.verification.countTitle, body: page.verification.countBody, mark: String(product.count) },
    { title: page.verification.formatTitle, body: page.verification.formatBody, mark: '↗' },
    { title: page.verification.labelTitle, body: page.verification.labelBody, mark: '✓' },
  ];

  const steps = [
    { number: page.routine.stepOneNumber, title: page.routine.stepOneTitle, body: page.routine.stepOneBody },
    { number: page.routine.stepTwoNumber, title: page.routine.stepTwoTitle, body: page.routine.stepTwoBody },
    { number: page.routine.stepThreeNumber, title: page.routine.stepThreeTitle, body: page.routine.stepThreeBody },
    { number: page.routine.stepFourNumber, title: page.routine.stepFourTitle, body: page.routine.stepFourBody },
  ];

  const resources = [
    {
      title: page.resources.ingredientsTitle,
      body: page.resources.ingredientsBody,
      icon: '/images/icons/ingredients-guide-icon.svg',
      href: '/ingredients',
    },
    {
      title: page.resources.howToTitle,
      body: page.resources.howToBody,
      icon: '/images/icons/patch-use-guide-icon.svg',
      href: '/how-to-use-berberine-patches',
    },
    {
      title: page.resources.safetyTitle,
      body: page.resources.safetyBody,
      icon: '/images/icons/patch-safety-guide-icon.svg',
      href: '/berberine-patch-safety',
    },
    {
      title: page.resources.scienceTitle,
      body: page.resources.scienceBody,
      icon: '/images/icons/berberine-research-guide-icon.svg',
      href: '/science/berberine-patches',
    },
  ];

  const mobileGuides = [
    { ...resources[0], label: page.mobile.ingredients, body: page.routine.stepOneBody },
    { ...resources[1], label: page.mobile.howTo, body: page.routine.stepTwoBody },
    { ...resources[2], label: page.mobile.safety, body: page.routine.stepFourBody },
  ];

  const questions = Object.values(page.faq.items);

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
          <nav className={styles.breadcrumb} aria-label={page.breadcrumbLabel}>
            <Link href='/'>{page.home}</Link>
            <span aria-hidden='true'>/</span>
            <span aria-current='page'>{page.breadcrumbCurrent}</span>
          </nav>
          <section id='purchase' className={styles.hero} aria-labelledby='product-title'>
            <div className={styles.heroMedia}>
              <ProductGallery
                dictionary={page.hero}
                unitsSoldCount={commerce.unitsSoldCount}
                unitsSoldLabel={commerce.unitsSoldLabel}
              />
              <div className={styles.galleryFeedback}>
                <ProductRating copy={feedback} href='/reviews' variant='product'/>
                <CustomerStory
                  label={page.hero.customerStory}
                  review={customerReviews[galleryReviewIndex]}
                  starsLabel={feedback.starsLabel}
                  matchRatingHeight
                />
              </div>
            </div>
            <div className={styles.heroCopy}>
              <div className={styles.titleRow}>
                <div className={styles.titleHeading}>
                  <p className={styles.eyebrow}>{page.hero.eyebrow}</p>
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
                <div className={styles.titleStory}>
                  <CustomerStory review={customerReviews[titleReviewIndex]} starsLabel={feedback.starsLabel}/>
                </div>
              </div>
              <p className={styles.subtitle}>{page.hero.subtitle}</p>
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
              <p className={styles.purchaseNote}>{page.hero.purchaseNote}</p>
              <Link className={`${styles.inlineLink} ${styles.detailsLink}`} href='#product-details'>
                {page.hero.secondaryAction} <ArrowUpRightIcon/>
              </Link>
              <ul className={styles.benefits}>
                {Object.values(page.hero.benefits).map(benefit => (
                  <li key={benefit.title}>
                    <span aria-hidden='true'>✓</span>
                    <p><strong>{benefit.title}</strong> — {benefit.description}</p>
                  </li>
                ))}
              </ul>
              <dl className={styles.details}>
                <div><dt>{page.hero.detailOneLabel}</dt><dd>{page.hero.detailOneValue}</dd></div>
                <div><dt>{page.hero.detailTwoLabel}</dt><dd>{page.hero.detailTwoValue}</dd></div>
                <div><dt>{page.hero.detailThreeLabel}</dt><dd>{page.hero.detailThreeValue}</dd></div>
                <div><dt>{page.hero.detailFourLabel}</dt><dd>{page.hero.detailFourValue}</dd></div>
              </dl>
            </div>
          </section>
        </div>

        <section className={`${styles.mobileDetails} ${styles.container}`} aria-labelledby='mobile-routine-title'>
          <div className={styles.lifestyle}>
            <Image
              src='/images/main/luvlae-mobile-routine-background.webp'
              alt={page.mobile.routineImageAlt}
              fill
              sizes='(max-width: 620px) calc(100vw - 40px), 1px'
            />
            <Reveal>
              <h2 id='mobile-routine-title'>
                {page.mobile.routineTitle}
                <svg className={styles.routineStar} viewBox='0 0 20 20' fill='none' aria-hidden='true'>
                  <path pathLength={1} d='M10 1c1 6 3 8 9 9-6 1-8 3-9 9-1-6-3-8-9-9 6-1 8-3 9-9Z'/>
                </svg>
              </h2>
              <p>{page.mobile.routineBody}</p>
            </Reveal>
          </div>
          <script src='/scripts/animated-disclosure.js' async/>
          <div className={styles.disclosures}>
            {mobileGuides.map(guide => (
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

        <section className={styles.verification} id='product-details' aria-labelledby='verification-title'>
          <div className={styles.container}>
            <Reveal className={styles.sectionIntro}>
              <p className={styles.eyebrow}>{page.verification.eyebrow}</p>
              <h2 id='verification-title'>{page.verification.title}</h2>
              <p>{page.verification.description}</p>
            </Reveal>
            <Reveal className={styles.factGrid}>
              {facts.map(fact => (
                <article className={styles.factCard} key={fact.title}>
                  <span className={styles.factMark} aria-hidden='true'>{fact.mark}</span>
                  <h3>{fact.title}</h3><p>{fact.body}</p>
                </article>
              ))}
            </Reveal>
            <p className={styles.sourceNote}>{page.verification.source}</p>
          </div>
        </section>

        <section className={styles.routine} aria-labelledby='routine-title'>
          <div className={styles.container}>
            <Reveal className={styles.routineTop}>
              <div className={styles.sectionIntro}>
                <p className={styles.eyebrow}>{page.routine.eyebrow}</p>
                <h2 id='routine-title'>{page.routine.title}</h2>
                <p>{page.routine.description}</p>
              </div>
              <ActionLink href='/how-to-use-berberine-patches' variant='text'>{page.routine.link}</ActionLink>
            </Reveal>
            <Reveal className={styles.stepGrid}>
              {steps.map(step => (
                <article className={styles.stepCard} key={step.number}>
                  <span aria-hidden='true'>{step.number}</span><h3>{step.title}</h3><p>{step.body}</p>
                </article>
              ))}
            </Reveal>
            <Reveal>
              <figure className={styles.routineImage}>
                <Image
                  src='/images/luvlae-berberine-patches-everyday-use-scenes.webp'
                  alt={page.routine.imageAlt}
                  width={512}
                  height={512}
                  sizes='(max-width: 800px) 100vw, 44vw'
                />
                <figcaption>{page.routine.imageNote}</figcaption>
              </figure>
            </Reveal>
          </div>
        </section>

        <section className={styles.resources} aria-labelledby='resources-title'>
          <div className={styles.container}>
            <Reveal className={styles.sectionIntro}>
              <p className={styles.eyebrow}>{page.resources.eyebrow}</p>
              <h2 id='resources-title'>{page.resources.title}</h2>
              <p>{page.resources.description}</p>
            </Reveal>
            <Reveal className={styles.resourceGrid}>
              {resources.map(resource => (
                <article className={styles.resourceCard} key={resource.href}>
                  <div className={styles.resourceIcon}><Image src={resource.icon} alt='' width={24} height={24}/></div>
                  <h3>{resource.title}</h3><p>{resource.body}</p>
                  <Link href={resource.href}>{page.resources.link} <ArrowUpRightIcon/></Link>
                </article>
              ))}
            </Reveal>
          </div>
        </section>

        <section className={styles.evidence} aria-labelledby='evidence-title'>
          <div className={styles.container}>
            <Reveal className={styles.evidenceGrid}>
              <div>
                <p className={styles.eyebrow}>{page.evidence.eyebrow}</p>
                <h2 id='evidence-title'>{page.evidence.title}</h2>
                <p>{page.evidence.description}</p>
                <ActionLink href='/science/berberine-patches' variant='text'>{page.evidence.link}</ActionLink>
              </div>
              <aside className={styles.evidenceNote}>
                <span className={styles.noteIcon} aria-hidden='true'>i</span>
                <h3>{page.evidence.noteTitle}</h3><p>{page.evidence.noteBody}</p>
              </aside>
            </Reveal>
          </div>
        </section>

        <section className={styles.faq} aria-labelledby='faq-title'>
          <div className={styles.container}>
            <Reveal className={styles.sectionIntro}>
              <p className={styles.eyebrow}>{page.faq.eyebrow}</p>
              <h2 id='faq-title'>{page.faq.title}</h2>
              <p>{page.faq.description}</p>
            </Reveal>
            <ProductFaq questions={questions}/>
            <Link className={styles.inlineLink} href='/faq'>{page.faq.moreLink} <ArrowUpRightIcon/></Link>
          </div>
        </section>

        <section className={styles.cta} aria-labelledby='cta-title'>
          <div className={styles.container}>
            <Reveal className={styles.ctaBox}>
              <div>
                <p className={styles.eyebrow}>{page.cta.eyebrow}</p>
                <h2 id='cta-title'>{page.cta.title}</h2>
                <p>{page.cta.description}</p>
                <small>{page.cta.note}</small>
              </div>
              <ActionLink
                href={`${product.bestValuePath}#purchase`}
                variant='light'
              >
                {page.cta.button}
              </ActionLink>
            </Reveal>
          </div>
        </section>
      </main>
      <SiteFooter dictionary={dictionary} compactProduct/>
      {offer && <Suspense><ProductViewEvent offer={offer}/></Suspense>}
      <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}/>
      <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}/>
    </>
  );
};
