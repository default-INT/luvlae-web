'use client';

import { usePathname } from 'next/navigation';

import { LockIcon } from '@/shared/ui/LockIcon';

import styles from '../../styles.module.scss';

import type { ReactNode } from 'react';

interface Props {
  brand: ReactNode;
  secureLabel: string;
}

export const DeliveryHeader = (props: Props) => {
  const { brand, secureLabel } = props;
  const pathname = usePathname()?.replace(/\/$/, '');

  if (pathname !== '/checkout') return null;

  return (
    <header className={styles.deliveryHeader}>
      {brand}
      <span className={styles.secureCheckout}>
        <LockIcon/>
        {secureLabel}
      </span>
    </header>
  );
};
