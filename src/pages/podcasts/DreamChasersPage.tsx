import { asset } from '@/lib/asset';
import { dreamChasersShow } from '@/data/shows/dreamChasers';
import { storyArchive, storySamples } from '@/data/stories';
import { site } from '@/data/site';
import { Button } from '@/components/ui/Button';
import { BookIcon } from '@/components/ui/icons';
import { SidebarCard, SidebarRow, sidebarStyles as s } from '@/components/podcast/SidebarCard';
import { ShowPage } from './ShowPage';

/** /podcasts/dream-chasers-and-eccentrics */
export function DreamChasersPage() {
  return (
    <ShowPage
      show={dreamChasersShow}
      sidebar={
        <>
          <SidebarCard tone="dark">
            <img src={asset('/images/photos/paul-recording.jpg')} alt="Paul Trammell at the microphone" className={s.avatar} />
            <h2 className={s.cardTitle}>Living by your own rules?</h2>
            <p className={s.cardText}>Authors, artists, explorers and unconventional thinkers: pitch yourself or suggest a guest.</p>
            <div>
              <Button to={`mailto:${site.email}?subject=Dream%20Chasers%20guest%20pitch`} variant="primary" size="sm">
                Pitch a guest
              </Button>
            </div>
          </SidebarCard>

          <SidebarCard eyebrow="Short stories, read by Paul">
            {storySamples.map((story) => (
              <SidebarRow
                key={story.title}
                to="/#stories"
                title={story.title}
                meta={story.genre}
                media={
                  <span className={s.iconTile} aria-hidden="true">
                    <BookIcon size={20} />
                  </span>
                }
              />
            ))}
            <a href={storyArchive.href} target="_blank" rel="noopener noreferrer" className={s.textLink}>
              Read recent stories on Substack →
            </a>
          </SidebarCard>

          <SidebarCard eyebrow="Books from the show">
            <p className={s.cardText}>Many guests are authors. Paul keeps their books, and his own favorites, on Bookshop.org.</p>
            <a href={site.bookshop} target="_blank" rel="noopener noreferrer" className={s.textLink}>
              Paul’s Bookshop lists →
            </a>
            <a href={site.amazonAuthor} target="_blank" rel="noopener noreferrer" className={s.textLink}>
              Paul’s own books →
            </a>
          </SidebarCard>

          <SidebarCard eyebrow="Also from Paul">
            <SidebarRow
              to="/podcasts/offshore-sailing-and-cruising"
              title="Offshore Sailing and Cruising"
              meta="His sailing interview show"
              media={asset('/images/podcasts/offshore-sailing.jpg')}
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
