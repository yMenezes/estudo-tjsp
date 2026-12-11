import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { supabase } from './supabase';
import { hojeISO } from './datas';

type KV = Record<string, unknown>;
export type Sincronia = 'local' | 'ok' | 'salvando' | 'erro' | 'offline';

interface StoreCtx {
  /** Dados carregados (do cache local e/ou do banco). */
  pronto: boolean;
  /** "local": sem Supabase configurado; "nuvem": sincroniza com o Supabase. */
  modo: 'local' | 'nuvem';
  /** Sessão do Supabase: undefined = ainda verificando; null = deslogado. */
  email: string | null | undefined;
  sincronia: Sincronia;
  dados: KV;
  get<T>(key: string, padrao: T): T;
  set(key: string, valor: unknown): void;
  update<T>(key: string, padrao: T, fn: (atual: T) => T): void;
  marcarAtividade(): void;
  sair(): Promise<void>;
  recuperandoSenha: boolean;
  setRecuperandoSenha(v: boolean): void;
}

const Ctx = createContext<StoreCtx | null>(null);

const chaveCache = (uid: string) => `tjsp:${uid}:kv`;
const chavePend = (uid: string) => `tjsp:${uid}:pendentes`;

function lerJSON<T>(k: string, padrao: T): T {
  try {
    const s = localStorage.getItem(k);
    return s ? (JSON.parse(s) as T) : padrao;
  } catch {
    return padrao;
  }
}
function gravarJSON(k: string, v: unknown) {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch {
    /* armazenamento cheio ou bloqueado: segue só em memória */
  }
}

type Resp = { q: string; e: number; ok: boolean; t: string };

/** Junta o valor do banco com o valor local quando os dois mudaram (ex.: celular e computador). */
function mesclar(key: string, remoto: unknown, local: unknown): unknown {
  if (remoto === undefined) return local;
  if (local === undefined) return remoto;
  if (key === 'srs') {
    const r = remoto as Record<string, { u?: string }>;
    const l = local as Record<string, { u?: string }>;
    const out: Record<string, unknown> = { ...r };
    for (const [id, v] of Object.entries(l)) {
      const rv = r[id];
      if (!rv || (v.u ?? '') >= (rv.u ?? '')) out[id] = v;
    }
    return out;
  }
  if (key === 'atividade') {
    const r = remoto as Record<string, number>;
    const l = local as Record<string, number>;
    const out: Record<string, number> = { ...r };
    for (const [d, n] of Object.entries(l)) out[d] = Math.max(n, r[d] ?? 0);
    return out;
  }
  if (key === 'plano') {
    return { ...(remoto as object), ...(local as object) };
  }
  if (key.startsWith('respostas:')) {
    const vistos = new Set<string>();
    const out: Resp[] = [];
    for (const r of [...(remoto as Resp[]), ...(local as Resp[])]) {
      const id = `${r.q}|${r.t}`;
      if (!vistos.has(id)) {
        vistos.add(id);
        out.push(r);
      }
    }
    return out.sort((a, b) => a.t.localeCompare(b.t));
  }
  return local;
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const modo: 'local' | 'nuvem' = supabase ? 'nuvem' : 'local';
  const [uid, setUid] = useState<string | null | undefined>(supabase ? undefined : 'local');
  const [email, setEmail] = useState<string | null | undefined>(supabase ? undefined : null);
  const [dados, setDados] = useState<KV>({});
  const [pronto, setPronto] = useState(false);
  const [sincronia, setSincronia] = useState<Sincronia>(supabase ? 'ok' : 'local');
  const [recuperandoSenha, setRecuperandoSenha] = useState(false);

  const dadosRef = useRef<KV>({});
  const pendRef = useRef<Set<string>>(new Set());
  const versaoRef = useRef<Map<string, number>>(new Map());
  const timerRef = useRef<number | undefined>(undefined);
  const enviandoRef = useRef(false);
  const uidRef = useRef<string | null | undefined>(uid);
  uidRef.current = uid;

  // ---- sessão ----
  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      setUid(data.session?.user.id ?? null);
      setEmail(data.session?.user.email ?? null);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((evento, sessao) => {
      if (evento === 'PASSWORD_RECOVERY') setRecuperandoSenha(true);
      setUid(sessao?.user.id ?? null);
      setEmail(sessao?.user.email ?? null);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  const salvarCache = useCallback(() => {
    const u = uidRef.current;
    if (!u) return;
    gravarJSON(chaveCache(u), dadosRef.current);
    gravarJSON(chavePend(u), [...pendRef.current]);
  }, []);

  // ---- envio ao banco ----
  const enviar = useCallback(async () => {
    const u = uidRef.current;
    if (!supabase || !u || u === 'local' || enviandoRef.current) return;
    const chaves = [...pendRef.current];
    if (chaves.length === 0) {
      setSincronia('ok');
      return;
    }
    if (!navigator.onLine) {
      setSincronia('offline');
      return;
    }
    enviandoRef.current = true;
    setSincronia('salvando');
    const versoes = new Map(chaves.map((k) => [k, versaoRef.current.get(k) ?? 0]));
    const agora = new Date().toISOString();
    const linhas = chaves
      .filter((k) => dadosRef.current[k] !== undefined && dadosRef.current[k] !== null)
      .map((k) => ({ user_id: u, key: k, value: dadosRef.current[k], updated_at: agora }));
    const { error } = await supabase.from('user_data').upsert(linhas, { onConflict: 'user_id,key' });
    enviandoRef.current = false;
    if (error) {
      setSincronia('erro');
      window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => void enviar(), 15_000);
      return;
    }
    for (const k of chaves) {
      if ((versaoRef.current.get(k) ?? 0) === versoes.get(k)) pendRef.current.delete(k);
    }
    salvarCache();
    if (pendRef.current.size > 0) {
      window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => void enviar(), 400);
    } else {
      setSincronia('ok');
    }
  }, [salvarCache]);

  const agendarEnvio = useCallback(() => {
    if (!supabase) return;
    setSincronia(navigator.onLine ? 'salvando' : 'offline');
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => void enviar(), 800);
  }, [enviar]);

  // ---- busca no banco e mescla ----
  const buscar = useCallback(async () => {
    const u = uidRef.current;
    if (!supabase || !u || u === 'local' || enviandoRef.current) return;
    const { data, error } = await supabase.from('user_data').select('key,value').range(0, 9999);
    if (error || !data || uidRef.current !== u) return;
    const remoto: KV = {};
    for (const linha of data as Array<{ key: string; value: unknown }>) remoto[linha.key] = linha.value;
    const novo: KV = { ...remoto };
    for (const k of pendRef.current) {
      const m = mesclar(k, remoto[k], dadosRef.current[k]);
      novo[k] = m;
    }
    dadosRef.current = novo;
    setDados(novo);
    salvarCache();
    if (pendRef.current.size > 0) void enviar();
  }, [enviar, salvarCache]);

  // ---- carrega quando o usuário muda ----
  useEffect(() => {
    if (uid === undefined) return;
    window.clearTimeout(timerRef.current);
    if (uid === null) {
      dadosRef.current = {};
      pendRef.current = new Set();
      setDados({});
      setPronto(true);
      return;
    }
    const cache = lerJSON<KV>(chaveCache(uid), {});
    dadosRef.current = cache;
    pendRef.current = new Set(lerJSON<string[]>(chavePend(uid), []));
    setDados(cache);
    setPronto(true);
    void buscar();
  }, [uid, buscar]);

  // ---- ao voltar para a aba ou reconectar: sincroniza ----
  useEffect(() => {
    if (!supabase) return;
    const aoFocar = () => {
      if (document.visibilityState === 'visible') void buscar();
    };
    const aoConectar = () => {
      void enviar();
      void buscar();
    };
    const aoDesconectar = () => setSincronia('offline');
    document.addEventListener('visibilitychange', aoFocar);
    window.addEventListener('online', aoConectar);
    window.addEventListener('offline', aoDesconectar);
    return () => {
      document.removeEventListener('visibilitychange', aoFocar);
      window.removeEventListener('online', aoConectar);
      window.removeEventListener('offline', aoDesconectar);
    };
  }, [buscar, enviar]);

  const set = useCallback(
    (key: string, valor: unknown) => {
      dadosRef.current = { ...dadosRef.current, [key]: valor };
      setDados(dadosRef.current);
      if (supabase) {
        pendRef.current.add(key);
        versaoRef.current.set(key, (versaoRef.current.get(key) ?? 0) + 1);
      }
      salvarCache();
      agendarEnvio();
    },
    [agendarEnvio, salvarCache],
  );

  const get = useCallback(<T,>(key: string, padrao: T): T => (dados[key] as T) ?? padrao, [dados]);

  const update = useCallback(
    <T,>(key: string, padrao: T, fn: (atual: T) => T) => {
      const atual = (dadosRef.current[key] as T) ?? padrao;
      set(key, fn(atual));
    },
    [set],
  );

  const marcarAtividade = useCallback(() => {
    update<Record<string, number>>('atividade', {}, (a) => ({ ...a, [hojeISO()]: (a[hojeISO()] ?? 0) + 1 }));
  }, [update]);

  const sair = useCallback(async () => {
    await enviar();
    await supabase?.auth.signOut();
  }, [enviar]);

  const valor = useMemo<StoreCtx>(
    () => ({ pronto, modo, email, sincronia, dados, get, set, update, marcarAtividade, sair, recuperandoSenha, setRecuperandoSenha }),
    [pronto, modo, email, sincronia, dados, get, set, update, marcarAtividade, sair, recuperandoSenha],
  );

  return <Ctx.Provider value={valor}>{children}</Ctx.Provider>;
}

export function useStore() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useStore fora do StoreProvider');
  return c;
}
