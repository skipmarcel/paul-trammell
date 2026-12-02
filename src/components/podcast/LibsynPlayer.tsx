import styles from './LibsynPlayer.module.css';

interface LibsynPlayerProps {
  /** Libsyn episode id (from the episode's embed code). */
  id?: string;
  title: string;
  /** Fallback link when there is no embed id yet. */
  fallbackUrl?: string;
  /** Player color without '#'. */
  color?: string;
}

/**
 * Embeds Libsyn's HTML5 episode player. When an episode has no embed id yet,
 * shows a "Listen on Libsyn" link instead so the card still works.
 */
export function LibsynPlayer({ id, title, fallbackUrl, color = '0f2536' }: LibsynPlayerProps) {
  if (!id) {
    return (
      <a href={fallbackUrl ?? '#'} target="_blank" rel="noopener noreferrer" className={styles.fallback}>
        <span className={styles.playDot} aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M7 4.5v15l13-7.5z" />
          </svg>
        </span>
        Listen to this episode
      </a>
    );
  }

  const src =
    `https://html5-player.libsyn.com/embed/episode/id/${id}` +
    `/height/90/theme/custom/thumbnail/no/direction/forward/render-playlist/no/custom-color/${color}/`;

  return (
    <iframe
      className={styles.frame}
      title={`Play: ${title}`}
      src={src}
      height="90"
      loading="lazy"
      scrolling="no"
      allowFullScreen
    />
  );
}
