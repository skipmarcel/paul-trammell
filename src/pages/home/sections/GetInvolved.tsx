import { asset } from '@/lib/asset';
import type { ReactNode } from 'react';
import { site } from '@/data/site';
import { Container } from '@/components/ui/Container';
import { SmartLink } from '@/components/ui/SmartLink';
import { BookOpenIcon, HeartIcon } from '@/components/ui/icons';
import styles from './GetInvolved.module.css';

interface Card {
  title: string;
  text: string;
  cta: string;
  href: string;
  media: ReactNode;
}

const cards: Card[] = [
  {
    title: 'Be a guest',
    text: 'Sailed somewhere hard? Built something unusual? Living by your own rules? Tell me your story.',
    cta: 'Pitch yourself →',
    href: `mailto:${site.email}?subject=Podcast%20guest%20pitch`,
    media: <img src={asset('/images/photos/paul-recording.jpg')} alt="Paul recording at the microphone" className={styles.avatar} />,
  },
  {
    title: 'Support the shows',
    text: 'Both podcasts are listener-supported. Patreon members keep the mics on and the boat afloat.',
    cta: 'Join on Patreon →',
    href: site.patreon,
    media: (
      <span className={`${styles.iconCircle} ${styles.red}`}>
        <HeartIcon size={28} />
      </span>
    ),
  },
  {
    title: 'Paul’s bookshop',
    text: 'Novels I love, sailing books, and books about writing, curated on Bookshop.org.',
    cta: 'Browse the lists →',
    href: site.bookshop,
    media: (
      <span className={`${styles.iconCircle} ${styles.teal}`}>
        <BookOpenIcon size={28} />
      </span>
    ),
  },
];

export function GetInvolved() {
  return (
    <section id="contact" className={styles.section}>
      <Container className={styles.grid}>
        {cards.map((card) => (
          <article key={card.title} className={styles.card}>
            {card.media}
            <h3 className={styles.title}>{card.title}</h3>
            <p className={styles.text}>{card.text}</p>
            <SmartLink to={card.href} className={styles.cta}>
              {card.cta}
            </SmartLink>
          </article>
        ))}
      </Container>
    </section>
  );
}
