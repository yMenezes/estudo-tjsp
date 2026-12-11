import type { DisciplinaId, Flashcard, Peso, Questao, Topico } from './types';
import { DISCIPLINAS } from './prova';
import { portugues } from './topicos/portugues';
import { penal } from './topicos/penal';
import { processoPenal } from './topicos/processo-penal';
import { processoCivil } from './topicos/processo-civil';
import { constitucional } from './topicos/constitucional';
import { administrativo } from './topicos/administrativo';
import { legislacaoInterna } from './topicos/legislacao-interna';
import { atualidades } from './topicos/atualidades';
import { matematica } from './topicos/matematica';
import { raciocinio } from './topicos/raciocinio';
import { informatica } from './topicos/informatica';

export const TOPICOS: Topico[] = [
  ...portugues,
  ...penal,
  ...processoPenal,
  ...processoCivil,
  ...constitucional,
  ...administrativo,
  ...legislacaoInterna,
  ...atualidades,
  ...matematica,
  ...raciocinio,
  ...informatica,
];

const porId = new Map(TOPICOS.map((t) => [t.id, t]));
export const getTopico = (id: string) => porId.get(id);

export const topicosDa = (d: DisciplinaId) => TOPICOS.filter((t) => t.disciplina === d);

export const getDisciplina = (id: DisciplinaId) => DISCIPLINAS.find((d) => d.id === id)!;

export interface QuestaoComTopico extends Questao {
  topico: Topico;
}

export const TODAS_QUESTOES: QuestaoComTopico[] = TOPICOS.flatMap((t) => t.questoes.map((q) => ({ ...q, topico: t })));
const questaoPorId = new Map(TODAS_QUESTOES.map((q) => [q.id, q]));
export const getQuestao = (id: string) => questaoPorId.get(id);

export interface FlashcardComTopico extends Flashcard {
  topico: Topico;
}
export const TODOS_CARDS: FlashcardComTopico[] = TOPICOS.flatMap((t) => t.flashcards.map((c) => ({ ...c, topico: t })));

export const PESO_TEXTO: Record<Peso, string> = {
  altissima: 'Cai muito',
  alta: 'Cai bastante',
  media: 'Cai às vezes',
  baixa: 'Cai pouco',
};

export const PESO_VALOR: Record<Peso, number> = { altissima: 4, alta: 3, media: 2, baixa: 1 };

/** Ordem de prioridade: peso, depois soma de incidência. */
export function ordenarPorPrioridade(ts: Topico[]) {
  const soma = (t: Topico) => t.incidencia[2023] + t.incidencia[2024] + t.incidencia[2025] * 1.5;
  return [...ts].sort((a, b) => PESO_VALOR[b.peso] - PESO_VALOR[a.peso] || soma(b) - soma(a));
}
