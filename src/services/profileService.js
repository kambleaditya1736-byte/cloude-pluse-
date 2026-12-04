import { supabase } from '../lib/supabase';

export async function getOwnProfile(userId) {
  const { data, error } = await supabase
    .from('profiles')
    .select('id, full_name, avatar_url, created_at, updated_at')
    .eq('id', userId)
    .maybeSingle();

  if (error) throw error;
  return data;
}

export async function updateOwnProfile(userId, profile) {
  const payload = {
    id: userId,
    ...(typeof profile.full_name === 'string' ? { full_name: profile.full_name } : {}),
    ...(typeof profile.avatar_url === 'string' ? { avatar_url: profile.avatar_url } : {}),
  };

  const { data, error } = await supabase
    .from('profiles')
    .upsert(payload, { onConflict: 'id' })
    .select('id, full_name, avatar_url, created_at, updated_at')
    .single();

  if (error) throw error;
  return data;
}
