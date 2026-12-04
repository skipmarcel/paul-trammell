import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { InterviewsHero } from './sections/InterviewsHero';
import { InterviewList } from './sections/InterviewList';

/** /interviews: same path as the old Wix page. Linked from the Bio page, not the nav. */
export function InterviewsPage() {
  useDocumentTitle('Interviews · Paul Trammell');

  return (
    <>
      <InterviewsHero />
      <InterviewList />
    </>
  );
}
