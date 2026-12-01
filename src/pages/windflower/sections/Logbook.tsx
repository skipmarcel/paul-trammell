import { useMemo, useState } from 'react';
import { legs } from '@/data/windflower';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SegmentedControl, type SegmentOption } from '@/components/ui/SegmentedControl';
import styles from './Logbook.module.css';

const filters: SegmentOption<string>[] = [{ value: 'all', label: 'All' }, ...legs.map((l) => ({ value: l.id, label: l.tab }))];

export function Logbook() {
  const [selected, setSelected] = useState('all');
  const visible = useMemo(() => legs.filter((l) => selected === 'all' || l.id === selected), [selected]);

  return (
    <section id="log" className={styles.section}>
      <Container className={styles.stack}>
        <div className={styles.header}>
          <SectionHeader eyebrow="The log" title="From the cockpit." />
          <SegmentedControl label="Filter by leg" options={filters} value={selected} onChange={setSelected} />
        </div>

        {visible.map((leg) => (
          <article key={leg.id} className={styles.leg} aria-labelledby={`${leg.id}-title`}>
            <header className={styles.legHeader}>
              <span className={styles.legNumber}>{leg.number}</span>
              <h3 id={`${leg.id}-title`} className={styles.legTitle}>
                {leg.title}
              </h3>
              <span className={styles.legWhen}>{leg.when}</span>
              <p className={styles.legNote}>{leg.note}</p>
            </header>

            <div className={styles.photos}>
              {leg.photos.map((photo) => (
                <figure key={photo.src} className={styles.figure}>
                  <img src={photo.src} alt={photo.caption} loading="lazy" className={styles.photo} />
                  <figcaption className={styles.caption}>
                    <span className={styles.place}>{photo.place}</span>
                    <span>{photo.caption}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </article>
        ))}
      </Container>
    </section>
  );
}
