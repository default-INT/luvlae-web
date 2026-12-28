import Link from 'next/link';

import styles from './styles.module.scss';

import type { Dictionary } from '@/shared/config/i18n';

interface Props {
  copy: Dictionary['home']['redesign'];
  variant: 'strip' | 'stack';
}

export const HomePolicyLinks = (props: Props) => {
  const { copy, variant } = props;

  return (
    <div className={variant === 'strip' ? styles.strip : styles.stack}>
      <div className={styles.links}>
        <Link href='/shipping'>
          <svg width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='currentColor' aria-hidden='true'>
            <path d='M3 5h11v12H9m-4 0H3v-4m11-5h4l4 4v5h-2m-4 0h-2M1 8h6m-5 3h4m12-3v4h4'/>
            <circle cx='7' cy='17' r='2'/>
            <circle cx='18' cy='17' r='2'/>
          </svg>
          {variant === 'strip' ? copy.shippingShort : copy.shippingLong}
        </Link>
        <Link href='/returns'>
          <svg width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='currentColor' aria-hidden='true'>
            <path d='M12 2.5 20 6v5.5c0 4.5-3 7.7-8 10-5-2.3-8-5.5-8-10V6l8-3.5Z'/>
            <path d='m8.5 11.8 2.4 2.4 4.7-4.7'/>
          </svg>
          {variant === 'strip' ? copy.guaranteeShort : copy.guaranteeLong}
        </Link>
      </div>
      {variant === 'strip' && <p>{copy.policyNote}</p>}
    </div>
  );
};
