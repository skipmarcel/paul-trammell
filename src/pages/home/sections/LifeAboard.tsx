import { asset } from '@/lib/asset';
import { lifeTimeline } from '@/data/stories';
import { boatLinks } from '@/data/windflower';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/SectionHeader';
import styles from './LifeAboard.module.css';

export function LifeAboard() {
  return (
    <section id="windflower" className={styles.section}>
      <Container className={styles.inner}>
        <figure className={styles.photo}>
          <img src={asset('/images/windflower/fowl-cay.jpg')} alt="Windflower at anchor at Fowl Cay, the Abacos" />
          <figcaption className={styles.overlay}>
            <span className={styles.overlayLabel}>S/V Windflower · 1972 Cartwright 40</span>
            <span className={styles.overlayTitle}>Fowl Cay, the Abacos</span>
          </figcaption>
        </figure>

        <div className={styles.copy}>
          <Eyebrow tone="teal">04 — Life aboard</Eyebrow>
          <h2 className={styles.title}>Home is a 40-foot sailboat named Windflower.</h2>
          <p className={styles.text}>
            I grew up in Charleston, West Virginia, studied biology, taught school, played in bands, and spent 23 years
            in St. Augustine. Then I quit drinking, bought a boat, and kept going.
          </p>
          <p className={styles.text}>
            Windflower is a{' '}
            <a href={boatLinks.sailboatData} target="_blank" rel="noopener noreferrer" className={styles.inlineLink}>
              1972 Cartwright 40
            </a>
            , a 40-foot bluewater monohull designed by{' '}
            <a href={boatLinks.designer} target="_blank" rel="noopener noreferrer" className={styles.inlineLink}>
              Jerry Cartwright
            </a>
            .
          </p>

          <ol className={styles.timeline}>
            {lifeTimeline.map((entry) => (
              <li key={entry.year} className={styles.entry}>
                <span className={`${styles.dot} ${entry.highlight ? styles.dotRed : ''}`} aria-hidden="true" />
                <span className={styles.year}>{entry.year}</span>
                <span>{entry.text}</span>
              </li>
            ))}
          </ol>

          <div>
            <Button to="/windflower" variant="outlineOnDark">
              See the Windflower logbook
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
