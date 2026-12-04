import { supabase } from '../lib/supabase';

export async function fetchContainers(userId) {
  const { data, error } = await supabase.from('containers').select('*').eq('user_id', userId).order('created_at', { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function createContainer(userId, payload) {
  const { data, error } = await supabase.from('containers').insert({ ...payload, user_id: userId }).select('*').single();
  if (error) throw error;
  return data;
}

export async function updateContainer(userId, id, payload) {
  const { data, error } = await supabase.from('containers').update(payload).eq('id', id).eq('user_id', userId).select('*').single();
  if (error) throw error;
  return data;
}

export async function deleteContainer(userId, id) {
  const { error } = await supabase.from('containers').delete().eq('id', id).eq('user_id', userId);
  if (error) throw error;
}
