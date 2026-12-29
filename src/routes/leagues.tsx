import { createFileRoute } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { useLanguage, PageTitle, Loading, LoadError } from '@/components/football/shell';
import { StandingsTable } from '@/components/football/blocks';
import { overviewOptions } from '@/lib/football.functions';
import { meta } from '@/lib/football';

export const Route = createFileRoute('/leagues')({
  loader: ({ context }) => context.queryClient.ensureQueryData(overviewOptions()),
  head: () => meta('Ligler'),
  component: Leagues,
  pendingComponent: Loading,
  errorComponent: LoadError,
});

function Leagues() {
  const { en } = useLanguage();
  const { data } = useSuspenseQuery(overviewOptions());
  return (
    <main className="page-wrap">
      <PageTitle
        first={en ? 'LEA' : 'LİG'}
        second={en ? 'GUES' : 'LER'}
        subtitle={en ? `Season 9 · ${data.clubs.length} clubs` : `Sezon 9 · ${data.clubs.length} kulüp`}
      />
      <div className="grid gap-6">
        {[
          { id: 1, name: 'Division A' },
          { id: 2, name: 'Division B' },
        ].map((league) => (
          <section key={league.id} className="panel content-panel">
            <div className="panel-heading">
              <h2>{league.name.toUpperCase()}</h2>
            </div>
            <StandingsTable clubs={data.clubs.filter((c) => c.league_id === league.id)} />
          </section>
        ))}
      </div>
    </main>
  );
}
