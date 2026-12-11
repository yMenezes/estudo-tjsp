import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { validarConfigSupabase } from './configSupabase';

const config = validarConfigSupabase(
  import.meta.env.VITE_SUPABASE_URL as string | undefined,
  import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined,
);

/** Mensagem quando as variáveis do Supabase estão erradas (o app mostra uma tela de aviso). */
export const ERRO_CONFIG: string | null = config.tipo === 'erro' ? config.mensagem : null;

/** null quando o app roda sem Supabase (modo local: salva só no navegador) ou com configuração inválida. */
export const supabase: SupabaseClient | null =
  config.tipo === 'ok'
    ? createClient(config.url, config.key, { auth: { persistSession: true, autoRefreshToken: true } })
    : null;

export const PERMITIR_CADASTRO = import.meta.env.VITE_PERMITIR_CADASTRO === 'true';
