import { Link } from 'react-router-dom';
import { shows } from '@/data/podcasts';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { SectionHeader } from '@/components/ui/SectionHeader';
import styles from './Podcasts.module.css';

export function Podcasts() {
  return (
    <section id="podcasts" className={styles.section}>
      <Container className={styles.stack}>
        <SectionHeader
          eyebrow="01 — The podcasts"
          title={
            <>
              <span className={styles.titleMain}>Two shows</span>
              <span className={styles.titleSub}>New conversations every week</span>
            </>
          }
          intro="One for sailors heading offshore. One for anyone living life by their own design."
        />

        <div className={styles.shows}>
          {shows.map((show) => (
            <article key={show.id} className={styles.card}>
              <img src={show.artwork} alt={`${show.name} cover art`} className={styles.art} />
              <div className={styles.body}>
                <h3 className={styles.name}>
                  {/* Stretched over the whole card, so the tile opens the show page. */}
                  <Link to={show.page} className={styles.cardLink}>
                    {show.name}
                  </Link>
                </h3>
                <p className={styles.desc}>{show.description}</p>
                <div className={styles.links}>
                  <Button to={show.links.patreon} variant="outline" size="sm" className={styles.above}>
                    Support on Patreon
                  </Button>
                  <span className={styles.notesLink} aria-hidden="true">
                    Episodes &amp; show notes →
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
