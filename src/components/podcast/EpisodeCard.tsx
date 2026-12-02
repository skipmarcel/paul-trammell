import { useId, useState } from 'react';
import type { ShowEpisode } from '@/data/shows/types';
import { LibsynPlayer } from './LibsynPlayer';
import styles from './EpisodeCard.module.css';

interface EpisodeCardProps {
  episode: ShowEpisode;
  /** Map of tag id → label, used for the tag line. */
  tagLabels: Record<string, string>;
  defaultOpen?: boolean;
  fallbackUrl: string;
}

/** One episode: header, player and teaser; show notes, links and photos expand below. */
export function EpisodeCard({ episode: ep, tagLabels, defaultOpen = false, fallbackUrl }: EpisodeCardProps) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();

  return (
    <article className={styles.card} aria-labelledby={`${panelId}-title`}>
      <div className={styles.body}>
        <div className={styles.meta}>
          <span className={styles.number}>Ep. {ep.number}</span>
          {ep.date && <span>{ep.date}</span>}
          <span className={styles.tags}>{ep.tags.map((t) => tagLabels[t] ?? t).join(' · ')}</span>
        </div>
        <div>
          <h3 id={`${panelId}-title`} className={styles.title}>
            {ep.title}
          </h3>
          <p className={styles.guest}>
            {ep.guest} · {ep.subtitle}
          </p>
        </div>
        <LibsynPlayer id={ep.libsynId} title={ep.title} fallbackUrl={ep.url ?? fallbackUrl} />
        <p className={styles.teaser}>{ep.teaser}</p>
      </div>

      <button
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
      >
        <span>{open ? 'Hide show notes' : 'Show notes, photos & links'}</span>
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={open ? styles.chevronOpen : styles.chevron}
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {open && (
        <div id={panelId} className={styles.panel}>
          <section>
            <h4 className={styles.label}>About the guest</h4>
            <p className={styles.notes}>{ep.notes}</p>
          </section>

          <div className={styles.columns}>
            <section className={styles.column}>
              <h4 className={styles.label}>We talk about</h4>
              <ul className={styles.topics}>
                {ep.topics.map((t) => (
                  <li key={t} className={styles.topic}>
                    {t}
                  </li>
                ))}
              </ul>
            </section>
            {ep.links.length > 0 && (
              <section className={styles.column}>
                <h4 className={styles.label}>Links</h4>
                <ul className={styles.links}>
                  {ep.links.map((l) => (
                    <li key={l.url + l.label}>
                      <a href={l.url} target="_blank" rel="noopener noreferrer" className={styles.link}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M7 17 17 7" />
                          <path d="M8 7h9v9" />
                        </svg>
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          {ep.photos.length > 0 && (
            <section>
              <h4 className={styles.label}>Photos</h4>
              <ul className={styles.gallery}>
                {ep.photos.map((p) => (
                  <li key={p.caption}>
                    <figure className={styles.figure}>
                      {p.src ? (
                        <img
                          src={p.src}
                          alt={p.caption}
                          loading="lazy"
                          className={p.kind === 'book' ? styles.book : styles.photo}
                        />
                      ) : (
                        <div className={`${styles.placeholder} ${p.kind === 'book' ? styles.book : styles.photo}`}>
                          [Photo from Paul]
                        </div>
                      )}
                      <figcaption className={styles.caption}>{p.caption}</figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      )}
    </article>
  );
}
