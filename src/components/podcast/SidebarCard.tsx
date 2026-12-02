import type { ReactNode } from 'react';
import { SmartLink } from '@/components/ui/SmartLink';
import styles from './SidebarCard.module.css';

interface SidebarCardProps {
  eyebrow?: string;
  tone?: 'light' | 'dark';
  children: ReactNode;
}

/** A card in the show page sidebar. */
export function SidebarCard({ eyebrow, tone = 'light', children }: SidebarCardProps) {
  return (
    <section className={`${styles.card} ${tone === 'dark' ? styles.dark : ''}`}>
      {eyebrow && <h2 className={styles.eyebrow}>{eyebrow}</h2>}
      {children}
    </section>
  );
}

interface SidebarRowProps {
  to: string;
  title: string;
  meta: string;
  /** Image path, or a ReactNode (e.g. an icon tile). */
  media: string | ReactNode;
}

/** Thumbnail + title + meta row, used for "Also from Paul", short stories, etc. */
export function SidebarRow({ to, title, meta, media }: SidebarRowProps) {
  return (
    <SmartLink to={to} className={styles.row}>
      {typeof media === 'string' ? <img src={media} alt="" className={styles.thumb} /> : media}
      <span className={styles.rowText}>
        <span className={styles.rowTitle}>{title}</span>
        <span className={styles.rowMeta}>{meta}</span>
      </span>
    </SmartLink>
  );
}

export { styles as sidebarStyles };
