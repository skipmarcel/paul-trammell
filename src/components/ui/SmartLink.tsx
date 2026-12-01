import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface SmartLinkProps {
  to: string;
  className?: string;
  children: ReactNode;
  'aria-label'?: string;
}

/** Router <Link> for internal paths ("/..."), a plain <a> for everything else. */
export function SmartLink({ to, className, children, ...rest }: SmartLinkProps) {
  if (to.startsWith('/')) {
    return (
      <Link to={to} className={className} {...rest}>
        {children}
      </Link>
    );
  }
  const external = /^https?:\/\//.test(to);
  return (
    <a
      href={to}
      className={className}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {children}
    </a>
  );
}
