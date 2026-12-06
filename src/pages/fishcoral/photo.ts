import type { ReefPhoto } from '@/data/fishCoral';
import type { ViewerPhoto } from '@/components/ui/PhotoViewer';

export const photoSrc = (p: ReefPhoto, size: 'sm' | 'lg' = 'lg') => (size === 'sm' ? p.srcSm : p.src);

/** Alt text: the caption, plus where it was taken. */
export const photoAlt = (p: ReefPhoto) => [p.name, p.place && `at ${p.place}`].filter(Boolean).join(' ');

export const toViewerPhoto = (p: ReefPhoto): ViewerPhoto => ({
  src: photoSrc(p),
  alt: photoAlt(p),
  title: p.name,
  subtitle: p.scientific,
  place: p.place,
  note: p.note,
});
