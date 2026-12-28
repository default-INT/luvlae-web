import Image from 'next/image';
import Link from 'next/link';

import { ArrowUpRightIcon } from '@/shared/ui/ArrowUpRightIcon';
import { Reveal } from '@/shared/ui/Reveal';

import { StoriesCarousel } from '../StoriesCarousel';
import sectionStyles from '../home-section.module.scss';

import styles from './styles.module.scss';

import type { Dictionary } from '@/shared/config/i18n';

interface Props {
  copy: Dictionary['home'];
}

export const HomeStories = (props: Props) => {
  const { copy: home } = props;
  const { redesign: copy } = home;

  const stories = [
    { ...home.stories.one, image: 'luvlae-routine-1.webp', width: 720, height: 960 },
    { ...home.stories.two, image: 'luvlae-routine-2.webp', width: 720, height: 960 },
    { ...home.stories.three, image: 'luvlae-routine-3.webp', width: 720, height: 1280 },
  ];

  return (
    <Reveal
      as='section'
      className={`${styles.section} ${sectionStyles.panel}`}
      aria-labelledby='stories-heading'
    >
      <div className={`${sectionStyles.panelHeading} ${styles.heading}`}>
        <p className={styles.eyebrow}>{home.stories.eyebrow}</p>
        <h2 id='stories-heading'>
          <span className={styles.titleLine}>{copy.storiesTitle}</span>{' '}
          <span className={`${styles.titleLine} ${styles.emphasis}`}>{copy.storiesEmphasis}</span>
        </h2>
      </div>
      <StoriesCarousel
        trackId='stories-slides'
        label={copy.storiesLabel}
        slideLabels={stories.map(story => story.label)}
        copy={copy.carousel}
      >
        {stories.map(story => (
          <figure className={styles.storyCard} key={story.image}>
            <Image
              src={`/images/main/${story.image}`}
              alt={story.imageAlt}
              width={story.width}
              height={story.height}
              sizes='(max-width: 759px) 76vw, (max-width: 1144px) 30vw, 334px'
            />
            <figcaption>
              <blockquote>“{story.quote}”</blockquote>
              <span>{story.label}</span>
            </figcaption>
          </figure>
        ))}
      </StoriesCarousel>
      <p className={styles.disclosure}>{copy.storiesDisclosure}</p>
      <Link href='/reviews#routine-stories' className={sectionStyles.panelLink}>
        {copy.moreStories} <ArrowUpRightIcon/>
      </Link>
    </Reveal>
  );
};
