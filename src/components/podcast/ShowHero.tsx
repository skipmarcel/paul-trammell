import { Link } from 'react-router-dom';
import type { ShowConfig } from '@/data/shows/types';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/SectionHeader';
import { ArrowLeftIcon, HeartIcon } from '@/components/ui/icons';
import { LibsynPlayer } from './LibsynPlayer';
import styles from './ShowHero.module.css';

interface ShowHeroProps {
  show: ShowConfig;
}

/** Show artwork, title and description, a player for the latest episode, and every listen/support link. */
export function ShowHero({ show }: ShowHeroProps) {
  const latest = show.episodes[0];
  const primarySupport = show.support[show.support.length - 1];
  const otherSupport = show.support.slice(0, -1);

  return (
    <section className={styles.hero} aria-labelledby="show-title">
      <Container className={styles.inner}>
        <Link to="/#podcasts" className={styles.back}>
          <ArrowLeftIcon size={16} />
          All podcasts
        </Link>

        <div className={styles.top}>
          <div className={styles.intro}>
            <img src={show.artwork} alt={`${show.name} cover art`} className={styles.artwork} />
            <div className={styles.copy}>
              <Eyebrow tone="teal">{show.eyebrow}</Eyebrow>
              <h1 id="show-title" className={styles.title}>
                {show.name}
              </h1>
              <p className={styles.description}>{show.description}</p>
            </div>
          </div>

          {latest && (
            <div className={styles.latest}>
              <div className={styles.latestMeta}>
                <span className={styles.latestLabel}>Latest{latest.number > 0 && ` · Ep. ${latest.number}`}</span>
                {latest.date && <span>{latest.date}</span>}
              </div>
              <p className={styles.latestTitle}>
                {latest.title}
                {latest.guest && !latest.title.includes(latest.guest) ? `: ${latest.guest}` : ''}
              </p>
              <LibsynPlayer id={latest.libsynId} title={latest.title} fallbackUrl={latest.url ?? show.listen[0]?.url} />
            </div>
          )}
        </div>

        <div className={styles.links}>
          <span className={styles.linksLabel}>Listen on</span>
          {show.listen.map((l, i) => (
            <a
              key={l.url}
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              className={i < 3 ? styles.pillSolid : styles.pillOutline}
            >
              {l.label}
            </a>
          ))}
          <span className={styles.support}>
            {otherSupport.map((l) => (
              <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className={styles.pillOutline}>
                {l.label}
              </a>
            ))}
            {primarySupport && (
              <a href={primarySupport.url} target="_blank" rel="noopener noreferrer" className={styles.pillPrimary}>
                <HeartIcon size={16} />
                {primarySupport.label}
              </a>
            )}
          </span>
        </div>
      </Container>
    </section>
  );
}
