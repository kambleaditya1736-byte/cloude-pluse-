import { supabase } from '../lib/supabase';

export async function fetchServers(userId) {
  const { data, error } = await supabase.from('servers').select('*').eq('user_id', userId).order('created_at', { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function createServer(userId, payload) {
  const { data, error } = await supabase.from('servers').insert({ ...payload, user_id: userId }).select('*').single();
  if (error) throw error;
  return data;
}

export async function updateServer(userId, id, payload) {
  const { data, error } = await supabase.from('servers').update(payload).eq('id', id).eq('user_id', userId).select('*').single();
  if (error) throw error;
  return data;
}

export async function deleteServer(userId, id) {
  const { error } = await supabase.from('servers').delete().eq('id', id).eq('user_id', userId);
  if (error) throw error;
}
