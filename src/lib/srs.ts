import { hojeISO, somarDias } from './datas';

/** Estado de um flashcard na revisão espaçada (versão simplificada do SM-2). */
export interface EstadoCard {
  due: string; // próxima revisão (AAAA-MM-DD)
  int: number; // intervalo em dias
  ease: number; // facilidade
  reps: number; // acertos seguidos
  u: string; // atualizado em (ISO data-hora), usado para mesclar aparelhos
}

export type Resposta = 'errei' | 'dificil' | 'acertei' | 'facil';

export function proximoEstado(atual: EstadoCard | undefined, r: Resposta, limiteDias?: number): EstadoCard {
  const e = atual ?? { due: hojeISO(), int: 0, ease: 2.5, reps: 0, u: '' };
  let { int, ease, reps } = e;
  if (r === 'errei') {
    reps = 0;
    int = 1;
    ease = Math.max(1.3, ease - 0.2);
  } else if (r === 'dificil') {
    int = Math.max(1, Math.round(Math.max(int, 1) * 1.2));
    ease = Math.max(1.3, ease - 0.15);
  } else if (r === 'acertei') {
    int = reps === 0 ? 1 : reps === 1 ? 3 : Math.round(int * ease);
    reps += 1;
  } else {
    int = reps === 0 ? 3 : Math.round(Math.max(int, 1) * ease * 1.3);
    ease += 0.15;
    reps += 1;
  }
  if (limiteDias && limiteDias > 0) int = Math.min(int, limiteDias);
  return { due: somarDias(hojeISO(), int), int, ease: Math.round(ease * 100) / 100, reps, u: new Date().toISOString() };
}

export const RESPOSTA_TEXTO: Record<Resposta, string> = {
  errei: 'Errei',
  dificil: 'Difícil',
  acertei: 'Acertei',
  facil: 'Fácil',
};
