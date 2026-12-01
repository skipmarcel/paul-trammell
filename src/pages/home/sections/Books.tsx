import { alsoBy, featuredBook, shelf } from '@/data/books';
import { site } from '@/data/site';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { SectionHeader } from '@/components/ui/SectionHeader';
import styles from './Books.module.css';

export function Books() {
  return (
    <section id="books" className={styles.section}>
      <Container className={styles.stack}>
        <SectionHeader eyebrow="02 — The books" title="Thrillers, voyages, and true stories." />

        <article className={styles.featured}>
          <img src={featuredBook.cover} alt={`${featuredBook.title} book cover`} className={styles.featuredCover} />
          <div className={styles.featuredBody}>
            <div className={styles.badges}>
              <span className={styles.badgeNew}>New release</span>
              <span className={styles.badgeGenre}>{featuredBook.genre}</span>
            </div>
            <h3 className={styles.featuredTitle}>{featuredBook.title}</h3>
            <p className={styles.synopsis}>{featuredBook.synopsis}</p>
            <blockquote className={styles.quote}>
              <p>“{featuredBook.quote.text}”</p>
              <footer className={styles.quoteAuthor}>— {featuredBook.quote.author}</footer>
            </blockquote>
            <div className={styles.actions}>
              <Button to={featuredBook.url} variant="light">
                Buy on Amazon
              </Button>
              {/* TODO: link to a sample-chapters page */}
              <Button to="/#books" variant="outlineOnDark">
                Read the first five chapters free
              </Button>
            </div>
          </div>
        </article>

        <div className={styles.shelfBlock}>
          <div className={styles.shelfHeader}>
            <h3 className={styles.shelfTitle}>More from the shelf</h3>
            <a href={site.amazonAuthor} target="_blank" rel="noopener noreferrer" className={styles.allLink}>
              All books on Amazon →
            </a>
          </div>

          <ul className={styles.shelf}>
            {shelf.map((book) => (
              <li key={book.title}>
                <a href={book.url} target="_blank" rel="noopener noreferrer" className={styles.book}>
                  {book.cover ? (
                    <img src={book.cover} alt={`${book.title} cover`} className={styles.cover} />
                  ) : (
                    <div className={styles.coverPlaceholder}>[Cover: {book.title}]</div>
                  )}
                  <div>
                    <p className={styles.bookTitle}>{book.title}</p>
                    <p className={styles.bookSub}>{book.subtitle}</p>
                  </div>
                </a>
              </li>
            ))}
          </ul>

          <div className={styles.alsoBy}>
            <span className={styles.alsoLabel}>Also by Paul:</span>
            {alsoBy.map((title) => (
              <span key={title} className={styles.chip}>
                {title}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
