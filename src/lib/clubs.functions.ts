import { createServerFn } from '@tanstack/react-start';
import { queryOptions } from '@tanstack/react-query';
import { z } from 'zod';

export const getClub = createServerFn({ method: 'GET' })
  .inputValidator((input) => z.object({ id: z.string() }).parse(input))
  .handler(async ({ data }) => {
    if (!/^\d+$/.test(data.id)) return null;
    const { supabasePublic } = await import('@/integrations/supabase/client.server');
    const club = await supabasePublic.from('clubs').select('*').eq('id', Number(data.id)).maybeSingle();
    if (club.error) throw new Error('Kulüp yüklenemedi.');
    if (!club.data) return null;
    const players = await supabasePublic
      .from('players')
      .select('*')
      .eq('club_id', club.data.id)
      .order('rating', { ascending: false, nullsFirst: false })
      .order('id');
    if (players.error) throw new Error('Kadro yüklenemedi.');
    return { club: club.data, players: players.data ?? [] };
  });

export const clubOptions = (id: string) =>
  queryOptions({ queryKey: ['club', id], queryFn: () => getClub({ data: { id } }), staleTime: 60000 });
