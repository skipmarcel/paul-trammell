import { useState } from 'react';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { reefGroups } from '@/data/fishCoral';
import { FishCoralHero } from './sections/FishCoralHero';
import { PhotoGroup } from './sections/PhotoGroup';
import { PhotoViewer } from '@/components/ui/PhotoViewer';
import { toViewerPhoto } from './photo';

/** Every photo in page order, so the viewer's next/previous runs across both groups. */
const allPhotos = reefGroups.flatMap((g) => g.photos).map(toViewerPhoto);

export function FishCoralPage() {
  useDocumentTitle('Bahamas Fish & Coral · Paul Trammell');
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  let offset = 0;
  return (
    <>
      <FishCoralHero />
      {reefGroups.map((group, i) => {
        const start = offset;
        offset += group.photos.length;
        return (
          <PhotoGroup
            key={group.id}
            group={group}
            tone={i % 2 === 0 ? 'paper' : 'white'}
            onOpen={(n) => setOpenIndex(start + n)}
          />
        );
      })}
      <PhotoViewer photos={allPhotos} index={openIndex} onChange={setOpenIndex} />
    </>
  );
}
