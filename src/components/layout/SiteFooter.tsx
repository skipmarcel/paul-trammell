import { site } from '@/data/site';
import { Container } from '@/components/ui/Container';
import { YouTubeIcon, InstagramIcon, FacebookIcon } from '@/components/ui/icons';
import styles from './SiteFooter.module.css';

const socials = [
  { label: 'YouTube', href: site.social.youtube, Icon: YouTubeIcon },
  { label: 'Instagram', href: site.social.instagram, Icon: InstagramIcon },
  { label: 'Facebook', href: site.social.facebook, Icon: FacebookIcon },
];

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <Container className={styles.inner}>
        <div className={styles.brand}>
          <span className={styles.wordmark}>{site.name.toUpperCase()}</span>
          <a href={`mailto:${site.email}`} className={styles.email}>
            {site.email}
          </a>
        </div>
        <nav aria-label="Social" className={styles.social}>
          {socials.map(({ label, href, Icon }) => (
            <a key={label} href={href} aria-label={label} className={styles.socialLink}>
              <Icon />
            </a>
          ))}
        </nav>
        <p className={styles.signoff}>Written &amp; recorded aboard S/V Windflower</p>
      </Container>
    </footer>
  );
}
