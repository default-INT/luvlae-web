import Image from 'next/image';
import Link from 'next/link';

import { product } from '@/entities/product';
import { Reveal } from '@/shared/ui/Reveal';

import { HomeRepeatPurchase } from '../HomePurchase';

import styles from './styles.module.scss';

import type { Dictionary } from '@/shared/config/i18n';

interface Props {
  dictionary: Dictionary;
}

export const HomeGuides = (props: Props) => {
  const { dictionary } = props;
  const { home, siteHeader, commerce } = dictionary;
  const { redesign: copy } = home;

  const guides = [
    { label: siteHeader.navigation.aboutProduct, href: '/about-product' },
    { label: siteHeader.navigation.patches, href: product.path },
    { label: siteHeader.navigation.ingredients, href: '/ingredients' },
    { label: siteHeader.navigation.howToUse, href: '/how-to-use-berberine-patches' },
    { label: siteHeader.navigation.safety, href: '/berberine-patch-safety' },
    { label: siteHeader.navigation.science, href: '/science/berberine-patches' },
    { label: siteHeader.navigation.faq, href: '/faq' },
    { label: copy.customerReviews, href: '/reviews' },
  ];

  return (
    <Reveal>
      <section className={styles.section} aria-labelledby='guides-heading'>
        <div className={styles.intro}>
          <h2 id='guides-heading'>{copy.guideTitle}</h2>
          <p className={styles.guideSubtitle}>{copy.guideSubtitle}</p>
        </div>
        <div className={styles.banner}>
          <Image
            className={styles.guideImage}
            src='/images/main/luvlae-still-curious-banner.webp'
            alt={copy.guideImageAlt}
            width={2020}
            height={778}
            sizes='(width < 760px) 92vw, 760px'
          />
          <Image
            className={styles.originBadge}
            src='/images/main/still-curious-origin-badge.webp'
            alt={copy.guideOriginBadgeAlt}
            width={520}
            height={415}
            sizes='(max-width: 760px) 30vw, 170px'
          />
        </div>
        <ul className={styles.guideLinks}>
          {guides.map(guide => <li key={guide.href}><Link href={guide.href}>{guide.label}</Link></li>)}
        </ul>
        <div className={styles.purchase}>
          <HomeRepeatPurchase copy={commerce}/>
        </div>
      </section>
    </Reveal>
  );
};
