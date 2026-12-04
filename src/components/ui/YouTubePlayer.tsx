import { useState } from 'react';
import styles from './YouTubePlayer.module.css';

interface YouTubePlayerProps {
  id: string;
  /** Used for the iframe title and the play button's label. */
  title: string;
  className?: string;
}

/**
 * A YouTube video that shows its thumbnail until it's clicked, so pages don't load YouTube's player
 * (and its tracking) up front. Uses youtube-nocookie.com once it plays.
 */
export function YouTubePlayer({ id, title, className }: YouTubePlayerProps) {
  const [playing, setPlaying] = useState(false);
  const cls = [styles.frame, className].filter(Boolean).join(' ');

  return playing ? (
    <iframe
      className={cls}
      src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
      title={title}
      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
      allowFullScreen
    />
  ) : (
    <button type="button" className={`${cls} ${styles.poster}`} onClick={() => setPlaying(true)} aria-label={`Play video: ${title}`}>
      <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" />
      <span className={styles.playBadge} aria-hidden="true">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
          <path d="M8 5.5v13l11-6.5z" />
        </svg>
      </span>
    </button>
  );
}
