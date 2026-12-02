import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/SectionHeader';

export function NotFoundPage() {
  useDocumentTitle('Page not found · Paul Trammell');

  return (
    <section style={{ paddingBlock: 'var(--section-y)' }}>
      <Container>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, alignItems: 'flex-start' }}>
          <Eyebrow>404 — Off the chart</Eyebrow>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontWeight: 'var(--weight-heading-bold)', fontSize: 'var(--text-h2)', lineHeight: 1.05 }}>
            This page drifted away.
          </h1>
          <Button to="/" variant="dark">
            Back to home
          </Button>
        </div>
      </Container>
    </section>
  );
}
