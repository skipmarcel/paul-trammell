import type { Book } from '@/data/books';
import { site } from '@/data/site';
import { Container } from '@/components/ui/Container';
import { SampleLabel } from '@/components/ui/SampleLabel';
import { Button } from '@/components/ui/Button';
import { DownloadIcon } from '@/components/ui/icons';
import { YouTubePlayer } from '@/components/ui/YouTubePlayer';
import { SectionHeader } from '@/components/ui/SectionHeader';
import styles from './BookGroup.module.css';

interface BookGroupProps {
  id: string;
  eyebrow: string;
  title: string;
  books: Book[];
  tone: 'paper' | 'white';
}

export function BookGroup({ id, eyebrow, title, books, tone }: BookGroupProps) {
  return (
    <section id={id} className={[styles.section, styles[tone]].join(' ')}>
      <Container className={styles.stack}>
        <SectionHeader eyebrow={eyebrow} title={title} />
        <ul className={styles.list}>
          {books.map((book) => (
            <li key={book.id} id={book.id} className={[styles.book, book.video && styles.hasVideo].filter(Boolean).join(' ')}>
              <img
                src={book.cover}
                alt={`${book.title} cover`}
                className={styles.cover}
                loading="lazy"
                width={600}
                height={900}
              />
              <div className={styles.body}>
                <h3 className={styles.title}>{book.title}</h3>
                {book.subtitle && <p className={styles.subtitle}>{book.subtitle}</p>}
                {book.byline && <p className={styles.byline}>{book.byline}</p>}
                {book.blurb && <p className={styles.blurb}>{book.blurb}</p>}
                {book.praise && (
                  <blockquote className={styles.praise}>
                    <p>“{book.praise.text}”</p>
                    <footer className={styles.praiseAuthor}>— {book.praise.author}</footer>
                  </blockquote>
                )}
                {book.note && (
                  <p className={styles.note}>
                    {book.note} <a href={`mailto:${site.email}`}>{site.email}</a>
                  </p>
                )}
                <div className={styles.actions}>
                  <Button to={book.url} variant="dark" size="sm">
                    Buy on Amazon
                  </Button>
                  {book.sample && (
                    <Button to={book.sample.file} variant="outline" size="sm" download>
                      <DownloadIcon size={16} aria-hidden="true" />
                      <SampleLabel sample={book.sample} />
                    </Button>
                  )}
                  {book.audiobook && (
                    <Button to={book.audiobook} variant="outline" size="sm">
                      Get the audiobook
                    </Button>
                  )}
                </div>
              </div>
              {book.video && (
                <figure className={styles.video}>
                  <YouTubePlayer id={book.video.youtubeId} title={book.video.title} />
                  <figcaption className={styles.videoCaption}>Watch: {book.video.title}</figcaption>
                </figure>
              )}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
