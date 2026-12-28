import Image from 'next/image';
import Link from 'next/link';

import { product } from '@/entities/product';
import { ArrowUpRightIcon } from '@/shared/ui/ArrowUpRightIcon';
import { Reveal } from '@/shared/ui/Reveal';

import { StoriesCarousel } from '../StoriesCarousel';
import sectionStyles from '../home-section.module.scss';

import styles from './styles.module.scss';

import type { Dictionary } from '@/shared/config/i18n';

interface Props {
  copy: Dictionary['home']['redesign'];
}

export const HomeRoutine = (props: Props) => {
  const { copy } = props;
  const routineTitle = `${copy.routine.title} ${copy.routine.titleEnd}`;

  const routine = [
    {
      ...copy.routine.peel,
      source: '/images/main/luvlae-berberine-patch-peeling-from-backing.webp',
    },
    {
      ...copy.routine.wear,
      source: '/images/main/luvlae-berberine-patch-on-upper-arm.webp',
    },
    {
      ...copy.routine.pack,
      source: '/images/main/luvlae-berberine-patches-in-handbag.webp',
    },
  ];

  return (
    <section className={styles.routineSection} aria-labelledby='routine-heading'>
      <Reveal className={styles.content}>
        <div className={`${sectionStyles.panel} ${styles.panel}`}>
          <div className={sectionStyles.panelHeading}>
            <h2 id='routine-heading'>
              <span>{copy.routine.title}</span>{' '}<span>{copy.routine.titleEnd}</span>
            </h2>
            <p>{copy.routine.description}</p>
          </div>
          <StoriesCarousel
            trackId='routine-slides'
            label={routineTitle}
            slideLabels={routine.map(item => item.caption)}
            copy={copy.carousel}
          >
            {routine.map(item => (
              <figure className={styles.routineCard} key={item.source}>
                <Image
                  src={item.source}
                  alt={item.alt}
                  width={1280}
                  height={853}
                  sizes='(max-width: 759px) 76vw, (max-width: 1160px) 58vw, 670px'
                />
                <figcaption>{item.caption}</figcaption>
              </figure>
            ))}
          </StoriesCarousel>
        </div>
        <Link href={product.path} className={`${sectionStyles.button} ${styles.routineButton}`}>
          {copy.viewProduct} <ArrowUpRightIcon/>
        </Link>
      </Reveal>
    </section>
  );
};
