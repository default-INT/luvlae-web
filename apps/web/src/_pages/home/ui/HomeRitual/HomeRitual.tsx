import Image from 'next/image';
import Link from 'next/link';

import { ProductRating } from '@/entities/product/index.ui';
import { Reveal } from '@/shared/ui/Reveal';

import { HomePolicyLinks } from '../HomePolicyLinks';
import sectionStyles from '../home-section.module.scss';

import styles from './styles.module.scss';

import type { Dictionary } from '@/shared/config/i18n';

interface Props {
  copy: Dictionary['home'];
}

export const HomeRitual = (props: Props) => {
  const { copy: home } = props;
  const { redesign: copy } = home;

  return (
    <Reveal
      as='section'
      className={styles.section}
      aria-labelledby='ritual-heading'
    >
      <Image
        src='/images/main/luvlae-home-ritual.webp'
        alt={copy.finalImageAlt}
        width={1536}
        height={1024}
        sizes='(max-width: 759px) 92vw, (max-width: 1144px) 45vw, 524px'
      />
      <Link href='/reviews' className={styles.rating}>
        <ProductRating copy={home.feedback} variant='inline'/>
      </Link>
      <Reveal className={styles.heading}>
        <h2 id='ritual-heading'>
          <span className={styles.titleLine}>{copy.finalTitle}</span>{' '}
          <span className={`${styles.titleLine} ${styles.emphasis}`}>{copy.finalEmphasis}</span>
        </h2>
      </Reveal>
      <p>{copy.finalDescription}</p>
      <Link href='#purchase' className={sectionStyles.button}>{copy.choosePack}</Link>
      <HomePolicyLinks copy={copy} variant='stack'/>
      <Link href='/reviews' className={sectionStyles.panelLink}>{copy.readReviews}</Link>
    </Reveal>
  );
};
