import { supabase } from './supabase';

export async function getCurrentUser() {
  const { data, error } = await supabase.auth.getUser();
  if (error) throw error;
  return data.user;
}

export async function ensureProfile(user: any) {
  if (!user) return null;
  const fallback = (user.email?.split('@')[0] || 'creator').toLowerCase().replace(/[^a-z0-9_.]/g, '').slice(0, 20);
  const { data, error } = await supabase.from('profiles').upsert({
    id: user.id,
    username: user.user_metadata?.username || fallback + '_' + user.id.slice(0, 6),
    full_name: user.user_metadata?.full_name || '',
  }, { onConflict: 'id', ignoreDuplicates: true }).select().maybeSingle();
  if (error && error.code !== '23505') throw error;
  if (data) return data;
  const existing = await supabase.from('profiles').select('*').eq('id', user.id).single();
  if (existing.error) throw existing.error;
  return existing.data;
}

export function formatCount(n: number) {
  if (n >= 1000000) return (n / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
  if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
  return String(n);
}
