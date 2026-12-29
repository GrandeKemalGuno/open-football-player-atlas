import { createServerFn } from '@tanstack/react-start';
import { queryOptions } from '@tanstack/react-query';
import { z } from 'zod';
import { directorySearch, pageNumber, pageSize } from './football';
export const getDirectory = createServerFn({ method: 'GET' }).inputValidator((input) => directorySearch.parse(input)).handler(async ({ data }) => {
  const { supabasePublic } = await import('@/integrations/supabase/client.server');
  let query = supabasePublic.from('players').select('*, clubs!inner(*)', { count: 'exact' });
  if (data.q) query = query.ilike('username', `%${data.q.replace(/[%_]/g, '')}%`);
  if (data.league) query = query.eq('clubs.league_id', Number(data.league));
  if (data.club) query = query.eq('club_id', Number(data.club));
  if (data.position) query = query.eq('position', data.position);
  if (data.rank) query = query.in('rank', data.rank.split(','));
  if (data.nationality) query = query.eq('nationality', data.nationality);
  if (data.min && Number.isFinite(Number(data.min))) query = query.gte('age', Number(data.min));
  if (data.max && Number.isFinite(Number(data.max))) query = query.lte('age', Number(data.max));
  if (data.profile === 'verified') query = query.eq('verified', true);
  if (data.profile === 'unverified') query = query.eq('verified', false);
  if (data.active) query = query.gt('matches', 0);
  const sort = ['goals', 'assists', 'value', 'rating', 'username'].includes(data.sort || '') ? data.sort || 'id' : 'id';
  query = query.order(sort, { ascending: sort === 'id' || sort === 'username', nullsFirst: false }).order('id');
  const offset = (pageNumber(data.page) - 1) * pageSize;
  const rows = []; let total = 0;
  for (let cursor = offset; rows.length < pageSize;) {
    const result = await query.range(cursor, cursor + pageSize - rows.length - 1);
    if (result.error) throw new Error('Oyuncular yüklenemedi. Lütfen yeniden dene.');
    total = result.count ?? 0;
    if (!result.data.length) break;
    rows.push(...result.data); cursor += result.data.length;
    if (cursor >= total) break;
  }
  const { data: clubs, error } = await supabasePublic.from('clubs').select('*').order('id');
  if (error) throw new Error('Kulüpler yüklenemedi.');
  return { players: rows, count: total, clubs: clubs ?? [] };
});
export const getOverview = createServerFn({ method: 'GET' }).handler(async () => {
  const { supabasePublic } = await import('@/integrations/supabase/client.server');
  const [clubs, matches, news, players] = await Promise.all([supabasePublic.from('clubs').select('*').order('points', { ascending: false }).order('id'), supabasePublic.from('matches').select('*').order('starts_at').order('id'), supabasePublic.from('news').select('*').order('id'), supabasePublic.from('players').select('*', { count: 'exact', head: true })]);
  if (clubs.error || matches.error || news.error || players.error) throw new Error('Bilgiler yüklenemedi. Lütfen yeniden dene.');
  return { clubs: clubs.data ?? [], matches: matches.data ?? [], news: news.data ?? [], playerCount: players.count ?? 0 };
});
export const getPlayer = createServerFn({ method: 'GET' }).inputValidator((input) => z.object({ id: z.string() }).parse(input)).handler(async ({ data }) => {
  if (!/^\d+$/.test(data.id)) return null;
  const { supabasePublic } = await import('@/integrations/supabase/client.server');
  const result = await supabasePublic.from('players').select('*, clubs(*)').eq('id', Number(data.id)).maybeSingle();
  if (result.error) throw new Error('Oyuncu yüklenemedi.');
  return result.data;
});
export const overviewOptions = () => queryOptions({ queryKey: ['overview'], queryFn: () => getOverview(), staleTime: 60000 });
export const directoryOptions = (filters: z.infer<typeof directorySearch>) => queryOptions({ queryKey: ['players', filters], queryFn: () => getDirectory({ data: filters }), staleTime: 60000 });
export const playerOptions = (id: string) => queryOptions({ queryKey: ['player', id], queryFn: () => getPlayer({ data: { id } }), staleTime: 60000 });
