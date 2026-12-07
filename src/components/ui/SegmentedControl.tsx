import { Fragment } from 'react';
import styles from './SegmentedControl.module.css';

export interface SegmentOption<T extends string> {
  value: T;
  label: string;
  /** On phones, start a new row for this option. */
  ownRow?: boolean;
}

interface SegmentedControlProps<T extends string> {
  label: string;
  options: SegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
}

/** Filter tabs (episode feed, logbook legs, interviews): one pill on wide screens, separate chips on phones. */
export function SegmentedControl<T extends string>({ label, options, value, onChange }: SegmentedControlProps<T>) {
  return (
    <div role="group" aria-label={label} className={styles.group}>
      {options.map((opt) => (
        <Fragment key={opt.value}>
          {opt.ownRow && <span className={styles.rowBreak} aria-hidden="true" />}
          <button
            type="button"
            aria-pressed={opt.value === value}
            className={styles.option}
            onClick={() => onChange(opt.value)}
          >
            {opt.label}
          </button>
        </Fragment>
      ))}
    </div>
  );
}
