import Link from 'next/link';

import { ArrowUpRightIcon } from '../ArrowUpRightIcon';

import styles from './styles.module.scss';

import type { ReactNode } from 'react';

interface Props {
  href: string;
  children: ReactNode;
  variant?: 'dark' | 'light' | 'outline' | 'text';
  external?: boolean;
  className?: string;
  analyticsEvent?: string;
  analyticsLocation?: string;
}

export const ActionLink = (props: Props) => {
  const { href, children, variant = 'dark', external = false, className = '', analyticsEvent, analyticsLocation } = props;
  const classes = `${styles.link} ${styles[variant]} ${className}`;

  if (external) {
    return (
      <a
        className={classes}
        href={href}
        target='_blank'
        rel='noopener noreferrer sponsored'
        data-analytics-event={analyticsEvent}
        data-analytics-location={analyticsLocation}
      >
        <span>{children}</span>
        <ArrowUpRightIcon className={styles.arrow}/>
      </a>
    );
  }

  return (
    <Link className={classes} href={href}>
      <span>{children}</span>
      <ArrowUpRightIcon className={styles.arrow}/>
    </Link>
  );
};
