import { ports } from '@/data/windflower';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import styles from './PortsOfCall.module.css';

export function PortsOfCall() {
  return (
    <section className={styles.section}>
      <Container className={styles.stack}>
        <SectionHeader
          tone="dark"
          eyebrow="The route so far"
          title="Ports of call"
          intro="Every stop since Windflower left Massachusetts. Pick a leg below to read the log."
        />
        <ol className={styles.route}>
          {ports.map((port, i) => {
            const isCurrent = i === ports.length - 1;
            return (
              <li key={port.name} className={styles.port} aria-current={isCurrent ? 'location' : undefined}>
                <div className={styles.track}>
                  <span className={`${styles.dot} ${isCurrent ? styles.dotCurrent : ''}`} aria-hidden="true" />
                  <span className={styles.line} aria-hidden="true" />
                </div>
                <span className={styles.when}>{port.when}</span>
                {port.href ? (
                  <a href={port.href} className={`${styles.name} ${styles.nameLink}`}>
                    {port.name}
                  </a>
                ) : (
                  <span className={styles.name}>{port.name}</span>
                )}
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
