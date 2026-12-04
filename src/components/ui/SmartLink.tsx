import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface SmartLinkProps {
  to: string;
  className?: string;
  children: ReactNode;
  /**
   * A file to download (e.g. a PDF from asset()): always a plain <a download>, never a router link.
   * Pass a string to suggest the saved file's name.
   */
  download?: boolean | string;
  'aria-label'?: string;
}

/** Router <Link> for internal paths ("/..."), a plain <a> for everything else. */
export function SmartLink({ to, className, children, download, ...rest }: SmartLinkProps) {
  if (download) {
    return (
      <a href={to} className={className} download={download === true ? '' : download} {...rest}>
        {children}
      </a>
    );
  }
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
