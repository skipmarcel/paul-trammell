import { site } from '@/data/site';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/SectionHeader';
import styles from './FollowVoyage.module.css';

export function FollowVoyage() {
  return (
    <section className={styles.section}>
      <Container>
        <div className={styles.panel}>
          <div className={styles.copy}>
            <Eyebrow tone="teal">Follow the voyage</Eyebrow>
            <h2 className={styles.title}>Updates from aboard, once a month.</h2>
            <p className={styles.text}>
              The newsletter brings a free short story and news from wherever Windflower is anchored.
            </p>
          </div>
          <div className={styles.actions}>
            <Button to={site.substack} variant="primary">
              Subscribe on Substack
            </Button>
            <Button to={site.social.youtube} variant="outlineOnDark">
              Watch on YouTube
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
