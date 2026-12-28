import { interpolate } from '@/shared/lib/i18n';

import styles from './styles.module.scss';

import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  trackId: string;
  label: string;
  slideLabels: string[];
  copy: { slide: string };
}

export const StoriesCarousel = (props: Props) => {
  const { children, trackId, label, slideLabels, copy } = props;

  return (
    <div className={styles.carousel}>
      <div
        id={trackId}
        className={styles.track}
        role='region'
        aria-label={label}
        tabIndex={0}
        data-stories-track
      >
        {children}
      </div>
      <div className={styles.pagination} data-stories-pagination>
        {slideLabels.map((title, index) => (
          <button
            key={title}
            type='button'
            aria-controls={trackId}
            aria-label={interpolate(copy.slide, { title, position: index + 1, total: slideLabels.length })}
            aria-current={index === 0 ? 'true' : undefined}
            suppressHydrationWarning
          />
        ))}
      </div>
    </div>
  );
};
