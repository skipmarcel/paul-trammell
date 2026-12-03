import { asset } from '@/lib/asset';
import { offshoreShow, offshoreSponsors } from '@/data/shows/offshore';
import { site } from '@/data/site';
import { Button } from '@/components/ui/Button';
import { SidebarCard, SidebarRow, sidebarStyles as s } from '@/components/podcast/SidebarCard';
import { ShowPage } from './ShowPage';

/** /podcasts/offshore-sailing-and-cruising */
export function OffshorePage() {
  return (
    <ShowPage
      show={offshoreShow}
      sidebar={
        <>
          <SidebarCard tone="dark">
            <img src={asset('/images/photos/paul-recording.jpg')} alt="Paul Trammell at the microphone" className={s.avatar} />
            <h2 className={s.cardTitle}>Got a story from offshore?</h2>
            <p className={s.cardText}>Sailors, boatbuilders, racers and cruisers: pitch yourself or suggest a guest.</p>
            <div>
              <Button to={`mailto:${site.email}?subject=Offshore%20Sailing%20guest%20pitch`} variant="primary" size="sm">
                Pitch a guest
              </Button>
            </div>
          </SidebarCard>

          <SidebarCard eyebrow="Supported by">
            <ul className={s.logoGrid}>
              {offshoreSponsors.map((sp) => (
                <li key={sp.label} className={sp.contact ? s.logoCard : undefined}>
                  <a href={sp.url} target="_blank" rel="noopener noreferrer" className={s.logoTile} title={sp.label}>
                    <img src={sp.logo} alt={sp.label} />
                  </a>
                  {sp.contact && (
                    <a href={`tel:${sp.contact.phone.replace(/[^+\d]/g, '')}`} className={s.logoPhone}>
                      <span>{sp.contact.name}</span>
                      <span className={s.logoPhoneNumber}>{sp.contact.phone}</span>
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </SidebarCard>

          <SidebarCard eyebrow="Also from Paul">
            <SidebarRow
              to="/podcasts/dream-chasers-and-eccentrics"
              title="Dream Chasers and Eccentrics"
              meta="His second interview show"
              media={asset('/images/podcasts/dream-chasers.jpg')}
            />
            <SidebarRow
              to="/windflower"
              title="The Windflower logbook"
              meta="Where the show is recorded"
              media={asset('/images/windflower/fowl-cay.jpg')}
            />
          </SidebarCard>
        </>
      }
    />
  );
}
