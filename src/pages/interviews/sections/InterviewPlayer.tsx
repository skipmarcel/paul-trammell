import type { InterviewEmbed } from '@/data/interviews';
import { YouTubePlayer } from '@/components/ui/YouTubePlayer';
import styles from './InterviewPlayer.module.css';

interface InterviewPlayerProps {
  embed: InterviewEmbed;
  title: string;
}

/** The player for a featured interview. Videos wait for a click before loading YouTube. */
export function InterviewPlayer({ embed, title }: InterviewPlayerProps) {
  if (embed.kind === 'youtube') return <YouTubePlayer id={embed.id} title={title} />;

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
