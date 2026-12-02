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
          title="Two shows. New conversations every week."
          intro="One for sailors heading offshore. One for anyone living life by their own design."
        />

        <div className={styles.shows}>
          {shows.map((show) => (
            <article key={show.id} className={styles.card}>
              <img src={show.artwork} alt={`${show.name} cover art`} className={styles.art} />
              <div className={styles.body}>
                <h3 className={styles.name}>{show.name}</h3>
                <p className={styles.desc}>{show.description}</p>
                <div className={styles.links}>
                  <Button to={show.links.apple} variant="dark" size="sm">
                    Apple Podcasts
                  </Button>
                  <Button to={show.links.spotify} variant="dark" size="sm">
                    Spotify
                  </Button>
                  <Button to={show.links.patreon} variant="outline" size="sm">
                    Support on Patreon
                  </Button>
                  <Link to={show.page} className={styles.notesLink}>
                    Episodes &amp; show notes →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
