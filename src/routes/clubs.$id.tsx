import { createFileRoute, Link, notFound } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { ArrowLeft } from 'lucide-react';
import { Avatar, ClubBadge, RankBadge, useLanguage, Loading, LoadError } from '@/components/football/shell';
import { MatchList } from '@/components/football/blocks';
import { clubOptions } from '@/lib/clubs.functions';
import { overviewOptions } from '@/lib/football.functions';
import { countryFlag, valueLabel, meta } from '@/lib/football';

export const Route = createFileRoute('/clubs/$id')({
  loader: async ({ context, params }) => {
    const [club] = await Promise.all([
      context.queryClient.ensureQueryData(clubOptions(params.id)),
      context.queryClient.ensureQueryData(overviewOptions()),
    ]);
    if (!club) throw notFound();
    return club;
  },
  head: ({ loaderData }) => meta(loaderData?.club.name ?? 'Kulüp'),
  component: ClubPage,
  pendingComponent: Loading,
  errorComponent: LoadError,
  notFoundComponent: () => (
    <main className="page-wrap panel empty-state">
      <h1>Kulüp bulunamadı</h1>
      <Link to="/leagues">Liglere dön</Link>
    </main>
  ),
});

function ClubPage() {
  const { id } = Route.useParams();
  const { en } = useLanguage();
  const { data } = useSuspenseQuery(clubOptions(id));
  const { data: overview } = useSuspenseQuery(overviewOptions());
  if (!data) return null;
  const { club, players } = data;
  const matches = overview.matches.filter((m) => m.home_club_id === club.id || m.away_club_id === club.id);
  const stats: [string, number][] = [
    [en ? 'Played' : 'Oynanan', club.played],
    [en ? 'Won' : 'Galibiyet', club.won],
    [en ? 'Drawn' : 'Beraberlik', club.drawn],
    [en ? 'Lost' : 'Mağlubiyet', club.lost],
    [en ? 'Points' : 'Puan', club.points],
  ];
  return (
    <main className="page-wrap">
      <Link to="/leagues" className="back-link">
        <ArrowLeft size={14} />
        {en ? 'All leagues' : 'Tüm ligler'}
      </Link>
      <section className="panel profile-header">
        <ClubBadge id={club.id} name={club.name} large />
        <div>
          <div className="section-eyebrow">Division {club.league_id === 1 ? 'A' : 'B'}</div>
          <h1>{club.name}</h1>
        </div>
      </section>
      <div className="profile-stats">
        {stats.map(([label, value]) => (
          <div key={label} className="panel profile-stat">
            <p>{label}</p>
            <strong>{value}</strong>
          </div>
        ))}
      </div>
      <section className="panel content-panel mt-6">
        <div className="panel-heading">
          <h2>{en ? 'SQUAD' : 'KADRO'}</h2>
          <span className="text-muted-foreground text-xs">{players.length}</span>
        </div>
        {players.length === 0 ? (
          <p className="text-muted-foreground py-6 text-sm">{en ? 'No players in this squad yet.' : 'Bu kadroda henüz oyuncu yok.'}</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="players-table">
              <thead>
                <tr>
                  {[en ? 'PLAYER' : 'OYUNCU', en ? 'POS' : 'MEVKİ', 'RANK', en ? 'GOALS' : 'GOL', en ? 'ASSISTS' : 'ASİST', en ? 'VALUE' : 'DEĞER'].map((h) => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {players.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <Link to="/players/$id" params={{ id: String(p.id) }} className="player-cell">
                        <Avatar index={p.avatar} />
                        <div className="min-w-0">
                          <div className="player-name">{p.username}</div>
                          <div className="player-sub">
                            <span className="flag">{countryFlag(p.nationality)}</span>
                          </div>
                        </div>
                      </Link>
                    </td>
                    <td>
                      <span className="position-tag">{p.position}</span>
                    </td>
                    <td>
                      <RankBadge rank={p.rank} />
                    </td>
                    <td className="stat-emphasis">{p.goals}</td>
                    <td className="text-muted-foreground">{p.assists}</td>
                    <td className="value">{valueLabel(p.value)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
      <section className="panel content-panel mt-6">
        <div className="panel-heading">
          <h2>{en ? 'MATCHES' : 'MAÇLAR'}</h2>
        </div>
        <MatchList matches={matches} clubs={overview.clubs} empty={en ? 'No matches yet.' : 'Henüz maç yok.'} />
      </section>
    </main>
  );
}
