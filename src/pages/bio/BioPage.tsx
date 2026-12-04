import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { BioHero } from './sections/BioHero';
import { BioText } from './sections/BioText';

/** /bio: replaces the old Wix page /paul-trammell. */
export function BioPage() {
  useDocumentTitle('Bio · Paul Trammell');

  return (
    <>
      <BioHero />
      <BioText />
    </>
  );
}
