import { supabase } from '../lib/supabase';

export async function fetchAlerts(userId) {
  const { data, error } = await supabase.from('alerts').select('*').eq('user_id', userId).order('created_at', { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function createAlert(userId, payload) {
  const { data, error } = await supabase.from('alerts').insert({ ...payload, user_id: userId }).select('*').single();
  if (error) throw error;
  return data;
}

export async function updateAlert(userId, id, payload) {
  const { data, error } = await supabase.from('alerts').update(payload).eq('id', id).eq('user_id', userId).select('*').single();
  if (error) throw error;
  return data;
}
