import { useEffect, useRef } from 'react';
import { ArrowLeftIcon, CloseIcon } from './icons';
import styles from './PhotoViewer.module.css';

/** One photo in the viewer, with the caption shown under it. */
export interface ViewerPhoto {
  /** Full-size image. */
  src: string;
  alt: string;
  title: string;
  /** Shown in italics, e.g. a scientific name. */
  subtitle?: string;
  place?: string;
  note?: string;
}

interface PhotoViewerProps {
  photos: ViewerPhoto[];
  /** Index of the open photo, or null when closed. */
  index: number | null;
  onChange: (index: number | null) => void;
}

/** Full-size photo viewer in a native <dialog>: Escape closes, arrow keys step through the photos. */
export function PhotoViewer({ photos, index, onChange }: PhotoViewerProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const open = index !== null;
  const photo = open ? photos[index] : null;

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const step = (by: number) => {
    if (index === null || photos.length < 2) return;
    onChange((index + by + photos.length) % photos.length);
  };

  // Preload the neighbours so next/previous feel instant.
  useEffect(() => {
    if (index === null) return;
    for (const by of [1, -1]) new Image().src = photos[(index + by + photos.length) % photos.length].src;
  }, [index, photos]);

  return (
    <dialog
      ref={dialog}
      className={styles.dialog}
      aria-label={photo ? photo.title : 'Photo viewer'}
      onClose={() => onChange(null)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') step(1);
        if (e.key === 'ArrowLeft') step(-1);
      }}
      onClick={(e) => {
        // A click on the backdrop (the dialog itself, not its contents) closes it.
        if (e.target === e.currentTarget) onChange(null);
      }}
    >
      {photo && index !== null && (
        <div className={styles.body}>
          <button
            type="button"
            className={`${styles.iconButton} ${styles.close}`}
            onClick={() => onChange(null)}
            aria-label="Close"
          >
            <CloseIcon size={22} />
          </button>
          <figure className={styles.figure}>
            <img key={photo.src} src={photo.src} alt={photo.alt} className={styles.image} />
            <figcaption className={styles.caption}>
              <span className={styles.name}>{photo.title}</span>
              {photo.subtitle && <em>{photo.subtitle}</em>}
              {photo.place && <span className={styles.place}>{photo.place}</span>}
              {photo.note && <span>{photo.note}</span>}
            </figcaption>
          </figure>
          {photos.length > 1 && (
            <div className={styles.controls}>
              <button type="button" className={styles.iconButton} onClick={() => step(-1)} aria-label="Previous photo">
                <ArrowLeftIcon size={22} />
              </button>
              <span className={styles.counter} aria-live="polite">
                {index + 1} / {photos.length}
              </span>
              <button type="button" className={styles.iconButton} onClick={() => step(1)} aria-label="Next photo">
                <ArrowLeftIcon size={22} className={styles.flip} />
              </button>
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}
