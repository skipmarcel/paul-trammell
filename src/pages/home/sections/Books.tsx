import { Link } from 'react-router-dom';
import { books, featuredBook, homeShelfIds } from '@/data/books';
import { Container } from '@/components/ui/Container';
import { SampleLabel } from '@/components/ui/SampleLabel';
import { Button } from '@/components/ui/Button';
import { DownloadIcon } from '@/components/ui/icons';
import { SectionHeader } from '@/components/ui/SectionHeader';
import styles from './Books.module.css';

const shelf = homeShelfIds.map((id) => books.find((b) => b.id === id)!).filter(Boolean);

export function Books() {
  return (
    <section id="books" className={styles.section}>
      <Container className={styles.stack}>
        <SectionHeader eyebrow="02 — The books" title="Thrillers, voyages, and true stories" />

        <div className={styles.card}>
          <article className={styles.featured}>
            <img src={featuredBook.cover} alt={`${featuredBook.title} book cover`} className={styles.featuredCover} />
            <div className={styles.featuredBody}>
              <div className={styles.badges}>
                {featuredBook.status && <span className={styles.badgeNew}>{featuredBook.status}</span>}
                {featuredBook.genre && <span className={styles.badgeGenre}>{featuredBook.genre}</span>}
              </div>
              <h3 className={styles.featuredTitle}>{featuredBook.title}</h3>
              <p className={styles.synopsis}>{featuredBook.synopsis}</p>
              {featuredBook.quote && (
                <blockquote className={styles.quote}>
                  <p>“{featuredBook.quote.text}”</p>
                  <footer className={styles.quoteAuthor}>— {featuredBook.quote.author}</footer>
                </blockquote>
              )}
              <div className={styles.actions}>
                <Button to={featuredBook.url} variant="light">
                  {featuredBook.cta}
                </Button>
                {featuredBook.sample && (
                  <Button to={featuredBook.sample.file} variant="outlineOnDark" download>
                    <DownloadIcon aria-hidden="true" />
                    <SampleLabel sample={featuredBook.sample} />
                  </Button>
                )}
              </div>
            </div>
          </article>

          <div className={styles.shelfBlock}>
            <div className={styles.shelfHeader}>
              <h3 className={styles.shelfTitle}>More from the shelf</h3>
              <Button to="/books" variant="primary">
                All books →
              </Button>
            </div>

            <ul className={styles.shelf}>
              {shelf.map((book) => (
                <li key={book.id}>
                  <Link to={`/books#${book.id}`} className={styles.book}>
                    <img src={book.cover} alt={`${book.title} cover`} className={styles.cover} />
                    <div>
                      <p className={styles.bookTitle}>{book.title}</p>
                      <p className={styles.bookSub}>{book.byline ?? book.subtitle}</p>
                    </div>
                  </Link>
                  {book.sample && (
                    <a href={book.sample.file} download className={styles.sample}>
                      <DownloadIcon size={16} aria-hidden="true" />
                      {book.sample.shortLabel} (PDF)
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
