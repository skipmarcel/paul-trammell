import { asset } from '@/lib/asset';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/SectionHeader';
import { HeadphonesIcon } from '@/components/ui/icons';
import styles from './Hero.module.css';

const stats = [
  { value: '330+', label: 'Offshore Sailing episodes' },
  { value: '160+', label: 'Dream Chasers episodes' },
  { value: '12+', label: 'Books published' },
];

export function Hero() {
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
          <img src={asset('/images/photos/paul-hero.jpg')} alt="Paul Trammell at the bow of Windflower over turquoise water" />
          <figcaption className={styles.caption}>S/V Windflower · The Bahamas</figcaption>
        </figure>
      </Container>
    </section>
  );
}
