import { pageLastModified, siteUrl } from '@/shared/config/site';
import { indexableInformationPaths } from '@/_pages/information';
import { isStage } from '@/shared/config/environment';

import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  if (isStage) return [];

  const paths = [
    '/', '/contact', '/shipping', '/returns', '/terms', '/privacy', '/about-product',
    '/products/berberine-patches', '/reviews', '/ingredients', '/videos/berberine-patches',
    ...indexableInformationPaths,
  ];

  return paths.map(path => ({
    url: siteUrl(path),
    lastModified: pageLastModified[path],
  }));
}
