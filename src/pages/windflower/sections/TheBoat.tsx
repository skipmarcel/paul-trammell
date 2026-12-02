import { asset } from '@/lib/asset';
import { boatLinks, refit, specs } from '@/data/windflower';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/SectionHeader';
import styles from './TheBoat.module.css';

export function TheBoat() {
  return (
    <section className={styles.section} aria-labelledby="boat-title">
      <img src={asset('/images/windflower/sailplan.svg')} alt="" aria-hidden="true" className={styles.sailplan} />

      <Container className={styles.inner}>
        <div className={styles.copy}>
          <Eyebrow>The boat</Eyebrow>
          <h2 id="boat-title" className={styles.title}>
            A 40-foot bluewater cutter, built to go anywhere.
          </h2>
          <p className={styles.text}>
            Windflower is a{' '}
            <a href={boatLinks.sailboatData} target="_blank" rel="noopener noreferrer">
              1972 Cartwright 40
            </a>
            , a long-keel monohull designed by{' '}
            <a href={boatLinks.designer} target="_blank" rel="noopener noreferrer">
              Jerry Cartwright
            </a>
            . I bought her in Massachusetts in October 2019 after selling my house and my first boat, Sobrius.
          </p>
          <p className={styles.text}>Her tender is Little Flower, a red dinghy that hangs from the davits and sails on her own.</p>
          <div className={styles.actions}>
            <Button to={boatLinks.sailboatData} variant="dark" size="sm">
              Full specs on Sailboatdata
            </Button>
            <Button to={boatLinks.designer} variant="outline" size="sm">
              About Jerry Cartwright
            </Button>
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <span>Ship’s particulars</span>
            <span>Cartwright 40</span>
          </div>
          <dl className={styles.specs}>
            {specs.map((s) => (
              <div key={s.label} className={styles.spec}>
                <dt className={styles.specLabel}>{s.label}</dt>
                <dd className={styles.specValue}>{s.value}</dd>
              </div>
            ))}
          </dl>
          <div className={styles.refit}>
            <span className={styles.refitLabel}>2020 refit</span>
            <ul className={styles.refitList}>
              {refit.map((item) => (
                <li key={item} className={styles.refitItem}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
