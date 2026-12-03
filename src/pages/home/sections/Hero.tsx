import { asset } from '@/lib/asset';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/SectionHeader';
import { HeadphonesIcon } from '@/components/ui/icons';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { roundedCount } from '@/data/shows/feed';
import counts from '@/data/shows/feed/counts.json';
import styles from './Hero.module.css';

const HERO_ALT = 'Photos of Paul Trammell and life aboard Windflower, fading one into the next';

const stats = [
  // Episode counts come from the Libsyn feeds (scripts/fetch-episodes.mjs).
  { value: roundedCount(counts.offshore), label: 'Offshore Sailing episodes' },
  { value: roundedCount(counts.dreamChasers), label: 'Dream Chasers episodes' },
  { value: '12+', label: 'Books published' },
];

export function Hero() {
  // Visitors who turn on Reduce Motion get the still poster instead of the slideshow.
  const reduceMotion = usePrefersReducedMotion();

  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <Container className={styles.inner}>
        <div className={styles.copy}>
          <Eyebrow tone="teal">Author · Sailor · Podcaster</Eyebrow>
          <h1 id="hero-title" className={styles.title}>
            Stories from the open water.
          </h1>
          <p className={styles.lead}>
            I write novels, host two interview podcasts, and live aboard Windflower, a 1972 Cartwright 40, sailing the
            Caribbean.
          </p>
          <div className={styles.actions}>
            <Button to="/#podcasts" variant="primary">
              <HeadphonesIcon />
              Listen to the shows
            </Button>
            <Button to="/#books" variant="outlineOnDark">
              Browse the books
            </Button>
          </div>
          <dl className={styles.stats}>
            {stats.map((s) => (
              <div key={s.label}>
                <dt className={styles.statLabel}>{s.label}</dt>
                <dd className={styles.statValue}>{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className={styles.photo}>
          {reduceMotion ? (
            <img src={asset('/images/photos/paul-hero-roll-poster.jpg')} alt={HERO_ALT} className={styles.media} />
          ) : (
            // Each browser downloads only the first source it can play: WebM (smaller) or MP4.
            <video
              className={styles.media}
              poster={asset('/images/photos/paul-hero-roll-poster.jpg')}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-label={HERO_ALT}
            >
              <source src={asset('/videos/paul-hero-roll.webm')} type="video/webm" />
              <source src={asset('/videos/paul-hero-roll.mp4')} type="video/mp4" />
            </video>
          )}
        </figure>
      </Container>
    </section>
  );
}
