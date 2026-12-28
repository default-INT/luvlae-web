import Link from 'next/link';

import { Reveal } from '@/shared/ui/Reveal';

import { StoriesCarousel } from '../StoriesCarousel';
import sectionStyles from '../home-section.module.scss';

import styles from './styles.module.scss';

import type { Dictionary } from '@/shared/config/i18n';

interface Props {
  copy: Dictionary['home'];
}

export const HomeReviews = (props: Props) => {
  const { copy: home } = props;
  const { redesign: copy } = home;
  const reviews = [home.reviews.items.one, home.reviews.items.two, home.reviews.items.three];

  return (
    <Reveal
      as='section'
      className={`${styles.section} ${sectionStyles.panel}`}
      id='reviews'
      aria-labelledby='reviews-heading'
    >
      <div className={`${sectionStyles.panelHeading} ${styles.heading}`}>
        <h2 id='reviews-heading'>
          <span className={styles.titleLine}>{copy.reviewsTitle}</span><br/>
          <span className={`${styles.titleLine} ${styles.emphasis}`}>{copy.reviewsEmphasis}</span>
        </h2>
        <p>{copy.reviewsDescription}</p>
      </div>
      <StoriesCarousel
        trackId='reviews-slides'
        label={copy.customerReviews}
        slideLabels={reviews.map(review => review.title)}
        copy={copy.carousel}
      >
        {reviews.map(review => (
          <article className={styles.reviewCard} key={review.title}>
            <span aria-hidden='true'>“</span>
            <h3>{review.title}</h3>
            <blockquote>{review.excerpt}</blockquote>
          </article>
        ))}
      </StoriesCarousel>
      <Link href='/reviews' className={`${sectionStyles.button} ${styles.panelButton}`}>{copy.readAllReviews}</Link>
    </Reveal>
  );
};
