import { useEffect, useState } from 'react';
import { bioIntro, bioSlides } from '@/data/bio';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/SectionHeader';
import { PauseIcon, PlayIcon } from '@/components/ui/icons';
import styles from './BioHero.module.css';

const SLIDE_MS = 6000;

/** Full-width photos that cross-fade, with the page title over them. */
export function BioHero() {
  const [index, setIndex] = useState(0);
  // Still by default for people who ask for reduced motion; the button starts it.
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % bioSlides.length), SLIDE_MS);
    return () => window.clearInterval(timer);
  }, [playing]);

  return (
    <section className={styles.hero} aria-labelledby="bio-title">
      <div className={styles.slides}>
        {bioSlides.map((slide, i) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={i === index ? slide.alt : ''}
            aria-hidden={i === index ? undefined : true}
            className={[styles.slide, i === index && styles.active, playing && styles.moving].filter(Boolean).join(' ')}
            style={{ objectPosition: slide.focus }}
          />
        ))}
      </div>
      <div className={styles.scrim} aria-hidden="true" />

      <Container className={styles.content}>
        <Eyebrow tone="white">{bioIntro.eyebrow}</Eyebrow>
        <h1 id="bio-title" className={styles.title}>
          {bioIntro.title}
        </h1>
        <p className={styles.tagline}>{bioIntro.tagline}</p>

        <div className={styles.controls}>
          <button
            type="button"
            className={styles.play}
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Pause the slideshow' : 'Play the slideshow'}
          >
            {playing ? <PauseIcon size={18} /> : <PlayIcon size={18} />}
          </button>
          {bioSlides.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              className={styles.dot}
              onClick={() => setIndex(i)}
              aria-label={`Show photo ${i + 1} of ${bioSlides.length}`}
              aria-current={i === index ? 'true' : undefined}
            >
              <span />
            </button>
          ))}
        </div>
      </Container>
    </section>
  );
}
