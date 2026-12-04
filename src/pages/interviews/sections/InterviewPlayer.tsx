import { useState } from 'react';
import type { InterviewEmbed } from '@/data/interviews';
import styles from './InterviewPlayer.module.css';

interface InterviewPlayerProps {
  embed: InterviewEmbed;
  title: string;
}

/**
 * The player for a featured interview. YouTube shows its thumbnail until it's clicked, so the page
 * doesn't load three video players up front.
 */
export function InterviewPlayer({ embed, title }: InterviewPlayerProps) {
  const [playing, setPlaying] = useState(false);

  if (embed.kind === 'youtube') {
    return playing ? (
      <iframe
        className={styles.video}
        src={`https://www.youtube-nocookie.com/embed/${embed.id}?autoplay=1`}
        title={title}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
      />
    ) : (
      <button type="button" className={styles.poster} onClick={() => setPlaying(true)} aria-label={`Play video: ${title}`}>
        <img src={`https://i.ytimg.com/vi/${embed.id}/hqdefault.jpg`} alt="" loading="lazy" />
        <span className={styles.playBadge} aria-hidden="true">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
            <path d="M8 5.5v13l11-6.5z" />
          </svg>
        </span>
      </button>
    );
  }

  if (embed.kind === 'spotify') {
    return (
      <iframe
        className={styles.audio}
        style={{ height: 152 }}
        src={`https://open.spotify.com/embed/episode/${embed.id}`}
        title={title}
        loading="lazy"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      />
    );
  }

  return (
    <iframe
      className={styles.audio}
      style={{ height: 175 }}
      src={embed.src}
      title={title}
      loading="lazy"
      allow="autoplay *; encrypted-media *; fullscreen *; clipboard-write"
      sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation"
    />
  );
}
