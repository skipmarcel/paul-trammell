import { useMemo, useState } from 'react';
import type { ShowConfig } from '@/data/shows/types';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/SectionHeader';
import { EpisodeCard } from './EpisodeCard';
import styles from './EpisodeList.module.css';

interface EpisodeListProps {
  show: ShowConfig;
}

/** Searchable, filterable list of episodes with expandable show notes. */
export function EpisodeList({ show }: EpisodeListProps) {
  const [topic, setTopic] = useState('all');
  const [query, setQuery] = useState('');

  const tagLabels = useMemo(() => Object.fromEntries(show.filters.map((f) => [f.id, f.label])), [show.filters]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return show.episodes.filter((ep) => {
      if (topic !== 'all' && !ep.tags.includes(topic)) return false;
      if (!q) return true;
      const haystack = [ep.title, ep.guest, ep.subtitle, ep.notes, ...ep.topics].join(' ').toLowerCase();
      return haystack.includes(q);
    });
  }, [show.episodes, topic, query]);

  return (
    <div className={styles.list}>
      <div className={styles.header}>
        <div className={styles.heading}>
          <Eyebrow>Episodes &amp; show notes</Eyebrow>
          <h2 className={styles.title}>Recent episodes</h2>
        </div>
        <div className={styles.search}>
          <label htmlFor={`${show.slug}-search`} className="visually-hidden">
            Search guests or topics
          </label>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" className={styles.searchIcon}>
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            id={`${show.slug}-search`}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search guests, boats, books, topics"
            className={styles.input}
          />
        </div>
      </div>

      <SegmentedControl
        label="Filter by topic"
        options={show.filters.map((f) => ({ value: f.id, label: f.label }))}
        value={topic}
        onChange={setTopic}
      />

      {visible.length === 0 ? (
        <p className={styles.empty}>
          No recent episodes match.{' '}
          <a href={show.archiveUrl} target="_blank" rel="noopener noreferrer">
            Search every episode on Libsyn →
          </a>
        </p>
      ) : (
        visible.map((ep, i) => (
          <EpisodeCard
            key={ep.number}
            episode={ep}
            tagLabels={tagLabels}
            defaultOpen={i === 0 && topic === 'all' && !query}
            fallbackUrl={show.archiveUrl}
          />
        ))
      )}

      <div className={styles.more}>
        <Button to={show.archiveUrl} variant="dark">
          {show.archiveLabel}
        </Button>
        {show.footerLinks.map((l) => (
          <Button key={l.url} to={l.url} variant="outline">
            {l.label}
          </Button>
        ))}
      </div>
    </div>
  );
}
