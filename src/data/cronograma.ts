export type TipoItem = 'estudar' | 'redacao' | 'simulado' | 'revisar' | 'tarefa';

export interface ItemPlano {
  id: string;
  tipo: TipoItem;
  /** Para itens "estudar": o tópico. Fica marcado sozinho quando o tópico é concluído. */
  topico?: string;
  texto?: string;
  rota?: string;
}

export interface Semana {
  n: number;
  inicio: string; // segunda-feira (AAAA-MM-DD)
  fim: string; // domingo
  titulo: string;
  nota?: string;
  itens: ItemPlano[];
}

const est = (s: number, ids: string[]): ItemPlano[] => ids.map((topico) => ({ id: `s${s}-${topico}`, tipo: 'estudar', topico }));

/**
 * 13 semanas, de 14/12/2026 até a prova (14/03/2027).
 * Ordem: o que mais cai primeiro; semanas de feriado mais leves; as duas últimas para revisão e simulados.
 * Em cada tópico: ler o resumo, ler a lei seca do edital, fazer as questões e anotar dúvidas.
 */
export const CRONOGRAMA: Semana[] = [
  {
    n: 1, inicio: '2026-12-14', fim: '2026-12-20', titulo: 'Começando pelo que mais cai',
    nota: 'Monte sua rotina: o ideal é estudar um pouco todo dia (1h30 a 2h) e revisar os flashcards por 10 minutos.',
    itens: [
      ...est(1, ['pt-interpretacao', 'dp-fe-publica', 'dp-funcionario', 'pp-sujeitos', 'rl-proposicoes', 'da-improbidade']),
      { id: 's1-redacao-guia', tipo: 'redacao', texto: 'Ler o guia de redação', rota: '/redacao' },
    ],
  },
  {
    n: 2, inicio: '2026-12-21', fim: '2026-12-27', titulo: 'Semana de Natal (mais leve)',
    nota: 'Semana curta por causa do Natal. Se sobrar tempo, refaça as questões que errou.',
    itens: est(2, ['pt-semantica', 'dc-art5', 'in-email', 'pc-jefp']),
  },
  {
    n: 3, inicio: '2026-12-28', fim: '2027-01-03', titulo: 'Semana de Ano-Novo (mais leve)',
    itens: est(3, ['pc-jec', 'pt-coesao', 'in-excel', 'at-lbi']),
  },
  {
    n: 4, inicio: '2027-01-04', fim: '2027-01-10', titulo: 'Estatuto paulista e Juizado Criminal',
    itens: [
      ...est(4, ['da-estatuto-processo', 'da-estatuto-deveres', 'pt-concordancia', 'rl-sequencias', 'in-teams-onedrive', 'pp-jecrim']),
      { id: 's4-redacao', tipo: 'redacao', texto: 'Escrever a 1ª redação (à mão, 25 a 30 linhas)', rota: '/redacao' },
    ],
  },
  {
    n: 5, inicio: '2027-01-11', fim: '2027-01-17', titulo: 'Administração Pública e normas do TJSP',
    itens: est(5, ['dc-adm-publica', 'pp-citacoes', 'pt-regencia-crase', 'mt-porcentagem', 'li-teletrabalho', 'li-eproc']),
  },
  {
    n: 6, inicio: '2027-01-18', fim: '2027-01-24', titulo: 'Atos processuais e o trabalho no cartório',
    itens: [
      ...est(6, ['pc-atos', 'pc-auxiliares', 'pt-pontuacao', 'in-word', 'li-lc1111', 'rl-conjuntos']),
      { id: 's6-redacao', tipo: 'redacao', texto: 'Escrever a 2ª redação', rota: '/redacao' },
    ],
  },
  {
    n: 7, inicio: '2027-01-25', fim: '2027-01-31', titulo: 'Normas da Corregedoria e procedimentos',
    itens: est(7, ['li-normas-oficios', 'da-estatuto-provimento', 'pp-procedimentos', 'pc-tutela', 'in-windows', 'mt-equacoes']),
  },
  {
    n: 8, inicio: '2027-02-01', fim: '2027-02-07', titulo: 'Fechando os direitos fundamentais',
    itens: [
      ...est(8, ['pc-procedimento', 'dc-sociais', 'dc-nacionalidade', 'pt-colocacao', 'dp-adm-justica', 'in-internet']),
      { id: 's8-redacao', tipo: 'redacao', texto: 'Escrever a 3ª redação', rota: '/redacao' },
    ],
  },
  {
    n: 9, inicio: '2027-02-08', fim: '2027-02-14', titulo: 'Semana de Carnaval (mais leve)',
    nota: 'Carnaval na terça, 9/2. Atualidades entra agora para ficar fresca na memória.',
    itens: est(9, ['li-regimento', 'mt-geometria', 'pc-recursos', 'rl-associacao', 'at-fatos-2026']),
  },
  {
    n: 10, inicio: '2027-02-15', fim: '2027-02-21', titulo: 'Últimos tópicos do edital',
    nota: 'Semana mais cheia, mas são tópicos menores. Faça o resumo e as questões; a lei seca pode ser só uma leitura rápida.',
    itens: [
      ...est(10, ['pp-juri', 'pp-recursos', 'dp-particular', 'li-normas-correcional', 'li-normas-eletronico', 'dc-judiciario', 'pt-classes', 'mt-medias']),
      { id: 's10-redacao', tipo: 'redacao', texto: 'Escrever a 4ª redação', rota: '/redacao' },
    ],
  },
  {
    n: 11, inicio: '2027-02-22', fim: '2027-02-28', titulo: 'Revisão de Direito + 1º simulado',
    itens: [
      { id: 's11-simulado', tipo: 'simulado', texto: 'Fazer o Simulado 1 (70 questões, cronometrado)', rota: '/questoes?modo=simulado' },
      { id: 's11-erros', tipo: 'revisar', texto: 'Refazer o caderno de erros', rota: '/questoes?modo=erros' },
      { id: 's11-rev-penal', tipo: 'revisar', texto: 'Revisar Penal, Processo Penal e Processo Civil (resumos e flashcards)', rota: '/materias' },
      { id: 's11-rev-adm', tipo: 'revisar', texto: 'Revisar Administrativo (Estatuto e Improbidade)', rota: '/materias/administrativo' },
      { id: 's11-redacao', tipo: 'redacao', texto: 'Escrever a 5ª redação', rota: '/redacao' },
    ],
  },
  {
    n: 12, inicio: '2027-03-01', fim: '2027-03-07', titulo: 'Revisão geral + 2º simulado',
    itens: [
      { id: 's12-simulado', tipo: 'simulado', texto: 'Fazer o Simulado 2 (70 questões, cronometrado)', rota: '/questoes?modo=simulado' },
      { id: 's12-erros', tipo: 'revisar', texto: 'Refazer o caderno de erros', rota: '/questoes?modo=erros' },
      { id: 's12-rev-pt', tipo: 'revisar', texto: 'Revisar Português (é eliminatório: mínimo de 8 acertos)', rota: '/materias/portugues' },
      { id: 's12-rev-li', tipo: 'revisar', texto: 'Revisar Constitucional e Legislação Interna', rota: '/materias' },
      { id: 's12-redacao', tipo: 'redacao', texto: 'Escrever a 6ª redação', rota: '/redacao' },
    ],
  },
  {
    n: 13, inicio: '2027-03-08', fim: '2027-03-14', titulo: 'Semana da prova',
    nota: 'Nada de matéria nova. Revise leve, durma bem e cuide da logística.',
    itens: [
      { id: 's13-flash', tipo: 'revisar', texto: 'Flashcards todos os dias', rota: '/revisao' },
      { id: 's13-cai-muito', tipo: 'revisar', texto: 'Reler os resumos marcados como "Cai muito"', rota: '/materias' },
      { id: 's13-local', tipo: 'tarefa', texto: 'Conferir o local de prova no site da VUNESP e planejar o trajeto' },
      { id: 's13-docs', tipo: 'tarefa', texto: 'Separar documento original com foto e caneta de tinta preta, de corpo transparente (confira o edital)' },
      { id: 's13-descanso', tipo: 'tarefa', texto: 'Sábado: descansar. Domingo: chegar cedo — os portões fecham no horário marcado' },
    ],
  },
];

export const DATA_PROVA = '2027-03-14';
