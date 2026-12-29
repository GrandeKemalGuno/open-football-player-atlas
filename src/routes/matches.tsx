import { createFileRoute } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { useLanguage, PageTitle, Loading, LoadError } from '@/components/football/shell';
import { MatchList } from '@/components/football/blocks';
import { overviewOptions } from '@/lib/football.functions';
import { meta } from '@/lib/football';

export const Route = createFileRoute('/matches')({
  loader: ({ context }) => context.queryClient.ensureQueryData(overviewOptions()),
  head: () => meta('Maçlar'),
  component: Matches,
  pendingComponent: Loading,
  errorComponent: LoadError,
});

function Matches() {
  const { en } = useLanguage();
  const { data } = useSuspenseQuery(overviewOptions());
  const live = data.matches.filter((m) => m.status === 'live');
  const upcoming = data.matches.filter((m) => m.status === 'upcoming');
  const finished = data.matches.filter((m) => m.status === 'finished').reverse();
  const sections = [
    { key: 'live', title: en ? 'LIVE' : 'CANLI', list: live, empty: en ? 'No live matches.' : 'Canlı maç yok.' },
    { key: 'upcoming', title: en ? 'UPCOMING' : 'YAKLAŞAN', list: upcoming, empty: en ? 'No upcoming matches.' : 'Yaklaşan maç yok.' },
    { key: 'finished', title: en ? 'FINISHED' : 'BİTEN MAÇLAR', list: finished, empty: en ? 'No results yet.' : 'Henüz sonuç yok.' },
  ];
  return (
    <main className="page-wrap">
      <PageTitle
        first={en ? 'MATCH' : 'MAÇ'}
        second={en ? 'ES' : 'LAR'}
        subtitle={en ? `Season 9 · ${data.matches.length} matches` : `Sezon 9 · ${data.matches.length} maç`}
      />
      <div className="grid gap-6">
        {sections.map((s) => (
          <section key={s.key} className="panel content-panel">
            <div className="panel-heading">
              <h2>{s.title}</h2>
            </div>
            <MatchList matches={s.list} clubs={data.clubs} empty={s.empty} />
          </section>
        ))}
      </div>
    </main>
  );
}
