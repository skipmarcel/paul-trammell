import type { ReactNode } from 'react';
import type { ShowConfig } from '@/data/shows/types';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { Container } from '@/components/ui/Container';
import { ShowHero } from '@/components/podcast/ShowHero';
import { EpisodeList } from '@/components/podcast/EpisodeList';
import styles from './ShowPage.module.css';

interface ShowPageProps {
  show: ShowConfig;
  /** Sidebar content — each show page composes its own. */
  sidebar: ReactNode;
}

/** Shared layout for a podcast's episodes page: hero, then episode list + sidebar. */
export function ShowPage({ show, sidebar }: ShowPageProps) {
  useDocumentTitle(`${show.name} — Episodes & Show Notes · Paul Trammell`);

  return (
    <>
      <ShowHero show={show} />
      <section className={styles.section}>
        <Container className={styles.layout}>
          <EpisodeList show={show} />
          <aside className={styles.sidebar}>{sidebar}</aside>
        </Container>
      </section>
    </>
  );
}
