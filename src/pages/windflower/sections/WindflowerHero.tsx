import { asset } from '@/lib/asset';
import { Link } from 'react-router-dom';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/SectionHeader';
import { ArrowLeftIcon } from '@/components/ui/icons';
import styles from './WindflowerHero.module.css';

export function WindflowerHero() {
  return (
    <section className={styles.hero} aria-labelledby="windflower-title">
      <img
        src={asset('/images/windflower/fowl-cay.jpg')}
        alt="Windflower at anchor in turquoise water at Fowl Cay, the Abacos"
        className={styles.image}
      />
      <div className={styles.scrim} aria-hidden="true" />
      <div className={styles.content}>
        <Container className={styles.top}>
          <Link to="/" className={styles.back}>
            <ArrowLeftIcon size={16} />
            Back home
          </Link>
          <Eyebrow tone="white">The logbook · S/V Windflower</Eyebrow>
          <h1 id="windflower-title" className={styles.title}>
            Windflower
          </h1>
          <p className={styles.lead}>
            Home, writing desk and podcast studio. A 1972 Cartwright 40 that has carried me from Massachusetts to
            Newfoundland, the Bahamas and on to Panama.
          </p>
        </Container>
        <Container className={styles.bottom}>
          <span>Fowl Cay, the Abacos</span>
          <span>Now: Panama</span>
        </Container>
      </div>
    </section>
  );
}
