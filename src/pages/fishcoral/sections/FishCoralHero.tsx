import { Link } from 'react-router-dom';
import { fishCoralIntro, reefGroups } from '@/data/fishCoral';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/SectionHeader';
import { ArrowLeftIcon } from '@/components/ui/icons';
import styles from './FishCoralHero.module.css';

export function FishCoralHero() {
  return (
    <section className={styles.hero} aria-labelledby="fish-coral-title">
      <img
        src={fishCoralIntro.heroSrc}
        alt={fishCoralIntro.heroAlt}
        className={styles.image}
      />
      <div className={styles.scrim} aria-hidden="true" />
      <Container className={styles.content}>
        <Link to="/" className={styles.back}>
          <ArrowLeftIcon size={16} />
          Back home
        </Link>
        <Eyebrow tone="white">{fishCoralIntro.eyebrow}</Eyebrow>
        <h1 id="fish-coral-title" className={styles.title}>
          {fishCoralIntro.title}
        </h1>
        <p className={styles.lead}>{fishCoralIntro.lead}</p>
        <nav aria-label="On this page" className={styles.jump}>
          {reefGroups.map((g) => (
            <a key={g.id} href={`#${g.id}`} className={styles.jumpLink}>
              {g.title} <span className={styles.count}>{g.photos.length}</span>
            </a>
          ))}
        </nav>
      </Container>
    </section>
  );
}
