import type { ReactNode } from 'react';
import styles from './SectionHeader.module.css';

interface EyebrowProps {
  children: ReactNode;
  tone?: 'red' | 'teal' | 'muted' | 'white';
  className?: string;
}

/** Small monospace label above headings, e.g. "01 — THE PODCASTS". */
export function Eyebrow({ children, tone = 'red', className }: EyebrowProps) {
  return <p className={[styles.eyebrow, styles[tone], className].filter(Boolean).join(' ')}>{children}</p>;
}

interface SectionHeaderProps {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: 'light' | 'dark';
  as?: 'h1' | 'h2';
}

/** Eyebrow + big heading + optional intro, laid out side by side on wide screens. */
export function SectionHeader({ eyebrow, title, intro, tone = 'light', as: Heading = 'h2' }: SectionHeaderProps) {
  return (
    <div className={styles.header}>
      <div className={styles.titleBlock}>
        <Eyebrow tone={tone === 'dark' ? 'teal' : 'red'}>{eyebrow}</Eyebrow>
        <Heading className={styles.title}>{title}</Heading>
      </div>
      {intro && <p className={[styles.intro, tone === 'dark' && styles.introDark].filter(Boolean).join(' ')}>{intro}</p>}
    </div>
  );
}
