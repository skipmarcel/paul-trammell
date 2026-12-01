import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { mainNav, site } from '@/data/site';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { LogoMark, MenuIcon, CloseIcon } from '@/components/ui/icons';
import styles from './SiteHeader.module.css';

export function SiteHeader() {
  const { pathname, hash } = useLocation();
  const [open, setOpen] = useState(false);

  // Close the mobile menu whenever the route changes.
  useEffect(() => setOpen(false), [pathname, hash]);

  const isActive = (to: string) => !to.includes('#') && pathname === to;

  return (
    <header className={styles.header}>
      <Container className={styles.inner}>
        <Link to="/" className={styles.brand} aria-label={`${site.name}, home`}>
          <LogoMark />
          <span className={styles.wordmark}>{site.name.toUpperCase()}</span>
        </Link>

        <button
          type="button"
          className={styles.menuToggle}
          aria-expanded={open}
          aria-controls="main-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>

        <nav id="main-nav" aria-label="Main" className={styles.nav} data-open={open}>
          {mainNav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={styles.navLink}
              aria-current={isActive(item.to) ? 'page' : undefined}
            >
              {item.label}
            </Link>
          ))}
          <Button to="/#stories" variant="primary" size="sm">
            Free monthly story
          </Button>
        </nav>
      </Container>
    </header>
  );
}
