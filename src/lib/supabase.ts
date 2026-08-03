import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

/**
 * Cliente público — usa a anon key e respeita as políticas de RLS
 * (só enxerga produtos PUBLICADO, posts PUBLICADO, banners ativos, categorias).
 * Seguro para consultas feitas a partir de páginas do site.
 */
export function getPublicSupabase() {
  if (!url || !anonKey) return null;
  return createClient(url, anonKey, { auth: { persistSession: false } });
}

/**
 * Cliente admin — usa a service role key (nunca exposta ao navegador) e
 * ignora RLS. Só deve ser usado em código server-side do painel /admin.
 * Retorna null se a chave não estiver configurada, para permitir fallback
 * gracioso aos dados mock enquanto o Supabase não é totalmente configurado.
 */
export function getAdminSupabase() {
  if (!url || !serviceRoleKey) return null;
  return createClient(url, serviceRoleKey, { auth: { persistSession: false } });
}

export const isSupabaseConfigured = Boolean(url && anonKey);
export const isSupabaseAdminConfigured = Boolean(url && serviceRoleKey);
