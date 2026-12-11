import { useCallback } from 'react';
import { useStore } from './store';
import { DATA_PROVA } from '../data/cronograma';
import { DISCIPLINAS } from '../data/prova';
import { getQuestao, TODOS_CARDS, TOPICOS, topicosDa, type FlashcardComTopico } from '../data/conteudo';
import type { DisciplinaId } from '../data/types';
import { diasEntre, hojeISO, somarDias } from './datas';
import { proximoEstado, type EstadoCard, type Resposta } from './srs';

type KV = Record<string, unknown>;

export type Status = 'novo' | 'estudando' | 'estudado';

export interface EstadoTopico {
  status: Status;
  leiSeca?: boolean;
  /** Datas das próximas revisões do resumo. */
  revisoes?: string[];
  feitas?: number;
  atualizado?: string;
}

export interface RegistroResposta {
  q: string;
  e: number;
  ok: boolean;
  t: string;
}

export const STATUS_TEXTO: Record<Status, string> = {
  novo: 'Não comecei',
  estudando: 'Estudando',
  estudado: 'Estudado',
};

export const estadoTopico = (dados: KV, id: string): EstadoTopico =>
  (dados[`topico:${id}`] as EstadoTopico | undefined) ?? { status: 'novo' };

export const diasParaProva = () => diasEntre(hojeISO(), DATA_PROVA);

// ---------- progresso ----------

const fator = (s: Status) => (s === 'estudado' ? 1 : s === 'estudando' ? 0.4 : 0);

export function progressoDisciplina(dados: KV, d: DisciplinaId) {
  const ts = topicosDa(d);
  const est = ts.map((t) => estadoTopico(dados, t.id).status);
  const estudados = est.filter((s) => s === 'estudado').length;
  const pct = ts.length ? est.reduce((a, s) => a + fator(s), 0) / ts.length : 0;
  return { total: ts.length, estudados, pct };
}

/** Quanto da prova já foi coberto, pesando cada matéria pelo número de questões. */
export function coberturaProva(dados: KV) {
  const total = DISCIPLINAS.reduce((a, d) => a + d.questoes, 0);
  return DISCIPLINAS.reduce((a, d) => a + (d.questoes / total) * progressoDisciplina(dados, d.id).pct, 0);
}

export function contagemTopicos(dados: KV) {
  let estudados = 0;
  let estudando = 0;
  for (const t of TOPICOS) {
    const s = estadoTopico(dados, t.id).status;
    if (s === 'estudado') estudados++;
    else if (s === 'estudando') estudando++;
  }
  return { estudados, estudando, total: TOPICOS.length };
}

// ---------- revisões dos resumos ----------

export function revisoesPendentes(dados: KV) {
  const hoje = hojeISO();
  return TOPICOS.filter((t) => {
    const r = estadoTopico(dados, t.id).revisoes;
    return r && r.length > 0 && r[0] <= hoje;
  });
}

// ---------- respostas ----------

export function todasRespostas(dados: KV): RegistroResposta[] {
  const out: RegistroResposta[] = [];
  for (const [k, v] of Object.entries(dados)) if (k.startsWith('respostas:')) out.push(...(v as RegistroResposta[]));
  return out.sort((a, b) => a.t.localeCompare(b.t));
}

export function ultimaPorQuestao(dados: KV) {
  const m = new Map<string, RegistroResposta>();
  for (const r of todasRespostas(dados)) m.set(r.q, r);
  return m;
}

export function cadernoDeErros(dados: KV) {
  return [...ultimaPorQuestao(dados).values()].filter((r) => !r.ok).map((r) => r.q);
}

export function desempenhoPorDisciplina(dados: KV) {
  const m = new Map<DisciplinaId, { certas: number; total: number }>();
  for (const r of todasRespostas(dados)) {
    const q = getQuestao(r.q);
    if (!q) continue;
    const d = q.topico.disciplina;
    const atual = m.get(d) ?? { certas: 0, total: 0 };
    atual.total++;
    if (r.ok) atual.certas++;
    m.set(d, atual);
  }
  return m;
}

// ---------- flashcards ----------

export function cardsParaHoje(dados: KV, apenasIniciados = true): FlashcardComTopico[] {
  const srs = (dados.srs as Record<string, EstadoCard> | undefined) ?? {};
  const hoje = hojeISO();
  return TODOS_CARDS.filter((c) => {
    const e = srs[c.id];
    if (e) return e.due <= hoje;
    if (!apenasIniciados) return true;
    return estadoTopico(dados, c.topico.id).status !== 'novo';
  });
}

// ---------- sequência de dias ----------

export function diasSeguidos(dados: KV) {
  const a = (dados.atividade as Record<string, number> | undefined) ?? {};
  let dia = hojeISO();
  if (!a[dia]) dia = somarDias(dia, -1);
  let n = 0;
  while (a[dia]) {
    n++;
    dia = somarDias(dia, -1);
  }
  return n;
}

// ---------- ações ----------

export function useAcoes() {
  const { set, update, dados, marcarAtividade } = useStore();

  const setStatus = useCallback(
    (id: string, status: Status) => {
      const atual = estadoTopico(dados, id);
      const prox: EstadoTopico = { ...atual, status, atualizado: new Date().toISOString() };
      if (status === 'estudado' && !atual.revisoes?.length && !atual.feitas) {
        const hoje = hojeISO();
        prox.revisoes = [1, 7, 21].map((d) => somarDias(hoje, d)).filter((d) => d < DATA_PROVA);
        prox.feitas = 0;
      }
      if (status !== 'estudado') prox.revisoes = atual.revisoes;
      set(`topico:${id}`, prox);
      marcarAtividade();
    },
    [dados, set, marcarAtividade],
  );

  const setLeiSeca = useCallback(
    (id: string, v: boolean) => {
      set(`topico:${id}`, { ...estadoTopico(dados, id), leiSeca: v, atualizado: new Date().toISOString() });
    },
    [dados, set],
  );

  const concluirRevisao = useCallback(
    (id: string) => {
      const atual = estadoTopico(dados, id);
      set(`topico:${id}`, { ...atual, revisoes: (atual.revisoes ?? []).slice(1), feitas: (atual.feitas ?? 0) + 1 });
      marcarAtividade();
    },
    [dados, set, marcarAtividade],
  );

  const registrarResposta = useCallback(
    (q: string, e: number, ok: boolean) => {
      const mes = hojeISO().slice(0, 7);
      update<RegistroResposta[]>(`respostas:${mes}`, [], (lista) => [...lista, { q, e, ok, t: new Date().toISOString() }]);
      marcarAtividade();
    },
    [update, marcarAtividade],
  );

  const responderCard = useCallback(
    (cardId: string, r: Resposta) => {
      const limite = Math.max(1, diasParaProva());
      update<Record<string, EstadoCard>>('srs', {}, (m) => ({ ...m, [cardId]: proximoEstado(m[cardId], r, limite) }));
      marcarAtividade();
    },
    [update, marcarAtividade],
  );

  const marcarItemPlano = useCallback(
    (itemId: string, feito: boolean) => {
      update<Record<string, string>>('plano', {}, (p) => {
        const n = { ...p };
        if (feito) n[itemId] = hojeISO();
        else n[itemId] = '';
        return n;
      });
    },
    [update],
  );

  return { setStatus, setLeiSeca, concluirRevisao, registrarResposta, responderCard, marcarItemPlano };
}
