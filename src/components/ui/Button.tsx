import type { ReactNode } from 'react';
import { SmartLink } from './SmartLink';
import styles from './Button.module.css';

type Variant = 'primary' | 'dark' | 'outline' | 'outlineOnDark' | 'light';
type Size = 'sm' | 'md';

interface ButtonProps {
  /** Internal route ("/windflower", "/#books") or external URL. */
  to: string;
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
  /** Download the file at `to` instead of navigating. A string suggests the saved file's name. */
  download?: boolean | string;
}

/** A link styled as a pill button. */
export function Button({ to, variant = 'primary', size = 'md', children, className, download }: ButtonProps) {
  const cls = [styles.button, styles[variant], styles[size], className].filter(Boolean).join(' ');
  return (
    <SmartLink to={to} className={cls} download={download}>
      {children}
    </SmartLink>
  );
}
