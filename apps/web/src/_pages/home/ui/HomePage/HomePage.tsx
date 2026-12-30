import Link from 'next/link';

import { product } from '@/entities/product';
import { siteUrl } from '@/shared/config/site';
import { ArrowUpRightIcon } from '@/shared/ui/ArrowUpRightIcon';
import { Reveal } from '@/shared/ui/Reveal';
import { SiteFooter } from '@/widgets/SiteFooter';

import { HomePurchaseProvider, HomePurchaseSection } from '../HomePurchase';
import { HomeGuides } from '../HomeGuides';
import { HomeHero } from '../HomeHero';
import { HomePolicyLinks } from '../HomePolicyLinks';
import { ProductVideo } from '../ProductVideo';
import { HomeRitual } from '../HomeRitual';
import { HomeRoutine } from '../HomeRoutine';
import { HomeStories } from '../HomeStories';
import { HomeReviews } from '../HomeReviews';
import sectionStyles from '../home-section.module.scss';

import styles from './styles.module.scss';

import type { ProductOffer } from '@/entities/product';
import type { Dictionary } from '@/shared/config/i18n';

const websiteSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': siteUrl('/#organization'),
      name: 'Luvlae',
      url: siteUrl('/'),
    },
    {
      '@type': 'WebSite',
      name: 'Luvlae',
      url: siteUrl('/'),
      publisher: { '@id': siteUrl('/#organization') },
    },
  ],
};

export interface HomePageProps {
  dictionary: Dictionary;
  offer?: ProductOffer | null;
}

export const HomePage = (props: HomePageProps) => {
  const { dictionary, offer } = props;
  const { home } = dictionary;
  const { redesign: copy } = home;

  return (
    <>
      <script src='/scripts/stories-carousel.js' async/>
      <div className={styles.home}>
        <main className={styles.main}>
          <HomeHero dictionary={dictionary}/>

          <HomeRoutine copy={copy}/>

          <div className={styles.viewProduct}>
            <Reveal>
              <Link href={product.path} className={`${sectionStyles.button} ${styles.viewProductButton}`}>
                {copy.viewProduct} <ArrowUpRightIcon/>
              </Link>
            </Reveal>
          </div>

          <Reveal>
            <HomePolicyLinks copy={copy} variant='strip'/>
          </Reveal>
          <Reveal as='p' className={styles.brandStrip}>{copy.brandStrip}</Reveal>

          <HomePurchaseProvider offer={offer ?? null}>
            <HomePurchaseSection dictionary={dictionary}/>

            <HomeStories copy={home}/>

            <HomeGuides dictionary={dictionary}/>
          </HomePurchaseProvider>

          <HomeReviews copy={home}/>

          <Reveal className={`${styles.container} ${styles.film}`}>
            <ProductVideo copy={home.video}/>
            <Link href='/videos/berberine-patches' className={sectionStyles.panelLink}>{home.video.fallback}</Link>
          </Reveal>

          <HomeRitual copy={home}/>
        </main>
      </div>
      <SiteFooter dictionary={dictionary}/>
      <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}/>
    </>
  );
};
