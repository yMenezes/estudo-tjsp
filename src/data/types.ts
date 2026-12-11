export type DisciplinaId =
  | 'portugues'
  | 'penal'
  | 'processo-penal'
  | 'processo-civil'
  | 'constitucional'
  | 'administrativo'
  | 'legislacao-interna'
  | 'atualidades'
  | 'matematica'
  | 'raciocinio'
  | 'informatica';

export type Bloco = 'I' | 'II' | 'III';

/** Prioridade calculada a partir das provas de 2023, 2024 e 2025. */
export type Peso = 'altissima' | 'alta' | 'media' | 'baixa';

export interface Disciplina {
  id: DisciplinaId;
  nome: string;
  bloco: Bloco;
  /** Questões previstas na prova de 2027 (edital 02/2026). */
  questoes: number;
  /** Observação curta sobre a matéria. */
  nota: string;
}

export interface Questao {
  id: string;
  enunciado: string;
  alternativas: string[];
  /** Índice (0 a 4) da alternativa correta. */
  correta: number;
  comentario: string;
  /** Questão escrita no estilo da banca a partir de um tema que caiu em prova. */
  inspirada?: string;
}

export interface Flashcard {
  id: string;
  frente: string;
  verso: string;
}

export interface LinkOficial {
  label: string;
  url: string;
}

export interface Incidencia {
  /** Número aproximado de questões sobre o tópico em cada prova. */
  2023: number;
  2024: number;
  2025: number;
}

export interface Topico {
  id: string;
  disciplina: DisciplinaId;
  titulo: string;
  /** Trecho do edital coberto pelo tópico. */
  edital: string;
  peso: Peso;
  incidencia: Incidencia;
  /** Como a VUNESP costuma cobrar. */
  comoCai: string;
  /** Resumo em Markdown. */
  resumo: string;
  links: LinkOficial[];
  questoes: Questao[];
  flashcards: Flashcard[];
}

export type TopicoInput = Omit<Topico, 'questoes' | 'flashcards'> & {
  questoes: Array<Omit<Questao, 'id'>>;
  flashcards: Array<[string, string]>;
};

/** Número pseudoaleatório estável a partir de um texto (mesma ordem em todos os aparelhos). */
function semente(texto: string) {
  let h = 2166136261;
  for (let i = 0; i < texto.length; i++) {
    h ^= texto.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  let a = h >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Embaralha as alternativas de forma fixa por questão, para a resposta certa não ficar sempre na mesma letra. */
function embaralharAlternativas(q: Omit<Questao, 'id'>, id: string): Omit<Questao, 'id'> {
  const rnd = semente(id);
  const ordem = q.alternativas.map((_, i) => i);
  for (let i = ordem.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [ordem[i], ordem[j]] = [ordem[j], ordem[i]];
  }
  return { ...q, alternativas: ordem.map((i) => q.alternativas[i]), correta: ordem.indexOf(q.correta) };
}

export function topico(t: TopicoInput): Topico {
  return {
    ...t,
    questoes: t.questoes.map((q, i) => {
      const id = `${t.id}-q${i + 1}`;
      return { ...embaralharAlternativas(q, id), id };
    }),
    flashcards: t.flashcards.map(([frente, verso], i) => ({ id: `${t.id}-f${i + 1}`, frente, verso })),
  };
}

/** Atalho para escrever questões de forma compacta. */
export function q(
  enunciado: string,
  alternativas: string[],
  correta: 'A' | 'B' | 'C' | 'D' | 'E',
  comentario: string,
  inspirada?: string,
): Omit<Questao, 'id'> {
  return { enunciado, alternativas, correta: 'ABCDE'.indexOf(correta), comentario, inspirada };
}
