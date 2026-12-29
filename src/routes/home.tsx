import { createFileRoute, Link } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { ChevronRight } from 'lucide-react';
import { Banner, useLanguage, Loading, LoadError } from '@/components/football/shell';
import { MatchList, StandingsTable } from '@/components/football/blocks';
import { overviewOptions } from '@/lib/football.functions';
import { meta } from '@/lib/football';

export const Route = createFileRoute('/home')({
  loader: ({ context }) => context.queryClient.ensureQueryData(overviewOptions()),
  head: () => meta('Ana Sayfa'),
  component: Home,
  pendingComponent: Loading,
  errorComponent: LoadError,
});

function Home() {
  const { en } = useLanguage();
  const { data } = useSuspenseQuery(overviewOptions());
  const upcoming = data.matches.filter((m) => m.status !== 'finished').slice(0, 4);
  const finished = data.matches.filter((m) => m.status === 'finished').slice(-3).reverse();
  const stats: [number, string][] = [
    [data.playerCount, en ? 'Players' : 'Oyuncu'],
    [data.clubs.length, en ? 'Clubs' : 'Kulüp'],
    [data.matches.length, en ? 'Matches' : 'Maç'],
  ];
  return (
    <main className="page-wrap">
      <Banner />
      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="grid gap-6">
          <section className="grid gap-4 md:grid-cols-3">
            {data.news.map((n) => (
              <article key={n.id} className="panel content-panel">
                <div className="section-eyebrow">{n.category}</div>
                <h3 className="mt-2 font-bold">{n.title}</h3>
                <p className="text-muted-foreground mt-2 text-sm leading-6">{n.summary}</p>
              </article>
            ))}
          </section>
          <section className="panel content-panel">
            <div className="panel-heading">
              <h2>{en ? 'UPCOMING MATCHES' : 'YAKLAŞAN MAÇLAR'}</h2>
              <Link to="/matches" className="text-primary flex items-center text-xs">
                {en ? 'All matches' : 'Tüm maçlar'}
                <ChevronRight size={14} />
              </Link>
            </div>
            <MatchList matches={upcoming} clubs={data.clubs} empty={en ? 'No upcoming matches.' : 'Yaklaşan maç yok.'} />
          </section>
          <section className="panel content-panel">
            <div className="panel-heading">
              <h2>{en ? 'LATEST RESULTS' : 'SON SONUÇLAR'}</h2>
            </div>
            <MatchList matches={finished} clubs={data.clubs} empty={en ? 'No results yet.' : 'Henüz sonuç yok.'} />
          </section>
        </div>
        <aside className="grid content-start gap-6">
          <div className="grid grid-cols-3 gap-3">
            {stats.map(([value, label]) => (
              <div key={label} className="panel profile-stat">
                <p>{label}</p>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
          <section className="panel content-panel">
            <div className="panel-heading">
              <h2>{en ? 'DIVISION A' : 'DIVISION A'}</h2>
              <Link to="/leagues" className="text-primary flex items-center text-xs">
                {en ? 'Full table' : 'Tüm tablo'}
                <ChevronRight size={14} />
              </Link>
            </div>
            <StandingsTable clubs={data.clubs.filter((c) => c.league_id === 1)} limit={5} />
          </section>
        </aside>
      </div>
    </main>
  );
}
