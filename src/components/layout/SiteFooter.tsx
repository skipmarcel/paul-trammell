import { Link } from 'react-router-dom';
import { site } from '@/data/site';
import { Container } from '@/components/ui/Container';
import { SmartLink } from '@/components/ui/SmartLink';
import { LogoMark, Signature, YouTubeIcon, InstagramIcon, FacebookIcon } from '@/components/ui/icons';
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
          <Link to="/" className={styles.lockup} aria-label={`${site.name}, home`}>
            <LogoMark />
            <Signature />
          </Link>
          <a href={`mailto:${site.email}`} className={styles.email}>
            {site.email}
          </a>
        </div>
        <nav aria-label="Social" className={styles.social}>
          {socials.map(({ label, href, Icon }) => (
            <SmartLink key={label} to={href} aria-label={`${label} (opens in a new tab)`} className={styles.socialLink}>
              <Icon />
            </SmartLink>
          ))}
        </nav>
        <div className={styles.signoff}>
          <p>Written &amp; recorded aboard S/V Windflower</p>
          <SmartLink to={site.credit.href} className={styles.credit}>
            {site.credit.label}
          </SmartLink>
        </div>
      </Container>
    </footer>
  );
}
