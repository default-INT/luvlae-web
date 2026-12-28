import styles from './styles.module.scss';

import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  showLabel: string;
  hideLabel: string;
}

export const MoreReviews = (props: Props) => {
  const { children, showLabel, hideLabel } = props;

  return (
    <details className={styles.moreReviews}>
      <summary className={styles.toggle}>
        <span className={styles.closedLabel}>{showLabel}</span>
        <span className={styles.openLabel}>{hideLabel}</span>
        <svg
          className={styles.chevron}
          viewBox='0 0 20 20'
          fill='none'
          aria-hidden='true'
        >
          <path d='m4 7 6 6 6-6' stroke='currentColor' strokeWidth='1.8' strokeLinecap='round' strokeLinejoin='round'/>
        </svg>
      </summary>
      {children}
    </details>
  );
};
