import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { WindflowerHero } from './sections/WindflowerHero';
import { TheBoat } from './sections/TheBoat';
import { PortsOfCall } from './sections/PortsOfCall';
import { Logbook } from './sections/Logbook';
import { Newfoundland } from './sections/Newfoundland';
import { FollowVoyage } from './sections/FollowVoyage';

export function WindflowerPage() {
  useDocumentTitle('Windflower — The Logbook · Paul Trammell');

  return (
    <>
      <WindflowerHero />
      <TheBoat />
      <PortsOfCall />
      <Logbook />
      <Newfoundland />
      <FollowVoyage />
    </>
  );
}
