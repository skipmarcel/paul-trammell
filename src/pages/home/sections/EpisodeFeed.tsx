import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { episodes, showById, type ShowId } from '@/data/podcasts';
import { SegmentedControl, type SegmentOption } from '@/components/ui/SegmentedControl';
import { PlayIcon } from '@/components/ui/icons';
import styles from './EpisodeFeed.module.css';

type Filter = 'all' | ShowId;

const filters: SegmentOption<Filter>[] = [
  { value: 'all', label: 'All shows' },
  { value: 'osc', label: 'Offshore Sailing' },
  { value: 'dce', label: 'Dream Chasers' },
];

export function EpisodeFeed() {
  const [filter, setFilter] = useState<Filter>('all');
  const visible = useMemo(
    () => episodes.filter((ep) => filter === 'all' || ep.show === filter),
    [filter],
  );

  return (
    <div className={styles.feed}>
      <div className={styles.toolbar}>
        <h3 className={styles.heading}>Latest episodes</h3>
        <SegmentedControl label="Filter by show" options={filters} value={filter} onChange={setFilter} />
      </div>

      <ul>
        {visible.map((ep) => {
          const show = showById(ep.show);
          return (
            <li key={`${ep.show}-${ep.number}`} className={styles.row}>
              {/* TODO: wire to an audio player (Libsyn embed or <audio> with the RSS enclosure URL). */}
              <button type="button" className={styles.play} aria-label={`Play episode ${ep.number}: ${ep.title}`}>
                <PlayIcon />
              </button>
              <div className={styles.info}>
                <div className={styles.meta}>
                  <span className={`${styles.tag} ${styles[ep.show]}`}>{show.shortName}</span>
                  <span>
                    Ep. {ep.number}
                    {ep.date ? ` · ${ep.date}` : ''}
                  </span>
                </div>
                <p className={styles.title}>{ep.title}</p>
                <p className={styles.summary}>{ep.summary}</p>
              </div>
              <a href={ep.url} target="_blank" rel="noopener noreferrer" className={styles.notes}>
                Show notes →
              </a>
            </li>
          );
        })}
      </ul>

      <div className={styles.footer}>
        <span>Want to be a guest, or suggest one?</span>
        <Link to="/#contact" className={styles.footerLink}>
          Pitch a guest →
        </Link>
      </div>
    </div>
  );
}
