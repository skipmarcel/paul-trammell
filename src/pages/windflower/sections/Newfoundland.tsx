import { books } from '@/data/books';
import { newfoundland } from '@/data/windflower';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/SectionHeader';
import styles from './Newfoundland.module.css';

const book = books.find((b) => b.id === newfoundland.bookId)!;

/** The 2022 solo voyage to Newfoundland aboard Windflower, and the book that came out of it. */
export function Newfoundland() {
  return (
    <section id="newfoundland" className={styles.section} aria-labelledby="newfoundland-title">
      <Container>
        <article className={styles.card}>
          <div className={styles.media}>
            <img src={book.cover} alt={`${newfoundland.title} book cover`} className={styles.cover} width={600} height={900} />
            <Button to={book.url} variant="dark">
              Buy the book on Amazon
            </Button>
          </div>

          <div className={styles.body}>
            <Eyebrow>{newfoundland.eyebrow}</Eyebrow>
            <h2 id="newfoundland-title" className={styles.title}>
              {newfoundland.title}
            </h2>
            <p className={styles.subtitle}>{newfoundland.subtitle}</p>
            <div className={styles.story}>
              {newfoundland.story.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>

          <figure className={styles.praise}>
            <figcaption className={styles.praiseIntro}>{newfoundland.praise.intro}</figcaption>
            <blockquote className={styles.quote}>
              <p>{newfoundland.praise.text}</p>
            </blockquote>
            <a href={newfoundland.praise.authorUrl} target="_blank" rel="noopener noreferrer" className={styles.author}>
              — {newfoundland.praise.author}
            </a>
          </figure>
        </article>
      </Container>
    </section>
  );
}
