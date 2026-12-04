import { Link } from 'react-router-dom';
import { bioIntro, bioParagraphs } from '@/data/bio';
import { interviews } from '@/data/interviews';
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

          <Link to="/interviews" className={styles.interviews}>
            <span className={styles.interviewsEyebrow}>Interviews</span>
            <span className={styles.interviewsTitle}>Paul on other people’s shows</span>
            <span className={styles.interviewsText}>
              {interviews.length} podcasts and videos where Paul is the guest, by topic: sailing, writing, sobriety, and
              chasing the dream.
            </span>
            <span className={styles.interviewsCta} aria-hidden="true">
              See the interviews →
            </span>
          </Link>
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
