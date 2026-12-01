import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { Hero } from './sections/Hero';
import { Podcasts } from './sections/Podcasts';
import { Books } from './sections/Books';
import { ShortStories } from './sections/ShortStories';
import { LifeAboard } from './sections/LifeAboard';
import { GetInvolved } from './sections/GetInvolved';

export function HomePage() {
  useDocumentTitle('Paul Trammell — Author, Sailor, Podcaster');

  return (
    <>
      <Hero />
      <Podcasts />
      <Books />
      <ShortStories />
      <LifeAboard />
      <GetInvolved />
    </>
  );
}
