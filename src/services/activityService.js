import { supabase } from '../lib/supabase';

export async function fetchActivity(userId) {
  const { data, error } = await supabase.from('activity_logs').select('*').eq('user_id', userId).order('created_at', { ascending: false }).limit(100);
  if (error) throw error;
  return data || [];
}

export async function recordActivity(userId, payload) {
  const { error } = await supabase.from('activity_logs').insert({
    user_id: userId,
    title: payload.title,
    detail: payload.detail,
    type: payload.type || 'Infrastructure',
  });
  if (error) throw error;
}
