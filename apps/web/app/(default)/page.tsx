import { product } from '@/entities/product';
import { getProductOffer } from '@/entities/product/index.server';
import { HomePage } from '@/_pages/home';
import { defaultLocale } from '@/shared/config/i18n';
import { getDictionary } from '@/shared/lib/i18n/index.server';

import type { Metadata, Viewport } from 'next';

export const viewport: Viewport = { viewportFit: 'cover' };

// Edge ISR: purged by revalidateStorefront() on catalog/stock writes; TTL is a fallback.
export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  const dictionary = await getDictionary(defaultLocale);

  return {
    title: dictionary.metadata.title,
    description: dictionary.metadata.description,
    alternates: {
      canonical: '/',
    },
    openGraph: {
      title: dictionary.metadata.title,
      description: dictionary.metadata.description,
      url: '/',
      siteName: 'Luvlae',
      type: 'website',
      images: [{
        url: '/images/luvlae-og-home.webp',
        width: 1200,
        height: 630,
        alt: 'Luvlae Berberine Patches box and pearly patch sheet',
      }],
    },
    twitter: { card: 'summary_large_image' },
  };
}

export default async function HomeRoute() {
  const [dictionary, offer] = await Promise.all([
    getDictionary(defaultLocale), getProductOffer(product.sku),
  ]);

  return <HomePage dictionary={dictionary} offer={offer}/>;
}
