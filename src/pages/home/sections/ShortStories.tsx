import { useState, type FormEvent } from 'react';
import { storyLinks } from '@/data/stories';
import { site } from '@/data/site';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/SectionHeader';
import { SmartLink } from '@/components/ui/SmartLink';
import { BookIcon, MailIcon } from '@/components/ui/icons';
import styles from './ShortStories.module.css';

export function ShortStories() {
  const [email, setEmail] = useState('');

  // Substack has no public subscribe API; the simplest path is sending people to
  // the subscribe page with their email prefilled.
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const url = `${site.substack}subscribe?email=${encodeURIComponent(email)}`;
    window.open(url, '_blank', 'noopener');
  };

  return (
    <section id="stories" className={styles.section}>
      <Container className={styles.inner}>
        <div className={styles.copy}>
          <Eyebrow>03 — Short stories</Eyebrow>
          <h2 className={styles.title}>A new short story on the first of every month. Free.</h2>
          <p className={styles.lead}>
            Join the newsletter for monthly fiction, book reviews and poems, updates from aboard Windflower, and advance
            reader copies of new books before they’re published.
          </p>
          <form className={styles.form} onSubmit={onSubmit}>
            <label htmlFor="newsletter-email" className="visually-hidden">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={styles.input}
            />
            <button type="submit" className={styles.submit}>
              Subscribe on Substack
            </button>
          </form>
        </div>

        <div className={styles.links}>
          <Eyebrow tone="muted">Hear them read aloud</Eyebrow>
          {storyLinks.map((s) => (
            <SmartLink key={s.title} to={s.href} className={styles.card}>
              <span className={`${styles.iconBox} ${s.icon === 'mail' ? styles.iconRed : styles.iconTeal}`}>
                {s.icon === 'mail' ? <MailIcon size={22} /> : <BookIcon size={22} />}
              </span>
              <span className={styles.cardText}>
                <span className={styles.cardTitle}>{s.title}</span>
                <span className={styles.cardMeta}>{s.meta}</span>
              </span>
            </SmartLink>
          ))}
        </div>
      </Container>
    </section>
  );
}
