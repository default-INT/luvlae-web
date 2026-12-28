import Image from 'next/image';
import Link from 'next/link';

import { ProductRating } from '@/entities/product/index.ui';
import { ArrowUpRightIcon } from '@/shared/ui/ArrowUpRightIcon';

import styles from './styles.module.scss';

import type { Dictionary } from '@/shared/config/i18n';

interface Props {
  dictionary: Dictionary;
}

export const HomeHero = (props: Props) => {
  const { dictionary } = props;
  const { home, commerce } = dictionary;
  const { redesign: copy } = home;

  return (
    <section className={styles.hero} aria-labelledby='home-heading'>
      <div className={styles.heroInner}>
        <picture>
          <source
            media='(max-width: 640px)'
            srcSet='/images/main/luvlae-home-model-mobile.webp'
            width={1800}
            height={900}
          />
          <Image
            className={styles.heroPhoto}
            src='/images/main/luvlae-home-model.webp'
            alt={home.promo.imageAlt}
            width={1090}
            height={887}
            sizes='(max-width: 1100px) 58vw, 680px'
            loading='eager'
            fetchPriority='high'
          />
        </picture>
        <div className={styles.heroMeta}>
          <Link href='/reviews' className={styles.rating}>
            <ProductRating copy={home.feedback} variant='inline' showSeparator/>
          </Link>
          <p className={styles.salesBadge}>
            <svg className={styles.badgeShape} viewBox='0 0 60 60' aria-hidden='true'>
              <path d='M30 3Q36-1 40 6Q49 4 51 13Q59 15 56 24Q62 30 56 36Q59 45 51 47Q49 56 40 54Q36 61 30 57
                Q24 61 20 54Q11 56 9 47Q1 45 4 36Q-2 30 4 24Q1 15 9 13Q11 4 20 6Q24-1 30 3Z'/>
              <path className={styles.badgeSparkles} d='M30 6l1 2 2 1-2 1-1 2-1-2-2-1 2-1z
                M30 48l1 2 2 1-2 1-1 2-1-2-2-1 2-1z'/>
            </svg>
            <strong>{commerce.unitsSoldCount}</strong>
            <span>{commerce.unitsSoldLabel}</span>
          </p>
        </div>
        <div className={styles.heroCopy}>
          <h1 id='home-heading'>
            <span className={styles.productName}>{copy.productName}</span>
            <span className={styles.heroTitle}>
              <span className={styles.heroLine}>{copy.heroTitle}</span>{' '}
              <span className={`${styles.heroLine} ${styles.underline}`}>{copy.heroEmphasis}</span>{' '}
              <span className={`${styles.heroLine} ${styles.underline}`}>{copy.heroEmphasisEnd}</span>
            </span>
          </h1>
          <Link href='/reviews' className={styles.reviewCardLink}>
            <span>{copy.heroReviewPrompt}</span>
            <span className={styles.reviewCardStars} aria-hidden='true'>★★★★★</span>
            <ArrowUpRightIcon className={styles.reviewCardArrow}/>
          </Link>
        </div>
      </div>
    </section>
  );
};
