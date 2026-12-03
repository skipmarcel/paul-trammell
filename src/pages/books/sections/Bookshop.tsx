import { bookshop } from '@/data/books';
import { site } from '@/data/site';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/SectionHeader';
import styles from './Bookshop.module.css';

export function Bookshop() {
  return (
    <section className={styles.section} aria-labelledby="bookshop-title">
      <Container className={styles.inner}>
        <div className={styles.text}>
          <Eyebrow tone="teal">Books I recommend</Eyebrow>
          <h2 id="bookshop-title" className={styles.title}>
            {bookshop.title}
          </h2>
          <p className={styles.body}>{bookshop.text}</p>
        </div>
        <div className={styles.actions}>
          <Button to={site.bookshop} variant="light">
            Visit my bookshop
          </Button>
          <Button to={site.amazonAuthor} variant="outlineOnDark">
            Amazon author page
          </Button>
        </div>
      </Container>
    </section>
  );
}
