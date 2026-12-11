import type { Disciplina, LinkOficial } from './types';

export const PROVA = {
  cargo: 'Escrevente Técnico Judiciário',
  edital: 'Edital nº 02/2026 — TJSP / Fundação VUNESP',
  regioes: 'Cadastro de reserva nas circunscrições da 2ª à 10ª Região Administrativa Judiciária',
  data: '2027-03-14',
  dataTexto: 'domingo, 14 de março de 2027, à tarde',
  duracao: '5 horas para a prova objetiva e a redação, juntas',
  gabarito: '17/03/2027',
  salario: 'R$ 6.782,54 (março/2026) + auxílios',
  totalQuestoes: 70,
};

export const DISCIPLINAS: Disciplina[] = [
  { id: 'portugues', nome: 'Língua Portuguesa', bloco: 'I', questoes: 16, nota: 'Eliminatória: precisa acertar pelo menos 8.' },
  { id: 'penal', nome: 'Direito Penal', bloco: 'II', questoes: 4, nota: 'Crimes contra a fé pública e contra a Administração.' },
  { id: 'processo-penal', nome: 'Processo Penal', bloco: 'II', questoes: 5, nota: 'Inclui o Juizado Especial Criminal (Lei 9.099).' },
  { id: 'processo-civil', nome: 'Processo Civil', bloco: 'II', questoes: 5, nota: 'Inclui os Juizados Cíveis e da Fazenda Pública.' },
  { id: 'constitucional', nome: 'Direito Constitucional', bloco: 'II', questoes: 5, nota: 'Direitos fundamentais, Administração Pública e art. 92.' },
  { id: 'administrativo', nome: 'Direito Administrativo', bloco: 'II', questoes: 6, nota: 'Estatuto paulista (Lei 10.261) e Improbidade (Lei 8.429).' },
  { id: 'legislacao-interna', nome: 'Legislação Interna do TJSP', bloco: 'II', questoes: 5, nota: 'Teletrabalho, eproc, plano de carreiras, Regimento e Normas da Corregedoria.' },
  { id: 'atualidades', nome: 'Atualidades', bloco: 'III', questoes: 4, nota: 'Fatos do 1º semestre de 2026 + Estatuto da Pessoa com Deficiência.' },
  { id: 'matematica', nome: 'Matemática', bloco: 'III', questoes: 4, nota: 'Porcentagem, regra de três, equações, médias e geometria.' },
  { id: 'raciocinio', nome: 'Raciocínio Lógico', bloco: 'III', questoes: 7, nota: 'Proposições, sequências, conjuntos e associação.' },
  { id: 'informatica', nome: 'Informática', bloco: 'III', questoes: 9, nota: 'Windows, Word, Excel, e-mail, internet, Teams e OneDrive.' },
];

/** Distribuição do Bloco II na prova de 2025 (base para 2027; o edital não fixa por matéria). */
export const NOTA_DISTRIBUICAO =
  'O edital fixa 30 questões para todo o Bloco II, sem dividir por matéria. A divisão mostrada repete a prova de 2025 e serve de referência.';

export const REGRAS = [
  'Bloco I (Português, 16 questões): precisa acertar no mínimo 50% — ou seja, 8 questões.',
  'Bloco II (Direito, 30 questões): precisa acertar no mínimo 50% — ou seja, 15 questões.',
  'Bloco III (Conhecimentos Gerais, 24 questões): só soma pontos, não elimina.',
  'A objetiva vale de 0 a 10 e todas as questões têm o mesmo peso. Para seguir no concurso, a nota final precisa ser 5 ou mais.',
  'Redação: texto dissertativo-argumentativo, nota de 0 a 40. Precisa de 24 pontos (19,2 para cotistas). Só é corrigida para quem foi bem na objetiva, dentro do número previsto para cada região.',
  'Redação com 7 linhas ou menos recebe zero. Com 20 linhas ou menos, não alcança a nota máxima em língua e coesão.',
];

export const LINKS_GERAIS: LinkOficial[] = [
  { label: 'Site da VUNESP (edital, local de prova e gabarito)', url: 'https://www.vunesp.com.br' },
  { label: 'Prova de 2024 (VUNESP — TJSP2401)', url: 'https://www.vunesp.com.br/TJSP2401' },
  { label: 'Prova de 2025 (VUNESP — TJSP2503)', url: 'https://www.vunesp.com.br/TJSP2503' },
];

export const PROVAS_ANALISADAS = [
  { ano: 2025, descricao: 'Interior (2ª a 10ª RAJ), 7/12/2025 — mesmo formato da sua prova: 70 questões em 3 blocos.' },
  { ano: 2024, descricao: 'Capital, 24/11/2024 — 100 questões (24 de Português).' },
  { ano: 2023, descricao: '28/05/2023 — 100 questões (24 de Português).' },
];
