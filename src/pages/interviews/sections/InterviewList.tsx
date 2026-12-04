import { useMemo, useState } from 'react';
import { interviews, interviewTopics, type InterviewTopic } from '@/data/interviews';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SegmentedControl, type SegmentOption } from '@/components/ui/SegmentedControl';
import { formatOf, linkLabel, monthYear } from '../format';
import styles from './InterviewList.module.css';

type Filter = 'all' | InterviewTopic;

const topicLabel = Object.fromEntries(interviewTopics.map((t) => [t.value, t.label])) as Record<InterviewTopic, string>;

const filters: SegmentOption<Filter>[] = [
  { value: 'all', label: `All ${interviews.length}` },
  ...interviewTopics.map((t) => ({
    value: t.value,
    label: `${t.label} ${interviews.filter((i) => i.topics.includes(t.value)).length}`,
  })),
];

/** Every interview, newest first, filtered by what the conversation is about. */
export function InterviewList() {
  const [filter, setFilter] = useState<Filter>('all');
  const shown = useMemo(() => interviews.filter((i) => filter === 'all' || i.topics.includes(filter)), [filter]);

  return (
    <section id="all" className={styles.section}>
      <Container className={styles.stack}>
        <div className={styles.header}>
          <SectionHeader eyebrow="Every interview" title="By what we talked about" />
          <SegmentedControl label="Filter by topic" options={filters} value={filter} onChange={setFilter} />
        </div>

        <ul className={styles.grid} aria-live="polite">
          {shown.map((iv) => (
            <li key={iv.id} className={styles.card}>
              <div className={styles.top}>
                <span className={styles.format}>{formatOf(iv)}</span>
                <span className={styles.date}>{monthYear(iv.episodes[0].date)}</span>
              </div>
              <h3 className={styles.show}>{iv.show}</h3>
              {iv.host && <p className={styles.host}>with {iv.host}</p>}
              <p className={styles.summary}>{iv.summary}</p>

              <ul className={styles.episodes}>
                {iv.episodes.map((ep) => (
                  <li key={ep.title} className={styles.episode}>
                    <p className={styles.epTitle}>
                      “{ep.title}”
                      {iv.episodes.length > 1 && <span className={styles.epDate}> · {monthYear(ep.date)}</span>}
                    </p>
                    <div className={styles.links}>
                      {ep.links.map((link, n) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={n === 0 ? styles.primary : styles.secondary}
                        >
                          {n === 0 ? linkLabel(link) : link.label}
                        </a>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>

              <ul className={styles.tags} aria-label="Topics">
                {iv.topics.map((t) => (
                  <li key={t}>{topicLabel[t]}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
