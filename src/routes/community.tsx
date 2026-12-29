import { createFileRoute } from '@tanstack/react-router';
import { useLanguage, PageTitle } from '@/components/football/shell';
import { meta } from '@/lib/football';

export const Route = createFileRoute('/community')({
  head: () => meta('Topluluk'),
  component: Community,
});

function Community() {
  const { en } = useLanguage();
  return (
    <main className="page-wrap">
      <PageTitle
        first={en ? 'COMMUN' : 'TOPLU'}
        second={en ? 'ITY' : 'LUK'}
        subtitle={en ? 'Players, clubs and the people behind them' : 'Oyuncular, kulüpler ve arkasındaki insanlar'}
      />
      <section className="panel content-panel">
        <p className="text-muted-foreground leading-7">
          {en ? 'Community links and announcements will be added here soon.' : 'Topluluk bağlantıları ve duyurular yakında burada olacak.'}
        </p>
      </section>
    </main>
  );
}
