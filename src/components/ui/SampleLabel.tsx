import type { BookSample } from '@/data/books';
import styles from './SampleLabel.module.css';

/**
 * A free-sample button's text: Paul's full label plus "(PDF)" on wider screens, his short label on phones
 * so the pill fits on one line (the download icon already says it's a file). Only one is ever displayed,
 * so screen readers read one.
 */
export function SampleLabel({ sample }: { sample: BookSample }) {
  return (
    <>
      <span className={styles.full}>{sample.label} (PDF)</span>
      <span className={styles.short}>{sample.shortLabel || sample.label}</span>
    </>
  );
}
