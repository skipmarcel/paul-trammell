import { Link } from 'react-router-dom';
import { interviews, interviewsIntro } from '@/data/interviews';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/SectionHeader';
import { ArrowLeftIcon } from '@/components/ui/icons';
import { InterviewPlayer } from './InterviewPlayer';
import { linkLabel, monthYear } from '../format';
import styles from './InterviewsHero.module.css';

const latest = interviews.filter((i) => i.episodes[0].embed).slice(0, 3);
const years = interviews.flatMap((i) => i.episodes.map((e) => e.date.slice(0, 4))).sort();

/** Page title, then the newest interviews with a player each. */
export function InterviewsHero() {
  return (
    <section className={styles.hero} aria-labelledby="interviews-title">
      <Container className={styles.inner}>
        <div className={styles.intro}>
          <Link to="/bio" className={styles.back}>
            <ArrowLeftIcon size={16} />
            Bio
          </Link>
          <Eyebrow tone="teal">{interviewsIntro.eyebrow}</Eyebrow>
          <h1 id="interviews-title" className={styles.title}>
            {interviewsIntro.title}
          </h1>
          <p className={styles.lead}>{interviewsIntro.lead}</p>
          <p className={styles.count}>
            {interviews.length} shows · {years[0]}–{years[years.length - 1]}
          </p>
        </div>

        <div className={styles.latestBlock}>
          <h2 className={styles.latestTitle}>Latest</h2>
          <ul className={styles.latest}>
            {latest.map((iv) => {
              const ep = iv.episodes[0];
              return (
                <li key={iv.id} className={styles.card}>
                  <InterviewPlayer embed={ep.embed!} title={`${iv.show}: ${ep.title}`} />
                  <div className={styles.cardBody}>
                    <p className={styles.meta}>
                      {monthYear(ep.date)} · {iv.show}
                    </p>
                    <h3 className={styles.cardTitle}>{ep.title}</h3>
                    <a href={ep.links[0].url} target="_blank" rel="noopener noreferrer" className={styles.cardLink}>
                      {linkLabel(ep.links[0])} →
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}
