import { asset } from '@/lib/asset';
import type { ReefPhoto } from '@/data/fishCoral';

export const photoSrc = (p: ReefPhoto, size: 'sm' | 'lg' = 'lg') =>
  asset(`/images/fish-coral/${p.file}${size === 'sm' ? '-sm' : ''}.jpg`);

/** Alt text: the caption, plus where it was taken. */
export const photoAlt = (p: ReefPhoto) => [p.name, p.place && `at ${p.place}`].filter(Boolean).join(' ');
