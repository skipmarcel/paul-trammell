import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import type { ShowConfig, ShowEpisode } from '@/data/shows/types';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/SectionHeader';
import { EpisodeCard } from './EpisodeCard';
import styles from './EpisodeList.module.css';

interface EpisodeListProps {
  show: ShowConfig;
}

/**
 * Searchable, filterable list of episodes with expandable show notes.
 * Shows the latest episodes from the feed; a topic with a collection (Offshore's GGR Interviews)
 * also loads that collection the first time it's selected.
 * The topic is kept in the URL (?topic=ggr) so a filtered list can be linked to directly.
 */
export function EpisodeList({ show }: EpisodeListProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const requested = new URLSearchParams(location.search).get('topic');
  const topic = show.filters.some((f) => f.id === requested) ? requested! : 'all';

  const setTopic = (next: string) => {
    const params = new URLSearchParams(location.search);
    if (next === 'all') params.delete('topic');
    else params.set('topic', next);
    const search = params.toString();
    // Keep the hash so ScrollManager doesn't treat this as a new page and jump to the top.
    navigate({ search: search ? `?${search}` : '', hash: location.hash }, { replace: true, preventScrollReset: true });
  };

  // Load a topic's extra collection the first time that topic is shown.
  const [collections, setCollections] = useState<Record<string, ShowEpisode[]>>({});
  const [failed, setFailed] = useState<string | null>(null);
  const loadCollection = show.collections?.[topic];
  useEffect(() => {
    if (!loadCollection || collections[topic]) return;
    let cancelled = false;
    setFailed(null);
    loadCollection()
      .then((eps) => !cancelled && setCollections((c) => ({ ...c, [topic]: eps })))
      .catch(() => !cancelled && setFailed(topic));
    return () => {
      cancelled = true;
    };
  }, [topic, loadCollection, collections]);
  const collection = collections[topic];
  const loading = Boolean(loadCollection) && !collection && failed !== topic;

  const tagLabels = useMemo(() => Object.fromEntries(show.filters.map((f) => [f.id, f.label])), [show.filters]);

  const q = query.trim().toLowerCase();
  const visible = useMemo(() => {
    const recentIds = new Set(show.episodes.map((ep) => ep.libsynId));
    const extra = (collection ?? []).filter((ep) => !recentIds.has(ep.libsynId));
    return [...show.episodes, ...extra].filter((ep) => {
      if (topic !== 'all' && !ep.tags.includes(topic)) return false;
      if (!q) return true;
      const haystack = [ep.title, ep.guest, ep.subtitle, ep.notes, ...ep.topics].join(' ').toLowerCase();
      return haystack.includes(q);
    });
  }, [show.episodes, collection, topic, q]);

  const filter = show.filters.find((f) => f.id === topic);
  const heading = q
    ? 'Search results'
    : topic === 'all'
      ? 'Recent episodes'
      : (filter?.heading ?? `${filter?.label} episodes`);

  return (
    <div className={styles.list} id="episodes">
      <div className={styles.header}>
        <div className={styles.heading}>
          <Eyebrow>Episodes &amp; show notes</Eyebrow>
          <h2 className={styles.title}>{heading}</h2>
          {(q || topic !== 'all') && (
            <p className={styles.count} aria-live="polite">
              {visible.length} {visible.length === 1 ? 'episode' : 'episodes'}
            </p>
          )}
        </div>
        <div className={styles.search}>
          <label htmlFor={`${show.slug}-search`} className="visually-hidden">
            Search guests or topics
          </label>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
            className={styles.searchIcon}
          >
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
          No episodes match.{' '}
          <a href={show.archiveUrl} target="_blank" rel="noopener noreferrer">
            Search every episode on Libsyn →
          </a>
        </p>
      ) : (
        visible.map((ep, i) => (
          <EpisodeCard
            key={ep.libsynId ?? `${ep.season ?? ''}-${ep.number}`}
            episode={ep}
            tagLabels={tagLabels}
            defaultOpen={i === 0 && topic === 'all' && !q}
            fallbackUrl={show.archiveUrl}
          />
        ))
      )}

      {loading && (
        <p className={styles.empty} role="status">
          Loading more {filter?.label ?? ''} episodes…
        </p>
      )}
      {failed === topic && (
        <p className={styles.empty} role="status">
          Couldn’t load the rest of these episodes. Check your connection and try again.
        </p>
      )}

      <div className={styles.more}>
        <p className={styles.moreLabel}>Listen to every episode on</p>
        <div className={styles.moreLinks}>
          {show.listen.map((l) => (
            <Button key={l.url} to={l.url} variant="dark">
              {l.label}
            </Button>
          ))}
          <Button to={show.archiveUrl} variant="outline">
            {show.archiveLabel}
          </Button>
        </div>
        {show.footerLinks.map((l) => (
          <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className={styles.footerLink}>
            {l.label} →
          </a>
        ))}
      </div>
    </div>
  );
}
