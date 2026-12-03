import { bookCategories, featuredBook } from '@/data/books';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/SectionHeader';
import styles from './BooksHero.module.css';

/** Page title plus the featured new book. */
export function BooksHero() {
  return (
    <section className={styles.hero} aria-labelledby="books-title">
      <Container className={styles.inner}>
        <div className={styles.intro}>
          <Eyebrow tone="teal">Novels · Sailing · Sobriety</Eyebrow>
          <h1 id="books-title" className={styles.title}>
            Books
          </h1>
          <nav aria-label="On this page" className={styles.jump}>
            {bookCategories.map((c) => (
              <a key={c.id} href={`#${c.id}`} className={styles.jumpLink}>
                {c.title}
              </a>
            ))}
          </nav>
        </div>

        <article id={featuredBook.id} className={styles.featured}>
          <img
            src={featuredBook.cover}
            alt={`${featuredBook.title} book cover`}
            className={styles.cover}
            width={600}
            height={900}
          />
          <div className={styles.body}>
            <div className={styles.badges}>
              <span className={styles.badgeNew}>{featuredBook.status}</span>
              <span className={styles.badge}>{featuredBook.release}</span>
              <span className={styles.badge}>{featuredBook.genre}</span>
            </div>
            <h2 className={styles.bookTitle}>{featuredBook.title}</h2>
            <p className={styles.synopsis}>{featuredBook.synopsis}</p>
            <blockquote className={styles.quote}>
              <p>“{featuredBook.quote.text}”</p>
              <footer className={styles.quoteAuthor}>— {featuredBook.quote.author}</footer>
            </blockquote>
            <div>
              <Button to={featuredBook.url} variant="light">
                Pre-order on Amazon
              </Button>
            </div>
          </div>
        </article>
      </Container>
    </section>
  );
}
