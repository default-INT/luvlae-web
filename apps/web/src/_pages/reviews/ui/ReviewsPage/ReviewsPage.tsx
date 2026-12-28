import Link from 'next/link';

import { SiteFooter } from '@/widgets/SiteFooter';
import { SiteHeader } from '@/widgets/SiteHeader';

import { MoreReviews } from '../MoreReviews';
import { ReviewRow } from '../ReviewRow';

import styles from './styles.module.scss';

import type { Dictionary } from '@/shared/config/i18n';

interface Props {
  dictionary: Dictionary;
}

const visibleReviewCount = 5;
const reviewExcerptCount = 4;

export const ReviewsPage = (props: Props) => {
  const { dictionary } = props;
  const { reviewsPage, home: { reviews, stories } } = dictionary;
  const { one, two, three, four, five, six, seven, eight } = stories;
  const storyItems = [one, two, three, four, five, six, seven, eight];

  const reviewRows = Object.entries(reviews.items).map(([key, review], index) => (
    <ReviewRow
      key={key}
      {...review}
      number={index + 1}
      label={reviews.label}
      ratingLabel={reviews.ratingLabel}
    />
  ));

  return (
    <>
      <SiteHeader dictionary={dictionary}/>
      <main className={styles.main}>
        <header className={styles.header}>
          <div className={styles.container}>
            <h1>{reviewsPage.title}</h1>
            <p>{reviewsPage.metadata.description}</p>
            <Link href='#routine-stories'>{reviewsPage.storiesLink}</Link>
          </div>
        </header>
        <div className={styles.container}>
          <section className={styles.section} aria-labelledby='full-reviews-heading'>
            <h2 id='full-reviews-heading'>{reviewsPage.reviewListTitle}</h2>
            <p>{reviews.disclosure}</p>
            <p>{reviews.note}</p>
            {reviewRows.slice(0, visibleReviewCount)}
            <MoreReviews showLabel={reviews.more} hideLabel={reviews.less}>
              {reviewRows.slice(visibleReviewCount)}
            </MoreReviews>
          </section>
          <section className={styles.section} id='routine-stories' aria-labelledby='routine-stories-heading'>
            <h2 id='routine-stories-heading'>{reviewsPage.storiesTitle}</h2>
            <p>{reviewsPage.storiesDisclosure}</p>
            <ul className={styles.stories}>
              {storyItems.map((story, index) => (
                <li className={styles.story} key={story.label}>
                  <h3>{story.label}</h3>
                  <blockquote>{story.quote}</blockquote>
                  {index >= reviewExcerptCount && <small>{reviewsPage.exampleLabel}</small>}
                </li>
              ))}
            </ul>
          </section>
          <Link className={styles.productLink} href='/products/berberine-patches'>
            {reviewsPage.productLink}
          </Link>
        </div>
      </main>
      <SiteFooter dictionary={dictionary}/>
    </>
  );
};
