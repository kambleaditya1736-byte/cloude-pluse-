import { supabase } from '../lib/supabase';

export async function fetchMetrics(userId, since, serverId) {
  let query = supabase
    .from('metrics')
    .select('*')
    .eq('user_id', userId)
    .order('recorded_at', { ascending: true });
  if (serverId) query = query.eq('server_id', serverId);
  if (since) query = query.gte('recorded_at', since.toISOString());
  const { data, error } = await query;
  if (error) throw error;
  return data || [];
}
