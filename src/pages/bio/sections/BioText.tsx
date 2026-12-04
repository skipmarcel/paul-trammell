import { bioIntro, bioParagraphs } from '@/data/bio';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { richText } from '../richText';
import styles from './BioText.module.css';

/** Quick facts beside the full bio, which scrolls in its own box. */
export function BioText() {
  return (
    <section className={styles.section} aria-label="About Paul">
      <Container className={styles.inner}>
        <div className={styles.intro}>
          <p className={styles.lead}>{bioIntro.lead}</p>
          <dl className={styles.facts}>
            {bioIntro.facts.map((f) => (
              <div key={f.label} className={styles.fact}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
          <div className={styles.actions}>
            <Button to="/books" variant="dark">
              The books
            </Button>
            <Button to="/#podcasts" variant="outline">
              The podcasts
            </Button>
          </div>
        </div>

        {/* Scrollable, so tabIndex lets keyboard users scroll it too. */}
        <article className={styles.bio} tabIndex={0} aria-label="Paul's story, in his words">
          {bioParagraphs.map((para, i) => (
            <p key={i}>{richText(para)}</p>
          ))}
        </article>
      </Container>
    </section>
  );
}
