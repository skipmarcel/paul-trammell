import { useMemo, useState } from 'react';
import { legs } from '@/data/windflower';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SegmentedControl, type SegmentOption } from '@/components/ui/SegmentedControl';
import { PhotoViewer, type ViewerPhoto } from '@/components/ui/PhotoViewer';
import styles from './Logbook.module.css';

const filters: SegmentOption<string>[] = [
  { value: 'all', label: 'All' },
  ...legs.map((l) => ({ value: l.id, label: l.tab })),
];

export function Logbook() {
  const [selected, setSelected] = useState('all');
  const visible = useMemo(() => legs.filter((l) => selected === 'all' || l.id === selected), [selected]);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // The shown photos in page order, so next/previous in the viewer runs across the legs.
  const viewerPhotos = useMemo<ViewerPhoto[]>(
    () =>
      visible.flatMap((leg) =>
        leg.photos.map((p) => ({ src: p.src, alt: p.caption, title: p.caption, place: p.place, note: leg.title })),
      ),
    [visible],
  );
  let offset = 0;

  return (
    <section id="log" className={styles.section}>
      <Container className={styles.stack}>
        <div className={styles.header}>
          <SectionHeader eyebrow="The log" title="From the cockpit." />
          <SegmentedControl label="Filter by leg" options={filters} value={selected} onChange={setSelected} />
        </div>

        {visible.map((leg) => {
          const start = offset;
          offset += leg.photos.length;
          return (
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
                {leg.photos.map((photo, i) => (
                  <figure key={photo.src} className={styles.figure}>
                    <button
                      type="button"
                      className={styles.thumb}
                      onClick={() => setOpenIndex(start + i)}
                      aria-label={`View larger: ${photo.caption}`}
                    >
                      <img src={photo.src} alt={photo.caption} loading="lazy" className={styles.photo} />
                    </button>
                    <figcaption className={styles.caption}>
                      <span className={styles.place}>{photo.place}</span>
                      <span>{photo.caption}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </article>
          );
        })}
      </Container>
      <PhotoViewer photos={viewerPhotos} index={openIndex} onChange={setOpenIndex} />
    </section>
  );
}
