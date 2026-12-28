import styles from './styles.module.scss';

import type { HTMLAttributes } from 'react';

interface Props extends HTMLAttributes<HTMLElement> {
  as?: 'div' | 'section' | 'p';
  delay?: number;
}

export const Reveal = (props: Props) => {
  const { as: Tag = 'div', children, className = '', delay = 0, style, ...attributes } = props;

  return (
    <>
      <script src='/scripts/reveal-on-scroll.js' async/>
      <Tag
        {...attributes}
        className={[styles.reveal, className].filter(Boolean).join(' ')}
        data-reveal
        style={delay ? { ...style, animationDelay: `${delay}ms` } : style}
        suppressHydrationWarning
      >
        {children}
      </Tag>
    </>
  );
};
