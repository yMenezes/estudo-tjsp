import { q, topico } from '../types';

const LBI = { label: 'Lei 13.146/2015 — Estatuto da Pessoa com Deficiência (Planalto)', url: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm' };

export const atualidades = [
  topico({
    id: 'at-fatos-2026',
    disciplina: 'atualidades',
    titulo: 'Fatos do 1º semestre de 2026',
    edital: 'Questões relacionadas a fatos políticos, econômicos, sociais e culturais, nacionais e internacionais, ocorridos no primeiro semestre de 2026, divulgados na mídia local e/ou nacional.',
    peso: 'alta',
    incidencia: { 2023: 4, 2024: 4, 2025: 3 },
    comoCai: 'São cerca de 3 questões. A VUNESP prefere grandes fatos de geopolítica e de economia brasileira. Em 2025 caíram: ataque de Israel ao Irã, isenção do IR até R$ 5 mil e a discussão do BRICS sobre o yuan. Em 2024: terremoto no Brasil, decisão do STF sobre licença da mãe não gestante, Anvisa e surto de mpox.',
    resumo: `
### Como estudar Atualidades

1. Use esta lista como **mapa** e complete cada tema com 1 ou 2 notícias (portais grandes ou resumos mensais de "atualidades para concurso").
2. Para cada fato, guarde **o quê, quem, quando (mês) e por quê**.
3. A VUNESP pergunta **causas e consequências**, não detalhes minúsculos.
4. Reserve **1 sessão curta por semana**; não vale a pena gastar mais, são só ~3 questões.

> **Atenção:** a lista abaixo foi montada a partir de resumos mensais publicados por sites de concursos. Confirme datas e números numa notícia antes de decorar.

### Brasil

| Mês | Tema | O essencial |
|---|---|---|
| Janeiro | **Reforma Tributária** | começa a transição para os novos tributos sobre consumo: **CBS** (federal) e **IBS** (estados e municípios); **Imposto Seletivo** sobre produtos nocivos |
| Janeiro | **Isenção do IR** | passa a valer a isenção do Imposto de Renda para quem ganha **até R$ 5 mil** por mês (aprovada em 2025) |
| Janeiro | **Caso Banco Master** | crise e investigações envolvendo o banco e seu controlador (**Daniel Vorcaro**), com impacto no **FGC** (Fundo Garantidor de Créditos); em março, delação premiada |
| Janeiro/Março | **ECA Digital** | lei que amplia a proteção de **crianças e adolescentes na internet**, com deveres para plataformas |
| Janeiro | Desemprego | taxa nas **mínimas da série histórica** |
| Fevereiro | **Caso Marielle Franco** | **STF** conclui o julgamento dos mandantes; condenação dos **irmãos Brazão** |
| Março | Bolsonaro | o ex-presidente obtém **prisão domiciliar temporária** por razões de saúde |
| Abril–Maio | **Fim da escala 6x1** | PEC para reduzir a jornada semanal: admissibilidade aprovada na **CCJ** (abril) e aprovação na **Câmara** (maio); segue para o Senado |
| Maio | **Atlas da Violência** | menor número de homicídios desde **2014** |
| Maio | EUA × facções | governo dos EUA classifica **PCC e CV** como organizações terroristas |
| Maio | **Lula e Trump** | encontro nos EUA, com pauta comercial |
| Junho | **Copa do Mundo** | primeira com **48 seleções**, em **EUA, Canadá e México** |
| Ano todo | **Eleições de outubro de 2026** | pré-campanhas e pesquisas marcam o semestre |

### Mundo

| Mês | Tema | O essencial |
|---|---|---|
| 3 de janeiro | **Venezuela** | operação dos **EUA captura Nicolás Maduro**; **Delcy Rodríguez** assume o governo |
| Janeiro | **Acordo Mercosul–União Europeia** | concluído depois de cerca de **25 anos** de negociação |
| Janeiro | Bulgária | adota o **euro** |
| Janeiro | Irã | protestos violentos por crise econômica e desvalorização da moeda |
| Fevereiro | Portugal | **António José Seguro** eleito presidente, derrotando André Ventura |
| Fevereiro | Olimpíadas de Inverno | em **Milão e Cortina d'Ampezzo** (Itália) |
| **28 de fevereiro** | **Guerra EUA/Israel × Irã** | ataques contra o Irã após a morte do aiatolá **Ali Khamenei**; Irã fecha o **Estreito de Ormuz** e o **petróleo dispara**; trégua em abril e acordo para reabrir Ormuz em junho, com mediação do **Paquistão** |
| Abril | **Artemis II** | primeiro voo tripulado ao redor da **Lua** desde 1972 (NASA) |
| Abril | **Emirados Árabes deixam a OPEP** | depois de 59 anos no cartel |
| 25 de abril | EUA | **atentado contra Donald Trump** em evento em Washington |
| Maio | **Ebola** | surto na **RD Congo e Uganda**; OMS declara **emergência de saúde pública de importância internacional** |
| Junho | América do Sul | **Keiko Fujimori** vence no **Peru**; **Abelardo de la Espriella** é eleito na **Colômbia** |
| Junho | G7 na França | **Lula** se reúne com **Zelensky** sobre a guerra na Ucrânia |
| Junho | Copa | primeira expulsão pelo **"Protocolo Vini Jr."** (antirracismo da FIFA) |

### Temas de fundo que ajudam em qualquer questão

- **Petróleo e Oriente Médio:** conflito no Irã → alta do petróleo → inflação e combustíveis.
- **Tecnologia e IA:** regulação de plataformas, proteção de crianças online, dados pessoais.
- **Clima:** El Niño confirmado em 2026; eventos extremos.
- **Saúde global:** Ebola, vírus Nipah (Índia), mpox.
`,
    links: [],
    questoes: [
      q('Em 1º de janeiro de 2026 começou, no Brasil, a fase de transição da Reforma Tributária sobre o consumo, que cria',
        ['o ICMS federal.', 'a CBS, de competência federal, e o IBS, de estados e municípios.', 'o imposto sobre grandes fortunas.', 'a CPMF.', 'um imposto único sobre a renda.'],
        'B', 'A reforma substitui gradualmente PIS, Cofins, IPI, ICMS e ISS por CBS (federal) e IBS (subnacional), além do Imposto Seletivo.'),
      q('Em 28 de fevereiro de 2026, o conflito no Oriente Médio entrou em nova fase com ataques dos EUA e de Israel ao Irã. Uma consequência econômica imediata foi',
        ['a queda do preço do petróleo.', 'a alta do preço do petróleo, após o Irã fechar o Estreito de Ormuz.', 'a adoção do euro pelo Irã.', 'o fim da OPEP.', 'a redução das exportações brasileiras de soja.'],
        'B', 'O Estreito de Ormuz é rota de grande parte do petróleo mundial; seu fechamento elevou fortemente os preços.'),
      q('Em janeiro de 2026, uma operação militar dos Estados Unidos resultou na captura do presidente de qual país?',
        ['Cuba.', 'Nicarágua.', 'Venezuela.', 'Irã.', 'Bolívia.'],
        'C', 'Nicolás Maduro foi capturado em 3 de janeiro; Delcy Rodríguez assumiu o governo venezuelano.'),
      q('A Copa do Mundo de 2026 teve como característica inédita',
        ['ser disputada só no Brasil.', 'reunir 48 seleções, em três países-sede: EUA, Canadá e México.', 'não ter a participação da Europa.', 'ser disputada em dois anos.', 'usar apenas árbitros sul-americanos.'],
        'B', 'Foi a primeira com 48 seleções e três sedes.'),
    ],
    flashcards: [
      ['CBS e IBS', 'Novos tributos da Reforma Tributária: CBS federal; IBS de estados e municípios (transição desde jan/2026).'],
      ['Isenção do IR em 2026', 'Para quem ganha até R$ 5 mil por mês.'],
      ['3 de janeiro de 2026', 'EUA capturam Nicolás Maduro (Venezuela).'],
      ['28 de fevereiro de 2026', 'EUA e Israel atacam o Irã; fechamento de Ormuz; petróleo em alta.'],
      ['Artemis II (abril/2026)', 'Primeiro voo tripulado ao redor da Lua desde 1972.'],
      ['Acordo Mercosul–UE', 'Concluído em janeiro de 2026, após cerca de 25 anos.'],
      ['Escala 6x1', 'PEC aprovada na Câmara em maio de 2026; segue para o Senado.'],
      ['Copa de 2026', '48 seleções; EUA, Canadá e México.'],
    ],
  }),

  topico({
    id: 'at-lbi',
    disciplina: 'atualidades',
    titulo: 'Estatuto da Pessoa com Deficiência (Lei 13.146/15)',
    edital: 'Lei nº 13.146/2015, arts. 1º a 13 e 34 a 38.',
    peso: 'altissima',
    incidencia: { 2023: 2, 2024: 2, 2025: 1 },
    comoCai: 'Caiu em todas as provas e é a parte de "Atualidades" que dá para garantir. Favoritos: conceito de pessoa com deficiência, capacidade civil plena (art. 6º), atendimento prioritário (art. 9º — caiu em 2023 e 2024), consentimento (art. 12), colocação competitiva no trabalho (art. 37).',
    resumo: `
### Base (arts. 1º e 2º)

- A lei assegura e promove, em **igualdade de condições**, os direitos e liberdades da pessoa com deficiência, visando à **inclusão social e cidadania**. Base: a **Convenção da ONU** sobre os Direitos das Pessoas com Deficiência (que tem status de **emenda constitucional**).
- **Pessoa com deficiência:** tem **impedimento de longo prazo** de natureza **física, mental, intelectual ou sensorial** que, **em interação com barreiras**, pode obstruir sua participação plena e efetiva na sociedade.
- **Avaliação** (quando necessária): **biopsicossocial**, por equipe **multiprofissional e interdisciplinar** (considera funções do corpo, fatores socioambientais, limitações e restrição de participação).
- **Cordão de girassóis** (art. 2º-A, de 2023): símbolo nacional de identificação de **deficiências ocultas**; uso **opcional**.

### Definições que caem (art. 3º)

- **Acessibilidade**, **desenho universal**, **tecnologia assistiva**, **adaptações razoáveis**.
- **Barreiras:** urbanísticas, arquitetônicas, nos transportes, nas comunicações e na informação, **atitudinais** e tecnológicas.
- **Pessoa com mobilidade reduzida:** dificuldade de movimentação, permanente ou **temporária** — inclui **idoso, gestante, lactante, pessoa com criança de colo e obeso**.
- **Atendente pessoal:** da família ou não, com ou sem remuneração, presta **cuidados básicos** (exclui técnicas de profissões regulamentadas).
- **Acompanhante:** acompanha a pessoa, podendo ou não ser atendente pessoal.

### Igualdade e não discriminação (arts. 4º a 8º)

- **Discriminação** inclui a **recusa de adaptações razoáveis** e de **tecnologias assistivas**.
- A pessoa com deficiência **não é obrigada** a usar benefícios de ação afirmativa.
- **Especialmente vulneráveis:** **criança, adolescente, mulher e idoso** com deficiência.
- **A deficiência NÃO afeta a plena capacidade civil** (art. 6º), inclusive para: **casar e ter união estável**; direitos sexuais e reprodutivos; decidir o número de filhos; **conservar a fertilidade** (**vedada esterilização compulsória**); convivência familiar; **guarda, tutela, curatela e adoção** (como adotante ou adotando).
- **Todos** têm o dever de comunicar violações (art. 7º). **Juízes e tribunais** que souberem de violações **remetem peças ao Ministério Público**.

### Atendimento prioritário (art. 9º)

Sobretudo para: proteção e socorro; atendimento em **todos** os serviços ao público; recursos humanos e tecnológicos; transporte acessível; informação acessível; **restituição de imposto de renda**; **tramitação processual** em que for parte ou interessada.
- **Estende-se ao acompanhante ou atendente pessoal**, **EXCETO** a restituição do IR e a tramitação processual.
- Nos serviços de **emergência**, a prioridade segue os **protocolos médicos**.

### Saúde e consentimento (arts. 10 a 13)

- Em **risco, emergência ou calamidade**, a pessoa com deficiência é considerada **vulnerável**.
- **Não pode ser obrigada** a intervenção clínica ou cirúrgica, tratamento ou **institucionalização forçada**.
- **Consentimento prévio, livre e esclarecido** é indispensável para **tratamento, procedimento, hospitalização e pesquisa**. Sob **curatela**, participa **no maior grau possível**.
- **Pesquisa** com pessoa sob tutela ou curatela: **excepcional**, com benefício direto e sem alternativa comparável.
- **Sem consentimento** só em **risco de morte e emergência** de saúde.

### Trabalho (arts. 34 a 38)

- Direito ao trabalho de **livre escolha**, em ambiente **acessível e inclusivo**, com **igual remuneração** por trabalho de igual valor.
- **Vedada** discriminação em recrutamento, seleção, contratação, **exames admissional e periódico**, permanência, ascensão — e **vedada a exigência de aptidão plena**.
- Acesso a cursos, planos de carreira, promoções e incentivos em igualdade.
- Habilitação e reabilitação profissional.
- **Colocação competitiva** (art. 37): em igualdade, nos termos da legislação trabalhista, com acessibilidade, **tecnologia assistiva** e **adaptação razoável**; pode ser por **trabalho com apoio**, com prioridade a quem tem **maior dificuldade de inserção**.
- A **entidade que organiza concursos** (como a VUNESP) é obrigada a cumprir a lei e as normas de acessibilidade (art. 38).
`,
    links: [LBI],
    questoes: [
      q('De acordo com o Estatuto da Pessoa com Deficiência, a deficiência',
        ['torna a pessoa relativamente incapaz.', 'não afeta a plena capacidade civil da pessoa, inclusive para casar-se e exercer o direito à adoção.', 'impede a pessoa de ser tutora ou curadora.', 'exige curatela em todos os casos.', 'impede o exercício de direitos reprodutivos.'],
        'B', 'Art. 6º.', 'Prova 2025, questão 50'),
      q('O atendimento prioritário previsto no art. 9º do Estatuto estende-se ao acompanhante ou atendente pessoal da pessoa com deficiência, EXCETO quanto',
        ['ao atendimento em instituições públicas.', 'à proteção e socorro.', 'ao recebimento de restituição de imposto de renda e à tramitação processual.', 'ao acesso a informações.', 'ao embarque em transporte coletivo.'],
        'C', 'Art. 9º, §1º.', 'Provas 2023 e 2024'),
      q('Para a realização de tratamento, procedimento, hospitalização e pesquisa científica, o Estatuto exige',
        ['autorização judicial em todos os casos.', 'consentimento prévio, livre e esclarecido da pessoa com deficiência.', 'apenas o consentimento da família.', 'parecer do Ministério Público.', 'nada: basta a indicação médica.'],
        'B', 'Art. 12. Sem consentimento, só em risco de morte e emergência de saúde (art. 13).', 'Prova 2024, questão 70'),
      q('Considera-se pessoa com mobilidade reduzida, segundo o Estatuto, entre outras,',
        ['apenas a pessoa com deficiência física permanente.', 'o idoso, a gestante, a lactante, a pessoa com criança de colo e o obeso.', 'somente o cadeirante.', 'qualquer pessoa acima de 50 anos.', 'apenas quem tem laudo médico.'],
        'B', 'Art. 3º, IX: dificuldade de movimentação permanente ou temporária.'),
      q('A colocação competitiva da pessoa com deficiência no trabalho',
        ['é proibida.', 'ocorre em igualdade de oportunidades, com acessibilidade, tecnologia assistiva e adaptação razoável, podendo se dar por trabalho com apoio.', 'exige aptidão plena.', 'só ocorre em empresas públicas.', 'dispensa a legislação trabalhista.'],
        'B', 'Art. 37.', 'Prova 2023, questão 70'),
      q('Segundo o Estatuto, a avaliação da deficiência, quando necessária, será',
        ['exclusivamente médica.', 'biopsicossocial, realizada por equipe multiprofissional e interdisciplinar.', 'feita por autodeclaração.', 'realizada pelo juiz.', 'feita pelo INSS em todos os casos.'],
        'B', 'Art. 2º, §1º.'),
    ],
    flashcards: [
      ['Pessoa com deficiência (art. 2º)', 'Impedimento de longo prazo (físico, mental, intelectual ou sensorial) que, com barreiras, obstrui a participação plena.'],
      ['Avaliação da deficiência', 'Biopsicossocial, equipe multiprofissional e interdisciplinar.'],
      ['Capacidade civil', 'Plena: casar, ter filhos, adotar, ser tutor/curador.'],
      ['Esterilização compulsória', 'Vedada.'],
      ['Prioridade que NÃO se estende ao acompanhante', 'Restituição de IR e tramitação processual.'],
      ['Mobilidade reduzida — exemplos', 'Idoso, gestante, lactante, pessoa com criança de colo, obeso.'],
      ['Tratamento sem consentimento', 'Só em risco de morte ou emergência de saúde.'],
      ['Exigência de aptidão plena no trabalho', 'Proibida.'],
      ['Juiz que souber de violação', 'Remete peças ao Ministério Público.'],
      ['Cordão de girassóis', 'Identifica deficiências ocultas; uso opcional.'],
    ],
  }),
];
