import { Link } from '@tanstack/react-router';
import { ClubBadge, useLanguage } from './shell';

export type ClubRow = {
  id: number;
  name: string;
  short_name: string;
  league_id: number;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goals_for: number;
  goals_against: number;
  points: number;
};

export type MatchRow = {
  id: number;
  home_club_id: number;
  away_club_id: number;
  league_id: number;
  starts_at: string;
  status: string;
  home_score: number | null;
  away_score: number | null;
};

export function matchDate(iso: string, en: boolean) {
  return new Date(iso).toLocaleString(en ? 'en-GB' : 'tr-TR', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Europe/Istanbul',
  });
}

export function sortStandings(clubs: ClubRow[]) {
  return [...clubs].sort(
    (a, b) =>
      b.points - a.points ||
      b.goals_for - b.goals_against - (a.goals_for - a.goals_against) ||
      b.goals_for - a.goals_for ||
      a.id - b.id,
  );
}

export function StandingsTable({ clubs, limit }: { clubs: ClubRow[]; limit?: number }) {
  const { en } = useLanguage();
  const rows = sortStandings(clubs).slice(0, limit ?? clubs.length);
  const head = en
    ? ['#', 'CLUB', 'P', 'W', 'D', 'L', 'GF', 'GA', 'GD', 'PTS']
    : ['#', 'KULÜP', 'O', 'G', 'B', 'M', 'A', 'Y', 'AV', 'P'];
  return (
    <div className="overflow-x-auto">
      <table className="players-table">
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((c, i) => (
            <tr key={c.id}>
              <td>{i + 1}</td>
              <td>
                <Link to="/clubs/$id" params={{ id: String(c.id) }} className="club-cell">
                  <ClubBadge id={c.id} name={c.name} />
                  <strong>{c.name}</strong>
                </Link>
              </td>
              <td className="text-muted-foreground">{c.played}</td>
              <td className="text-muted-foreground">{c.won}</td>
              <td className="text-muted-foreground">{c.drawn}</td>
              <td className="text-muted-foreground">{c.lost}</td>
              <td className="text-muted-foreground">{c.goals_for}</td>
              <td className="text-muted-foreground">{c.goals_against}</td>
              <td className="text-muted-foreground">{c.goals_for - c.goals_against}</td>
              <td className="stat-emphasis">{c.points}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function MatchList({ matches, clubs, empty }: { matches: MatchRow[]; clubs: ClubRow[]; empty: string }) {
  const { en } = useLanguage();
  const byId = new Map(clubs.map((c) => [c.id, c]));
  if (!matches.length) return <p className="text-muted-foreground py-6 text-sm">{empty}</p>;
  return (
    <div>
      {matches.map((m) => {
        const home = byId.get(m.home_club_id);
        const away = byId.get(m.away_club_id);
        if (!home || !away) return null;
        const finished = m.status === 'finished';
        return (
          <div key={m.id} className="flex items-center justify-between gap-4 border-b border-white/10 py-3 last:border-0">
            <Link to="/clubs/$id" params={{ id: String(home.id) }} className="club-cell flex-1 justify-end">
              <strong>{home.name}</strong>
              <ClubBadge id={home.id} name={home.name} />
            </Link>
            <div className="min-w-28 text-center">
              {finished ? (
                <strong>
                  {m.home_score} – {m.away_score}
                </strong>
              ) : (
                <span className="text-muted-foreground text-xs">{matchDate(m.starts_at, en)}</span>
              )}
            </div>
            <Link to="/clubs/$id" params={{ id: String(away.id) }} className="club-cell flex-1">
              <ClubBadge id={away.id} name={away.name} />
              <strong>{away.name}</strong>
            </Link>
          </div>
        );
      })}
    </div>
  );
}
