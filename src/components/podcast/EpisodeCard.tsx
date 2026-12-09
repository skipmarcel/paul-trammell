import { useId, useMemo, useState } from 'react';
import type { EpisodePhoto, ShowEpisode } from '@/data/shows/types';
import { Button } from '@/components/ui/Button';
import { DownloadIcon } from '@/components/ui/icons';
import { PhotoViewer, type ViewerPhoto } from '@/components/ui/PhotoViewer';
import { LibsynPlayer } from './LibsynPlayer';
import { TranscriptBox } from './TranscriptBox';
import styles from './EpisodeCard.module.css';

interface EpisodeCardProps {
  episode: ShowEpisode;
  /** Map of tag id → label, used for the tag line. */
  tagLabels: Record<string, string>;
  defaultOpen?: boolean;
  fallbackUrl: string;
  /** The show's cover, beside the player when an episode has no artwork of its own. */
  showArtwork?: string;
}

/** One episode: header, player and teaser; show notes, links and photos expand below. */
export function EpisodeCard({
  episode: ep,
  tagLabels,
  defaultOpen = false,
  fallbackUrl,
  showArtwork,
}: EpisodeCardProps) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();
  const guestLine = [ep.guest, ep.subtitle].filter(Boolean).join(' · ');
  // Photos open full size in the viewer (placeholders without a file don't).
  const [viewing, setViewing] = useState<number | null>(null);
  // Libsyn photos may have no caption: describe them by episode instead.
  const photoAlt = (p: EpisodePhoto, i: number) => p.caption ?? `Photo ${i + 1} from “${ep.title}”`;
  const viewerPhotos = useMemo<ViewerPhoto[]>(
    () =>
      ep.photos
        .filter((p) => p.src)
        .map((p, i) => ({
          src: p.src!,
          alt: p.caption ?? `Photo ${i + 1} from “${ep.title}”`,
          // Without a caption, the episode title is the heading (and isn't repeated below it).
          title: p.caption ?? ep.title,
          place: guestLine || undefined,
          note: p.caption ? ep.title : undefined,
        })),
    [ep.photos, ep.title, guestLine],
  );
  // The episode's artwork (or the show cover): beside the player on wider screens, beside the title on phones,
  // so the player keeps its full width there. Lazy images that are display:none aren't downloaded.
  const artSrc = ep.artwork ?? showArtwork;
  const artwork = (className: string) =>
    artSrc ? (
      <img src={artSrc} alt="" aria-hidden="true" className={className} loading="lazy" decoding="async" />
    ) : null;
  const hasDetails =
    Boolean(ep.notes || ep.transcript || ep.hasTranscript) ||
    ep.topics.length > 0 ||
    ep.links.length > 0 ||
    ep.photos.length > 0;

  return (
    <article className={styles.card} aria-labelledby={`${panelId}-title`}>
      <div className={styles.body}>
        <div className={styles.meta}>
          {ep.number > 0 && <span className={styles.number}>Ep. {ep.number}</span>}
          {ep.date && <span>{ep.date}</span>}
          <span className={styles.tags}>{ep.tags.map((t) => tagLabels[t] ?? t).join(' · ')}</span>
        </div>
        <div className={styles.heading}>
          {artwork(styles.artworkSmall)}
          <div>
            <h3 id={`${panelId}-title`} className={styles.title}>
              {ep.title}
            </h3>
            {guestLine && <p className={styles.guest}>{guestLine}</p>}
          </div>
        </div>
        <div className={styles.player}>
          {artwork(styles.artwork)}
          <div className={styles.playerFrame}>
            <LibsynPlayer id={ep.libsynId} title={ep.title} fallbackUrl={ep.url ?? fallbackUrl} />
          </div>
        </div>
        <p className={styles.teaser}>{ep.teaser}</p>
      </div>

      {hasDetails && (
        <button
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((o) => !o)}
        >
          <span>
            {open
              ? 'Hide show notes'
              : ep.transcript || ep.hasTranscript
                ? 'Show notes, transcript & links'
                : 'Show notes, photos & links'}
          </span>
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
      )}

      {open && hasDetails && (
        <div id={panelId} className={styles.panel}>
          {ep.notes && (
            <section>
              <h4 className={styles.label}>About the guest</h4>
              {ep.notes.split('\n\n').map((para) => (
                <p key={para} className={styles.notes}>
                  {para}
                </p>
              ))}
            </section>
          )}

          {(ep.topics.length > 0 || ep.links.length > 0) && (
            <div className={styles.columns}>
              {ep.topics.length > 0 && (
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
              )}
              {ep.links.length > 0 && (
                <section className={styles.column}>
                  <h4 className={styles.label}>Links</h4>
                  <ul className={styles.links}>
                    {ep.links.map((l) => (
                      <li key={l.url + l.label}>
                        <a href={l.url} target="_blank" rel="noopener noreferrer" className={styles.link}>
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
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
          )}

          {ep.photos.length > 0 && (
            <section>
              <h4 className={styles.label}>Photos</h4>
              <ul className={styles.gallery}>
                {ep.photos.map((p, i) => (
                  <li key={p.src ?? `${i}-${p.caption}`}>
                    <figure className={styles.figure}>
                      {p.src ? (
                        <button
                          type="button"
                          className={`${styles.thumb} ${p.kind === 'book' ? styles.thumbBook : ''}`}
                          onClick={() => setViewing(viewerPhotos.findIndex((v) => v.src === p.src))}
                          aria-label={`View larger: ${photoAlt(p, i)}`}
                        >
                          <img
                            src={p.src}
                            alt={photoAlt(p, i)}
                            loading="lazy"
                            className={p.kind === 'book' ? styles.book : styles.photo}
                          />
                        </button>
                      ) : (
                        <div className={`${styles.placeholder} ${p.kind === 'book' ? styles.book : styles.photo}`}>
                          [Photo from Paul]
                        </div>
                      )}
                      {p.caption && <figcaption className={styles.caption}>{p.caption}</figcaption>}
                    </figure>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Last, so the notes, links and photos come first; the box scrolls on its own. */}
          {(ep.hasTranscript || ep.transcript) && (
            <section className={styles.transcript}>
              <h4 className={styles.label}>Transcript</h4>
              {ep.hasTranscript && ep.libsynId && (
                <TranscriptBox libsynId={ep.libsynId} title={ep.title} fileName={transcriptFileName(ep, 'txt')} />
              )}
              {ep.transcript && (
                <Button to={ep.transcript} variant="outline" size="sm" download={transcriptFileName(ep, 'pdf')}>
                  <DownloadIcon size={16} aria-hidden="true" />
                  Download transcript (PDF)
                </Button>
              )}
            </section>
          )}
        </div>
      )}

      {viewerPhotos.length > 0 && <PhotoViewer photos={viewerPhotos} index={viewing} onChange={setViewing} />}
    </article>
  );
}

/** "Ep 332 - Marcello Quierolo, Global Solo Challenge Entrant - transcript.pdf" */
function transcriptFileName(ep: ShowEpisode, ext: 'pdf' | 'txt') {
  const title = ep.title.replace(/[\\/:*?"<>|]+/g, '').trim();
  return `${ep.number > 0 ? `Ep ${ep.number} - ` : ''}${title} - transcript.${ext}`;
}
