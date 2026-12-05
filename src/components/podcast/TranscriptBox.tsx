import { useEffect, useState } from 'react';
import { loadTranscript, type TranscriptText } from '@/data/shows/transcriptText';
import { DownloadIcon } from '@/components/ui/icons';
import buttonStyles from '@/components/ui/Button.module.css';
import styles from './TranscriptBox.module.css';

interface TranscriptBoxProps {
  libsynId: string;
  /** Episode title, for the scroll box label and the downloaded file. */
  title: string;
  /** Saved file name, e.g. "Ep 332 - Marcello Quierolo - transcript.txt" */
  fileName: string;
}

/** An episode's Libsyn transcript in a fixed-height scroll box, so a long one doesn't stretch the page. */
export function TranscriptBox({ libsynId, title, fileName }: TranscriptBoxProps) {
  const [transcript, setTranscript] = useState<TranscriptText | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    loadTranscript(libsynId)
      .then((t) => !cancelled && setTranscript(t))
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
    };
  }, [libsynId]);

  if (failed) {
    return (
      <p className={styles.status} role="status">
        Couldn’t load the transcript. Check your connection and try again.
      </p>
    );
  }
  if (!transcript) {
    return (
      <p className={styles.status} role="status">
        Loading transcript…
      </p>
    );
  }

  const download = () => {
    const lines = transcript.paragraphs.map((p) =>
      [p.start && `[${p.start}]`, p.speaker && `${p.speaker}:`, p.text].filter(Boolean).join(' '),
    );
    const blob = new Blob([`${title}\n\n${lines.join('\n\n')}\n`], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className={styles.wrap}>
      {/* Focusable so keyboard users can scroll it. */}
      <div className={styles.box} tabIndex={0} role="region" aria-label={`Transcript: ${title}`}>
        {transcript.paragraphs.map((p, i) => (
          <p key={i} className={styles.para}>
            {p.start && <span className={styles.time}>{p.start}</span>}
            {p.speaker && <strong className={styles.speaker}>{p.speaker}: </strong>}
            {p.text}
          </p>
        ))}
      </div>
      <button
        type="button"
        onClick={download}
        className={`${buttonStyles.button} ${buttonStyles.outline} ${buttonStyles.sm} ${styles.download}`}
      >
        <DownloadIcon size={16} aria-hidden="true" />
        Download transcript (.txt)
      </button>
    </div>
  );
}
