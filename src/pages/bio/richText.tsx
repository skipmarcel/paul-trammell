import { Fragment, type ReactNode } from 'react';
import { SmartLink } from '@/components/ui/SmartLink';

/** Renders the small markup used in src/data/bio.ts: *italic* and [text](/path). */
export function richText(text: string): ReactNode {
  return text.split(/(\*[^*]+\*|\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      return (
        <SmartLink key={i} to={link[2]}>
          {link[1]}
        </SmartLink>
      );
    }
    if (/^\*[^*]+\*$/.test(part)) return <em key={i}>{part.slice(1, -1)}</em>;
    return <Fragment key={i}>{part}</Fragment>;
  });
}
