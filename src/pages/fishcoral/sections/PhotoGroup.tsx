import type { ReefGroup } from '@/data/fishCoral';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { photoAlt, photoSrc } from '../photo';
import styles from './PhotoGroup.module.css';

interface PhotoGroupProps {
  group: ReefGroup;
  tone: 'paper' | 'white';
  /** Opens the viewer at this photo's index within the group. */
  onOpen: (index: number) => void;
}

export function PhotoGroup({ group, tone, onOpen }: PhotoGroupProps) {
  return (
    <section id={group.id} className={[styles.section, styles[tone]].join(' ')}>
      <Container className={styles.stack}>
        <SectionHeader eyebrow={group.eyebrow} title={group.title} intro={`${group.photos.length} photos. Tap one to see it larger.`} />
        <ul className={styles.grid}>
          {group.photos.map((p, i) => (
            <li key={p.file}>
              <figure className={styles.figure}>
                <button type="button" className={styles.thumb} onClick={() => onOpen(i)} aria-label={`View larger: ${p.name}`}>
                  <img src={photoSrc(p, 'sm')} alt={photoAlt(p)} loading="lazy" decoding="async" width={720} height={540} />
                </button>
                <figcaption className={styles.caption}>
                  <span className={styles.name}>{p.name}</span>
                  {p.scientific && <em className={styles.scientific}>{p.scientific}</em>}
                  {p.place && <span className={styles.place}>{p.place}</span>}
                  {p.note && <span className={styles.note}>{p.note}</span>}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
