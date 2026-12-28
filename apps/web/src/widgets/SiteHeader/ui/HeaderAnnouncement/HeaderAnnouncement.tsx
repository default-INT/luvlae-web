'use client';

import { usePathname } from 'next/navigation';

import styles from '../../styles.module.scss';

interface Props {
  homePath: string;
  text: string;
}

export const HeaderAnnouncement = (props: Props) => {
  const { homePath, text } = props;
  const pathname = usePathname();
  const currentPath = pathname?.replace(/\/$/, '') || '/';

  if (currentPath !== homePath) return null;

  return <p className={styles.announcement}>{text}</p>;
};
