import { ReviewsPage } from '@/_pages/reviews';
import { isStage } from '@/shared/config/environment';
import { defaultLocale } from '@/shared/config/i18n';
import { defaultOgImage } from '@/shared/config/site';
import { getDictionary } from '@/shared/lib/i18n/index.server';

import type { Metadata } from 'next';

export const dynamic = 'force-static';

export async function generateMetadata(): Promise<Metadata> {
  const { reviewsPage: { metadata } } = await getDictionary(defaultLocale);

  return {
    ...metadata,
    alternates: { canonical: '/reviews' },
    robots: isStage ? { index: false, follow: false } : undefined,
    openGraph: {
      ...metadata,
      url: '/reviews',
      siteName: 'Luvlae',
      type: 'website',
      images: [defaultOgImage],
    },
    twitter: {
      ...metadata,
      card: 'summary_large_image',
      images: [defaultOgImage],
    },
  };
}

export default async function ReviewsRoute() {
  const dictionary = await getDictionary(defaultLocale);

  return <ReviewsPage dictionary={dictionary}/>;
}
