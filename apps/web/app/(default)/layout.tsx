import '@/shared/styles/globals.css';

import { siteUrl } from '@/shared/config/site';
import { CartRuntime } from '@/features/shopping-cart';
import { getDictionary } from '@/shared/lib/i18n/index.server';
import { Analytics } from '@/_app/analytics';
import { manrope } from '@/shared/styles/fonts';
import { SiteHeader } from '@/widgets/SiteHeader';

import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
};

interface Props {
  children: ReactNode;
}

export default async function DefaultRootLayout(props: Readonly<Props>) {
  const { children } = props;
  const dictionary = await getDictionary('en');

  return (
    <html lang='en' className={manrope.variable}>
      <body>
        <SiteHeader dictionary={dictionary}/>
        {children}
        <CartRuntime copy={dictionary.commerce}/>
        <Analytics/>
      </body>
    </html>
  );
}
