import { bookCategories, featuredBook } from '@/data/books';
import { Container } from '@/components/ui/Container';
import { SampleLabel } from '@/components/ui/SampleLabel';
import { Button } from '@/components/ui/Button';
import { DownloadIcon } from '@/components/ui/icons';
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
              {featuredBook.status && <span className={styles.badgeNew}>{featuredBook.status}</span>}
              {featuredBook.genre && <span className={styles.badge}>{featuredBook.genre}</span>}
            </div>
            <h2 className={styles.bookTitle}>{featuredBook.title}</h2>
            <p className={styles.synopsis}>{featuredBook.synopsis}</p>
            {/* Scrollable, so tabIndex lets keyboard users scroll it too. */}
            <section className={styles.praise} tabIndex={0} aria-label={`Reviews of ${featuredBook.title}`}>
              {featuredBook.praise.map((review) => (
                <blockquote key={review.author} className={styles.review}>
                  {review.text.map((para, i) => (
                    <p key={i}>
                      {i === 0 && '“'}
                      {para}
                      {i === review.text.length - 1 && '”'}
                    </p>
                  ))}
                  <footer className={styles.reviewAuthor}>
                    — <strong>{review.author}</strong>, {review.credit}
                  </footer>
                </blockquote>
              ))}
            </section>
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
      </Container>
    </section>
  );
}
