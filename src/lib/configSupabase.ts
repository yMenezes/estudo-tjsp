/**
 * Confere as variáveis do Supabase. Usado em dois lugares:
 * - no build (vite.config.ts): um erro aqui faz o build falhar, então nada errado vai ao ar;
 * - no navegador (lib/supabase.ts): mostra uma tela explicando o problema em vez de uma página branca.
 * As mensagens nunca repetem o valor das chaves.
 */

export type ResultadoConfig =
  | { tipo: 'local' }
  | { tipo: 'ok'; url: string; key: string }
  | { tipo: 'erro'; mensagem: string };

const ONDE_ACHAR =
  'No Supabase: Project URL fica no botão "Connect" (ou em Settings > Data API); a chave publishable (sb_publishable_...) fica em Settings > API Keys.';

function papelDoJwt(token: string): string | null {
  const partes = token.split('.');
  if (partes.length !== 3) return null;
  try {
    const b64 = partes[1].replace(/-/g, '+').replace(/_/g, '/');
    const json = JSON.parse(atob(b64 + '='.repeat((4 - (b64.length % 4)) % 4)));
    return typeof json.role === 'string' ? json.role : null;
  } catch {
    return null;
  }
}

function pareceChave(v: string) {
  return v.startsWith('sb_') || v.startsWith('eyJ');
}

export function validarConfigSupabase(urlBruta?: string, keyBruta?: string): ResultadoConfig {
  const url = (urlBruta ?? '').trim();
  const key = (keyBruta ?? '').trim();

  if (!url && !key) return { tipo: 'local' };

  // A pior troca possível vem primeiro: chave secreta não pode ir para o navegador.
  for (const [nome, valor] of [['VITE_SUPABASE_ANON_KEY', key], ['VITE_SUPABASE_URL', url]] as const) {
    if (valor.startsWith('sb_secret_') || papelDoJwt(valor) === 'service_role') {
      return {
        tipo: 'erro',
        mensagem:
          `${nome} contém uma chave SECRETA do Supabase (sb_secret_... ou service_role). ` +
          'Ela dá acesso total ao banco e não pode ir para o navegador. ' +
          'Apague essa chave em Settings > API Keys no Supabase e use a chave publishable (sb_publishable_...).',
      };
    }
  }

  if (!url) return { tipo: 'erro', mensagem: `Falta VITE_SUPABASE_URL. ${ONDE_ACHAR}` };
  if (!key) return { tipo: 'erro', mensagem: `Falta VITE_SUPABASE_ANON_KEY. ${ONDE_ACHAR}` };

  if (pareceChave(url) && /^https?:\/\//.test(key)) {
    return {
      tipo: 'erro',
      mensagem: 'As duas variáveis estão trocadas: a URL foi para VITE_SUPABASE_ANON_KEY e a chave para VITE_SUPABASE_URL.',
    };
  }
  if (pareceChave(url)) {
    return {
      tipo: 'erro',
      mensagem: `VITE_SUPABASE_URL recebeu uma chave, mas precisa ser a Project URL (https://xxxx.supabase.co). ${ONDE_ACHAR}`,
    };
  }

  let u: URL;
  try {
    u = new URL(url);
  } catch {
    return { tipo: 'erro', mensagem: `VITE_SUPABASE_URL não é um endereço válido. Use a Project URL (https://xxxx.supabase.co). ${ONDE_ACHAR}` };
  }
  const local = u.hostname === 'localhost' || u.hostname === '127.0.0.1';
  if (u.protocol !== 'https:' && !(local && u.protocol === 'http:')) {
    return { tipo: 'erro', mensagem: 'VITE_SUPABASE_URL precisa começar com https://.' };
  }
  if (u.pathname !== '/' && u.pathname !== '') {
    return {
      tipo: 'erro',
      mensagem: 'VITE_SUPABASE_URL deve ser só o endereço do projeto (https://xxxx.supabase.co), sem /rest/v1 ou outro caminho no fim.',
    };
  }

  if (/^https?:\/\//.test(key)) {
    return { tipo: 'erro', mensagem: `VITE_SUPABASE_ANON_KEY recebeu um endereço, mas precisa ser a chave publishable (sb_publishable_...). ${ONDE_ACHAR}` };
  }
  if (!key.startsWith('sb_publishable_') && papelDoJwt(key) !== 'anon') {
    return {
      tipo: 'erro',
      mensagem: `VITE_SUPABASE_ANON_KEY não parece a chave publishable (sb_publishable_...) nem a chave anon antiga. ${ONDE_ACHAR}`,
    };
  }

  return { tipo: 'ok', url: u.origin, key };
}
