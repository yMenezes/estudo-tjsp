export const GUIA_REDACAO = `
### Como é a redação da VUNESP no TJSP

- **Tipo de texto:** **dissertativo-argumentativo**, em prosa, a partir de uma **coletânea** (textos de apoio).
- **Nota:** de **0 a 40**. Para não ser eliminada, precisa de **24 pontos** (19,2 para cotistas).
- É feita **no mesmo dia e no mesmo tempo** da objetiva: são **5 horas para tudo**. Reserve **cerca de 1 hora** para a redação.
- Só é corrigida a redação de quem ficou bem colocada na objetiva (dentro do número previsto para cada região) — ou seja, **a objetiva vem primeiro**, mas a redação decide.

### Os 4 critérios de correção

1. **Tema** — respondeu exatamente ao que foi pedido? Fugir do tema zera.
2. **Estrutura e coerência** — tem introdução, desenvolvimento e conclusão? As ideias se ligam e não se contradizem?
3. **Língua** — ortografia, acentuação, concordância, regência, pontuação (o que você estuda em Português ajuda aqui).
4. **Coesão** — uso correto de conectivos e retomadas (pronomes, sinônimos) entre frases e parágrafos.

### O que dá nota ZERO

- **Fugir do tema** ou do **gênero** (escrever narração, carta ou poema).
- Escrever **7 linhas ou menos**, ou menos de 8 linhas de texto próprio.
- **Copiar** a maior parte dos textos de apoio.
- **Identificar-se** (assinar, escrever o nome, colocar sinais).

> **Tamanho:** textos com **20 linhas ou menos** não alcançam a nota máxima em língua e coesão (e os muito curtos perdem pontos). **Mire em 25 a 30 linhas.**

### Estrutura que funciona (4 parágrafos)

| Parágrafo | Linhas | O que fazer |
|---|---|---|
| **1. Introdução** | 5–6 | Apresente o tema em uma frase e diga sua **tese** (sua opinião central). Anuncie os 2 argumentos. |
| **2. Desenvolvimento 1** | 7–8 | **1º argumento**: frase-tópico + explicação + exemplo (dado, fato, lei, situação conhecida). |
| **3. Desenvolvimento 2** | 7–8 | **2º argumento**, com a mesma lógica. Comece com conectivo ("Além disso,", "Outro aspecto…"). |
| **4. Conclusão** | 5–6 | Retome a tese com outras palavras e **feche** com uma proposta ou reflexão. Comece com "Portanto,", "Dessa forma,". |

### Dicas práticas

- **Use 3ª pessoa** ("é preciso", "observa-se"), não "eu acho".
- **Não copie** frases da coletânea: use as ideias com suas palavras.
- **Faça um rascunho** curto (tese + 2 argumentos) antes de escrever. Passe a limpo com **letra legível**.
- **Frases curtas** erram menos. Evite gírias, abreviações e clichês ("nos dias de hoje", "desde os primórdios").
- Se a proposta pedir **título**, dê um título curto. Se não pedir, não é obrigatório.
- **Releia** procurando: concordância, vírgula entre sujeito e verbo, crase, acentos.
- Temas mais frequentes da VUNESP em provas do TJSP: **tecnologia**, **problemas urbanos** e **meio ambiente**.

### Conectivos para ter na manga

- **Introduzir:** "Em primeiro lugar", "Inicialmente".
- **Somar argumentos:** "Além disso", "Ademais", "Também".
- **Opor:** "No entanto", "Contudo", "Por outro lado".
- **Exemplificar:** "Por exemplo", "É o caso de".
- **Concluir:** "Portanto", "Dessa forma", "Assim".
`;

export interface TemaRedacao {
  id: string;
  titulo: string;
  proposta: string;
  pistas: string[];
}

export const TEMAS_REDACAO: TemaRedacao[] = [
  {
    id: 'ia-servico-publico',
    titulo: 'Inteligência artificial no serviço público',
    proposta: 'Os benefícios e os riscos do uso da inteligência artificial nos serviços públicos brasileiros.',
    pistas: ['Agilidade no atendimento e na análise de documentos.', 'Erros, falta de transparência e quem responde por eles.', 'O papel do servidor e a necessidade de capacitação.'],
  },
  {
    id: 'celular-criancas',
    titulo: 'Crianças, adolescentes e telas',
    proposta: 'O uso excessivo de celulares e redes sociais por crianças e adolescentes: de quem é a responsabilidade?',
    pistas: ['Família, escola, Estado e plataformas digitais.', 'Saúde mental, sono e aprendizagem.', 'Leis recentes de proteção de crianças na internet.'],
  },
  {
    id: 'golpes-digitais',
    titulo: 'Golpes digitais',
    proposta: 'O aumento dos golpes digitais no Brasil e os caminhos para proteger o cidadão.',
    pistas: ['Pix, falsos atendentes e mensagens com links.', 'Educação digital, especialmente de idosos.', 'Responsabilidade de bancos e empresas de tecnologia.'],
  },
  {
    id: 'jornada-trabalho',
    titulo: 'Jornada de trabalho e qualidade de vida',
    proposta: 'A discussão sobre o fim da escala 6x1 e os seus impactos para trabalhadores e empresas.',
    pistas: ['Descanso, saúde e convivência familiar.', 'Custos para as empresas e produtividade.', 'Experiências de redução de jornada.'],
  },
  {
    id: 'mobilidade-urbana',
    titulo: 'Mobilidade nas grandes cidades',
    proposta: 'Os desafios da mobilidade urbana nas grandes cidades brasileiras.',
    pistas: ['Tempo perdido no trânsito e qualidade de vida.', 'Transporte público, bicicletas e calçadas.', 'Poluição e planejamento urbano.'],
  },
  {
    id: 'eventos-climaticos',
    titulo: 'Eventos climáticos extremos',
    proposta: 'Como o Brasil pode se preparar melhor para enchentes, secas e ondas de calor cada vez mais frequentes?',
    pistas: ['Ocupação de áreas de risco.', 'Prevenção × resposta depois da tragédia.', 'Responsabilidade do poder público e de cada cidadão.'],
  },
  {
    id: 'violencia-mulher',
    titulo: 'Violência contra a mulher',
    proposta: 'Por que a violência contra a mulher persiste no Brasil, apesar das leis de proteção?',
    pistas: ['Lei Maria da Penha e medidas protetivas.', 'Subnotificação e dependência econômica.', 'Educação e mudança cultural.'],
  },
  {
    id: 'acesso-justica',
    titulo: 'Justiça digital',
    proposta: 'A digitalização dos processos judiciais amplia ou dificulta o acesso à Justiça?',
    pistas: ['Rapidez e economia.', 'Quem não tem internet ou não sabe usar.', 'Atendimento presencial e inclusão digital.'],
  },
  {
    id: 'desinformacao',
    titulo: 'Desinformação nas redes',
    proposta: 'Os efeitos da desinformação nas redes sociais sobre a vida em sociedade.',
    pistas: ['Saúde pública e eleições.', 'Responsabilidade das plataformas.', 'Checagem de fatos e educação midiática.'],
  },
  {
    id: 'envelhecimento',
    titulo: 'Envelhecimento da população',
    proposta: 'O envelhecimento da população brasileira e os desafios para o trabalho, a saúde e a previdência.',
    pistas: ['Mercado de trabalho para pessoas mais velhas.', 'Cuidado e saúde.', 'Previdência e convivência entre gerações.'],
  },
];

export const CHECKLIST_REDACAO = [
  'Respondi exatamente ao tema proposto',
  'A tese aparece clara já na introdução',
  'Tenho 2 argumentos, cada um em um parágrafo, com exemplo',
  'A conclusão retoma a tese e fecha o texto',
  'Usei conectivos para ligar frases e parágrafos',
  'Escrevi em 3ª pessoa, sem gírias nem abreviações',
  'Não copiei frases da coletânea',
  'Tenho entre 25 e 30 linhas',
  'Revisei concordância, crase, vírgulas e acentos',
];
