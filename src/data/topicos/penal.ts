import { q, topico } from '../types';

const CP = { label: 'Código Penal (Planalto)', url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm' };

export const penal = [
  topico({
    id: 'dp-fe-publica',
    disciplina: 'penal',
    titulo: 'Crimes contra a fé pública',
    edital: 'Código Penal, arts. 293 a 305; 307; 308 e 311-A.',
    peso: 'altissima',
    incidencia: { 2023: 2, 2024: 3, 2025: 2 },
    comoCai: 'Caiu em todas as provas. A VUNESP gosta de diferenciar falsidade MATERIAL (o documento é falsificado) de IDEOLÓGICA (o documento é verdadeiro, mas o conteúdo é falso), do uso de documento falso, da falsa identidade (crime subsidiário) e da fraude em concurso (311-A). Em 2025: supressão de carimbo (293, §2º) e falsa identidade (307).',
    resumo: `
### Mapa dos crimes

| Art. | Crime | O que é | Pena |
|---|---|---|---|
| 293 | Falsificação de papéis públicos | falsificar selo tributário, papel de crédito público, vale postal, guia de arrecadação, bilhete de transporte público | reclusão 2 a 8 anos + multa |
| 293 §2º | Supressão de sinal de inutilização | apagar o carimbo que inutilizou um papel legítimo para reutilizá-lo | reclusão 1 a 4 anos + multa |
| 294 | Petrechos de falsificação | fabricar, possuir ou guardar objeto **especialmente destinado** a falsificar os papéis do 293 | reclusão 1 a 3 anos + multa |
| 296 | Falsificação de selo ou sinal público | selo público, sinal de tabelião; uso indevido de logotipo/sigla de órgão público (§1º) | reclusão 2 a 6 anos + multa |
| 297 | Falsificação de **documento público** | falsificar ou alterar documento público | reclusão 2 a 6 anos + multa |
| 298 | Falsificação de **documento particular** | idem, documento particular (cartão de crédito/débito equipara-se) | reclusão 1 a 5 anos + multa |
| 299 | **Falsidade ideológica** | omitir declaração que devia constar ou inserir declaração falsa em documento **verdadeiro** | público: reclusão 1 a 5 + multa; particular: 1 a 3 + multa |
| 300 | Falso reconhecimento de firma | reconhecer como verdadeira firma/letra que não é, no exercício de função pública | público: 1 a 5; particular: 1 a 3 |
| 301 | Certidão ou atestado ideologicamente falso | atestar falsamente, em razão da função, fato que dê vantagem a alguém | detenção 2 meses a 1 ano |
| 302 | Falsidade de atestado médico | médico dá atestado falso | detenção 1 mês a 1 ano |
| 304 | **Uso de documento falso** | usar papel falso dos arts. 297 a 302 | **a mesma pena da falsificação** |
| 305 | Supressão de documento | destruir/ocultar documento verdadeiro de que não podia dispor | público: 2 a 6; particular: 1 a 5 |
| 307 | **Falsa identidade** | atribuir-se (ou a terceiro) identidade falsa para obter vantagem ou causar dano | detenção 3 meses a 1 ano, ou multa — **se não for elemento de crime mais grave** |
| 308 | Uso de documento de identidade alheio | usar como próprio passaporte, título de eleitor, RG alheio, ou ceder o próprio | detenção 4 meses a 2 anos + multa (também subsidiário) |
| 311-A | **Fraude em certame de interesse público** | usar ou divulgar indevidamente conteúdo sigiloso de concurso, avaliação, vestibular ou exame previsto em lei | reclusão 1 a 4 anos + multa |

### Material × ideológica (a pergunta mais comum)

- **Material (297/298):** a **forma** do documento é falsa — alguém fabricou ou alterou o papel. Ex.: adulterar a data de uma certidão.
- **Ideológica (299):** o documento é **autêntico**, mas a **ideia** escrita nele é falsa. Ex.: declarar renda falsa num formulário verdadeiro.

### Detalhes que a banca cobra

- **Documento público por equiparação (297, §2º):** documento de entidade paraestatal, título ao portador ou transmissível por endosso (cheque, nota promissória), ações de sociedade comercial, livros mercantis e **testamento particular**.
- **Funcionário público** que comete 293, 296, 297 ou 299 **prevalecendo-se do cargo**: pena aumentada de **1/6** (sexta parte).
- **311-A:**
  - Incorre nas mesmas penas quem **permite ou facilita** o acesso de pessoas não autorizadas às informações (§1º).
  - Se resulta **dano à administração pública**: reclusão 2 a 6 anos + multa (§2º).
  - Cometido por **funcionário público**: pena aumentada de **1/3** (§3º).
- **307 e 308** são **expressamente subsidiários**: só se aplicam se o fato não for crime mais grave.

> **Atenção:** o uso de documento falso (304) não tem pena própria — "pega emprestada" a pena da falsificação do documento usado.
`,
    links: [CP],
    questoes: [
      q('João, para obter um empréstimo, preenche um formulário verdadeiro do banco e declara renda muito superior à real. Em tese, João pratica',
        ['falsificação de documento particular (art. 298).', 'falsidade ideológica (art. 299).', 'uso de documento falso (art. 304).', 'falsa identidade (art. 307).', 'supressão de documento (art. 305).'],
        'B', 'O documento é autêntico; o conteúdo declarado é falso. É falsidade ideológica. Seria falsificação material se ele fabricasse ou alterasse o papel.', 'Prova 2024, questão 26'),
      q('Quanto ao crime de uso de documento falso (art. 304 do CP), é correto afirmar que',
        ['tem pena fixa de reclusão de 1 a 3 anos.', 'a pena é a cominada à falsificação ou à alteração do documento usado.', 'só se aplica a documento público.', 'exige que o agente tenha falsificado o documento.', 'é sempre punido com detenção.'],
        'B', 'O art. 304 manda aplicar "a pena cominada à falsificação ou à alteração". Não exige que o usuário seja o falsificador.'),
      q('Servidor público que, sem autorização, divulga o gabarito de concurso público antes da prova, causando dano à administração, responde por',
        ['violação de sigilo funcional, apenas.', 'fraude em certame de interesse público, na forma qualificada, com aumento de 1/3 por ser funcionário público.', 'falsidade ideológica.', 'prevaricação.', 'fraude processual.'],
        'B', 'Art. 311-A: dano à administração → reclusão de 2 a 6 anos (§2º); cometido por funcionário público → aumento de 1/3 (§3º).', 'Prova 2024, questão 27'),
      q('Abordado pela polícia, Pedro diz ser seu irmão para esconder que tem mandado de prisão contra si. Sobre o crime de falsa identidade (art. 307), é correto afirmar que',
        ['exige a apresentação de documento falso.', 'é crime expressamente subsidiário, aplicável se o fato não constitui elemento de crime mais grave.', 'tem pena de reclusão de 2 a 6 anos.', 'só se configura se houver prejuízo patrimonial.', 'não admite a modalidade de atribuir identidade falsa a terceiro.'],
        'B', 'O próprio art. 307 diz "se o fato não constitui elemento de crime mais grave". Não exige documento (basta atribuir-se identidade falsa) e a pena é detenção de 3 meses a 1 ano, ou multa.', 'Prova 2025, questão 18'),
      q('Equipara-se a documento público, para os fins do crime de falsificação de documento público (art. 297, §2º):',
        ['o contrato de aluguel.', 'o testamento particular.', 'o recibo de pagamento entre particulares.', 'a carta pessoal.', 'o cartão de crédito.'],
        'B', 'O §2º equipara: documento de entidade paraestatal, título ao portador ou transmissível por endosso, ações de sociedade comercial, livros mercantis e testamento particular. Cartão de crédito equipara-se a documento PARTICULAR (art. 298).'),
      q('Quem suprime, em selo destinado a controle tributário legítimo, o carimbo que indica sua inutilização, com o fim de torná-lo novamente utilizável, pratica',
        ['estelionato.', 'crime do art. 293, §2º, do CP.', 'petrechos de falsificação.', 'supressão de documento.', 'fato atípico.'],
        'B', 'O art. 293, §2º pune quem suprime carimbo ou sinal indicativo de inutilização em papéis legítimos, para reutilizá-los (reclusão de 1 a 4 anos e multa).', 'Prova 2025, questão 17'),
    ],
    flashcards: [
      ['Falsidade material × ideológica', 'Material: a forma do documento é falsa. Ideológica: documento verdadeiro com conteúdo falso.'],
      ['Pena do uso de documento falso (304)', 'A mesma da falsificação do documento usado.'],
      ['Equiparados a documento público (297 §2º)', 'Paraestatal, título ao portador/endosso, ações, livros mercantis, testamento particular.'],
      ['Cartão de crédito/débito', 'Equipara-se a documento PARTICULAR (298, parágrafo único).'],
      ['311-A — funcionário público', 'Aumenta a pena de 1/3.'],
      ['311-A — dano à administração', 'Reclusão de 2 a 6 anos e multa.'],
      ['Falsa identidade (307)', 'Detenção 3 meses a 1 ano, ou multa; subsidiária.'],
      ['Funcionário prevalecendo-se do cargo em 297/299', 'Aumenta de 1/6 (sexta parte).'],
      ['Falsidade ideológica — penas', 'Doc. público: reclusão 1 a 5 + multa. Particular: 1 a 3 + multa.'],
    ],
  }),

  topico({
    id: 'dp-funcionario',
    disciplina: 'penal',
    titulo: 'Crimes praticados por funcionário público',
    edital: 'Código Penal, arts. 312 a 317 e 319 a 327.',
    peso: 'altissima',
    incidencia: { 2023: 1, 2024: 1, 2025: 2 },
    comoCai: 'Peculato é o "carro-chefe". Também caem muito: concussão × corrupção passiva × excesso de exação, inserção de dados falsos em sistema (313-A, em 2025), condescendência criminosa (320, em 2025), prevaricação e o conceito de funcionário público (327).',
    resumo: `
### Quem é funcionário público para o Direito Penal (art. 327)

Quem exerce **cargo, emprego ou função pública**, **ainda que transitoriamente ou sem remuneração** (ex.: mesário, jurado, estagiário).
- **Equiparado (§1º):** quem trabalha em **entidade paraestatal** e quem trabalha para **empresa contratada ou conveniada** para executar atividade típica da Administração.
- **Aumento de 1/3 (§2º):** se o autor ocupa **cargo em comissão** ou **função de direção ou assessoramento**.

### Os crimes, lado a lado

| Art. | Crime | Verbo-chave | Pena |
|---|---|---|---|
| 312 | **Peculato** | **apropriar-se** ou **desviar** bem que tem a posse em razão do cargo | reclusão 2 a 12 + multa |
| 312 §1º | Peculato-furto | **subtrair** (sem ter a posse), valendo-se da facilidade do cargo | igual |
| 312 §2º | **Peculato culposo** | concorrer **culposamente** para o crime de outro | detenção 3 meses a 1 ano |
| 313 | Peculato mediante erro de outrem | apropriar-se do que recebeu **por erro** de alguém | reclusão 1 a 4 + multa |
| 313-A | **Inserção de dados falsos em sistema** | funcionário **autorizado** insere/facilita dados falsos, altera ou exclui dados corretos para obter vantagem ou causar dano | reclusão 2 a 12 + multa |
| 313-B | Modificação não autorizada de sistema | alterar sistema/programa sem autorização | detenção 3 meses a 2 anos + multa |
| 314 | Extravio, sonegação ou inutilização de livro/documento | de que tem a guarda em razão do cargo | reclusão 1 a 4 |
| 315 | Emprego irregular de verbas | dar aplicação diversa da prevista em lei | detenção 1 a 3 meses, ou multa |
| 316 | **Concussão** | **exigir** vantagem indevida em razão da função | reclusão 2 a 12 + multa |
| 316 §1º | **Excesso de exação** | exigir **tributo** que sabe indevido, ou cobrar o devido por meio **vexatório** | reclusão 3 a 8 + multa |
| 317 | **Corrupção passiva** | **solicitar, receber** ou **aceitar promessa** de vantagem indevida | reclusão 2 a 12 + multa |
| 317 §2º | Corrupção passiva privilegiada | pratica/retarda ato **cedendo a pedido ou influência** de outrem (sem vantagem) | detenção 3 meses a 1 ano, ou multa |
| 319 | **Prevaricação** | retardar/deixar de praticar ato de ofício para satisfazer **interesse ou sentimento pessoal** | detenção 3 meses a 1 ano + multa |
| 319-A | Celular no presídio | diretor/agente deixa de vedar acesso do preso a celular | detenção 3 meses a 1 ano |
| 320 | **Condescendência criminosa** | deixar, **por indulgência**, de responsabilizar subordinado ou de comunicar o fato | detenção 15 dias a 1 mês, ou multa |
| 321 | Advocacia administrativa | **patrocinar** interesse privado perante a Administração, valendo-se do cargo | detenção 1 a 3 meses, ou multa (interesse ilegítimo: 3 meses a 1 ano + multa) |
| 322 | Violência arbitrária | praticar violência no exercício da função | detenção 6 meses a 3 anos + pena da violência |
| 323 | Abandono de função | abandonar cargo fora dos casos legais | detenção 15 dias a 1 mês, ou multa (prejuízo público: 3 meses a 1 ano; faixa de fronteira: 1 a 3 anos) |
| 324 | Exercício ilegalmente antecipado ou prolongado | começar antes da posse/requisitos ou continuar depois de exonerado, removido, suspenso | detenção 15 dias a 1 mês, ou multa |
| 325 | Violação de sigilo funcional | revelar fato sigiloso que conhece em razão do cargo; emprestar senha a não autorizado (§1º) | detenção 6 meses a 2 anos, ou multa (com dano: reclusão 2 a 6) |

### Peculato culposo — regra da reparação (312, §3º)

- Reparou o dano **antes** da sentença irrecorrível → **extingue a punibilidade**.
- Reparou **depois** → **reduz de metade** a pena.
- Só vale para o peculato **culposo**.

### Como não confundir

- **Exigir** (impor, ameaçar) → concussão.
- **Solicitar / receber / aceitar promessa** → corrupção passiva.
- **Particular que oferece** → corrupção **ativa** (art. 333).
- Corrupção passiva **aumenta 1/3** se o funcionário, por causa da vantagem, retarda/deixa de praticar ato ou o pratica infringindo dever (§1º).
- **Prevaricação**: motivo é **interesse ou sentimento pessoal** (amizade, preguiça, vingança) — não há vantagem paga.
`,
    links: [CP],
    questoes: [
      q('Escrevente que recebe, em razão do cargo, valores de custas e os usa para pagar contas pessoais pratica',
        ['peculato-apropriação ou desvio (art. 312, caput).', 'peculato-furto.', 'peculato mediante erro de outrem.', 'concussão.', 'emprego irregular de verbas públicas.'],
        'A', 'Ele tinha a posse dos valores em razão do cargo e se apropriou/desviou: peculato próprio (312, caput). Peculato-furto exige que NÃO tenha a posse.'),
      q('No peculato culposo, a reparação do dano',
        ['é irrelevante para a pena.', 'se anterior à sentença irrecorrível, extingue a punibilidade; se posterior, reduz de metade a pena imposta.', 'sempre extingue a punibilidade, a qualquer tempo.', 'reduz a pena de 1/3 a 2/3.', 'só é admitida antes do recebimento da denúncia.'],
        'B', 'Art. 312, §3º. Regra exclusiva do peculato culposo.'),
      q('Funcionário autorizado que altera indevidamente dados corretos no sistema informatizado do Tribunal para beneficiar um conhecido pratica',
        ['modificação não autorizada de sistema (art. 313-B).', 'inserção de dados falsos em sistema de informações (art. 313-A).', 'falsidade ideológica (art. 299).', 'violação de sigilo funcional (art. 325).', 'prevaricação (art. 319).'],
        'B', 'O 313-A pune o funcionário AUTORIZADO que insere dados falsos ou altera/exclui indevidamente dados corretos, para obter vantagem ou causar dano. É crime formal (não precisa obter a vantagem). O 313-B é alterar o próprio sistema/programa sem autorização.', 'Prova 2025, questão 19'),
      q('Chefe de seção que, por indulgência, deixa de responsabilizar subordinado que cometeu infração no exercício do cargo pratica',
        ['prevaricação.', 'condescendência criminosa.', 'advocacia administrativa.', 'corrupção passiva privilegiada.', 'fato atípico.'],
        'B', 'Art. 320: detenção de 15 dias a 1 mês, ou multa. Também se aplica a quem, sem competência para punir, não leva o fato à autoridade competente.', 'Prova 2025, questão 20'),
      q('Fiscal que exige de contribuinte tributo que sabe indevido pratica',
        ['concussão, na forma do caput do art. 316.', 'excesso de exação (art. 316, §1º).', 'corrupção passiva.', 'peculato.', 'extorsão.'],
        'B', 'Exigir tributo ou contribuição que sabe ou deveria saber indevido, ou cobrar o devido por meio vexatório, é excesso de exação: reclusão de 3 a 8 anos e multa.', 'Prova 2024, questão 28'),
      q('Para fins penais, considera-se funcionário público',
        ['somente o servidor concursado e estável.', 'quem exerce cargo, emprego ou função pública, ainda que transitoriamente ou sem remuneração.', 'apenas quem recebe remuneração dos cofres públicos.', 'apenas o ocupante de cargo em comissão.', 'qualquer pessoa que preste serviço a particulares.'],
        'B', 'Art. 327. Mesários e jurados, por exemplo, são funcionários públicos para fins penais.'),
      q('Servidor que deixa de cumprir ato de ofício por pura antipatia pela parte comete',
        ['corrupção passiva.', 'concussão.', 'prevaricação.', 'condescendência criminosa.', 'advocacia administrativa.'],
        'C', 'Prevaricação (319): retardar ou deixar de praticar ato de ofício para satisfazer interesse ou sentimento pessoal.'),
    ],
    flashcards: [
      ['Peculato (312) — pena', 'Reclusão de 2 a 12 anos e multa.'],
      ['Peculato-furto', 'Não tem a posse, mas subtrai valendo-se da facilidade do cargo.'],
      ['Peculato culposo — reparação', 'Antes da sentença irrecorrível: extingue. Depois: reduz de metade.'],
      ['Concussão × corrupção passiva', 'Concussão = EXIGIR. Corrupção passiva = SOLICITAR, RECEBER ou ACEITAR promessa.'],
      ['Excesso de exação', 'Exigir tributo indevido ou cobrar o devido de modo vexatório. Reclusão 3 a 8.'],
      ['Prevaricação', 'Retardar/omitir ato por interesse ou sentimento pessoal.'],
      ['Condescendência criminosa', 'Não responsabilizar subordinado por indulgência. Detenção 15 dias a 1 mês, ou multa.'],
      ['313-A', 'Funcionário AUTORIZADO insere dados falsos ou altera/exclui dados corretos. Reclusão 2 a 12.'],
      ['Art. 327, §2º', 'Cargo em comissão ou função de direção/assessoramento: +1/3.'],
      ['Corrupção passiva privilegiada', 'Cede a pedido ou influência, sem vantagem. Detenção 3 meses a 1 ano.'],
    ],
  }),

  topico({
    id: 'dp-particular',
    disciplina: 'penal',
    titulo: 'Crimes praticados por particular contra a Administração',
    edital: 'Código Penal, arts. 328 a 333; 336 e 337.',
    peso: 'media',
    incidencia: { 2023: 1, 2024: 1, 2025: 0 },
    comoCai: 'Diferença entre resistência, desobediência e desacato; corrupção ativa; tráfico de influência; e inutilização de edital ou sinal (art. 336), que caiu em 2023 e 2024.',
    resumo: `
| Art. | Crime | Conduta | Pena |
|---|---|---|---|
| 328 | Usurpação de função pública | exercer função pública sem ser funcionário | detenção 3 meses a 2 anos + multa (com vantagem: reclusão 2 a 5) |
| 329 | **Resistência** | opor-se a ato **legal** com **violência ou ameaça** ao funcionário | detenção 2 meses a 2 anos (se o ato não se executa: reclusão 1 a 3) |
| 330 | **Desobediência** | desobedecer a ordem legal de funcionário (sem violência) | detenção 15 dias a 6 meses + multa |
| 331 | **Desacato** | ofender/humilhar funcionário no exercício da função ou em razão dela | detenção 6 meses a 2 anos, ou multa |
| 332 | Tráfico de influência | pedir vantagem **a pretexto de influir** em ato de funcionário | reclusão 2 a 5 + multa (aumenta da **metade** se diz que parte vai para o funcionário) |
| 333 | **Corrupção ativa** | **oferecer ou prometer** vantagem a funcionário para praticar, omitir ou retardar ato | reclusão 2 a 12 + multa (aumenta **1/3** se o funcionário de fato retarda/omite ou pratica com infração de dever) |
| 336 | **Inutilização de edital ou de sinal** | rasgar, inutilizar ou sujar edital afixado por ordem de funcionário; violar selo ou sinal (lacre) | detenção 1 mês a 1 ano, ou multa |
| 337 | Subtração ou inutilização de livro ou documento | subtrair/inutilizar livro oficial, processo ou documento confiado a funcionário | reclusão 2 a 5 (se não for crime mais grave) |

### Resistência × desobediência × desacato

- **Resistência:** tem **violência ou ameaça** para impedir o ato.
- **Desobediência:** só **não obedece** (sem violência).
- **Desacato:** **ofende** o funcionário (palavras, gestos), na presença dele.

### Corrupção ativa × passiva

- **Ativa (333):** o **particular oferece ou promete**.
- **Passiva (317):** o **funcionário solicita, recebe ou aceita**.
- Uma pode existir sem a outra: se o particular oferece e o funcionário recusa, só há corrupção ativa.

> **Atenção:** "dar" a vantagem depois de o funcionário pedir **não** é corrupção ativa (os verbos do 333 são só oferecer e prometer).
`,
    links: [CP],
    questoes: [
      q('Durante cumprimento de mandado de penhora, o executado empurra o oficial de justiça para impedir o ato, que acaba não sendo realizado. Ele responde por',
        ['desobediência.', 'desacato.', 'resistência qualificada (art. 329, §1º).', 'usurpação de função pública.', 'coação no curso do processo.'],
        'C', 'Violência para impedir ato legal = resistência. Como o ato não se executou, incide o §1º: reclusão de 1 a 3 anos.'),
      q('Quem rasga edital afixado no fórum por ordem do juiz comete',
        ['dano simples.', 'inutilização de edital ou de sinal (art. 336).', 'supressão de documento.', 'desobediência.', 'fato atípico.'],
        'B', 'Art. 336: rasgar, inutilizar ou conspurcar edital afixado por ordem de funcionário público. Detenção de 1 mês a 1 ano, ou multa.', 'Provas 2023 e 2024'),
      q('Advogado oferece dinheiro a escrevente para que um processo "ande mais rápido". O escrevente recusa. Em tese,',
        ['ninguém comete crime, pois a vantagem não foi entregue.', 'o advogado comete corrupção ativa.', 'ambos cometem corrupção passiva.', 'o advogado comete tráfico de influência.', 'o escrevente comete prevaricação.'],
        'B', 'Corrupção ativa se consuma com a simples oferta ou promessa (crime formal). A recusa do funcionário não afasta o crime do particular.'),
      q('Pessoa que pede dinheiro a um réu dizendo que conhece o escrevente e vai "dar um jeito" no processo, insinuando que parte do valor é para o servidor, pratica',
        ['corrupção ativa.', 'tráfico de influência com pena aumentada da metade.', 'estelionato.', 'exploração de prestígio com pena aumentada de 1/3.', 'concussão.'],
        'B', 'Pedir vantagem a pretexto de influir em ato de funcionário público é tráfico de influência (332). Se alega que a vantagem também se destina ao funcionário, aumenta da metade. Atenção: se o pretexto fosse influir em JUIZ, jurado, promotor ou funcionário DE JUSTIÇA, seria exploração de prestígio (357).'),
    ],
    flashcards: [
      ['Resistência', 'Oposição a ato legal com violência ou ameaça.'],
      ['Desobediência', 'Não cumprir ordem legal, sem violência. Detenção 15 dias a 6 meses + multa.'],
      ['Desacato', 'Ofender funcionário no exercício da função ou em razão dela.'],
      ['Corrupção ativa — verbos', 'Oferecer ou prometer (o particular).'],
      ['Tráfico de influência — aumento', 'Metade, se diz que a vantagem também vai para o funcionário.'],
      ['Art. 336', 'Rasgar/inutilizar edital ou violar selo/lacre: detenção 1 mês a 1 ano, ou multa.'],
    ],
  }),

  topico({
    id: 'dp-adm-justica',
    disciplina: 'penal',
    titulo: 'Crimes contra a administração da Justiça',
    edital: 'Código Penal, arts. 339 a 347; 357 e 359.',
    peso: 'alta',
    incidencia: { 2023: 2, 2024: 1, 2025: 0 },
    comoCai: 'Denunciação caluniosa × comunicação falsa de crime × autoacusação falsa; falso testemunho e a retratação; fraude processual (pena em dobro se for para processo penal); exploração de prestígio; desobediência a decisão judicial (359).',
    resumo: `
| Art. | Crime | Conduta | Pena |
|---|---|---|---|
| 339 | **Denunciação caluniosa** | dar causa a inquérito, processo, PAD, inquérito civil ou ação de improbidade contra alguém, imputando crime, infração ético-disciplinar ou ato ímprobo **de que o sabe inocente** | reclusão 2 a 8 + multa (+1/6 se usa anonimato ou nome falso; −metade se imputa contravenção) |
| 340 | Comunicação falsa de crime | comunicar à autoridade crime que **não ocorreu** (sem acusar alguém determinado) | detenção 1 a 6 meses, ou multa |
| 341 | Autoacusação falsa | acusar-se de crime inexistente ou praticado por outro | detenção 3 meses a 2 anos, ou multa |
| 342 | **Falso testemunho ou falsa perícia** | testemunha, perito, contador, tradutor ou intérprete mente, nega ou cala a verdade | reclusão 2 a 4 + multa (+1/6 a 1/3 se por suborno ou para processo penal/processo civil com ente público) |
| 343 | Corrupção de testemunha/perito | dar, oferecer ou prometer vantagem para mentir | reclusão 3 a 4 + multa |
| 344 | Coação no curso do processo | violência ou grave ameaça contra quem atua no processo | reclusão 1 a 4 + multa + pena da violência (+1/3 até metade se o processo é de crime contra a dignidade sexual) |
| 345 | Exercício arbitrário das próprias razões | "fazer justiça com as próprias mãos" | detenção 15 dias a 1 mês, ou multa (sem violência: só por **queixa**) |
| 346 | Subtração de coisa própria em poder de terceiro | tirar/destruir coisa própria que está com terceiro por ordem judicial ou contrato | detenção 6 meses a 2 anos + multa |
| 347 | **Fraude processual** | inovar artificiosamente o estado de lugar, coisa ou pessoa para enganar juiz ou perito (processo civil ou administrativo) | detenção 3 meses a 2 anos + multa — **em dobro** se for para processo penal, ainda que não iniciado |
| 357 | **Exploração de prestígio** | pedir/receber vantagem a pretexto de influir em **juiz, jurado, promotor, funcionário de justiça, perito, tradutor, intérprete ou testemunha** | reclusão 1 a 5 + multa (+1/3 se diz que o dinheiro também vai para eles) |
| 359 | Desobediência a decisão judicial sobre perda ou suspensão de direito | exercer função, atividade ou direito de que foi suspenso ou privado por decisão judicial | detenção 3 meses a 2 anos, ou multa |

### Diferenças-chave

- **Denunciação caluniosa:** acusa **pessoa determinada** e provoca investigação/processo.
- **Comunicação falsa:** comunica crime que **não existiu**, sem apontar culpado.
- **Autoacusação falsa:** acusa **a si mesmo**.

### Falso testemunho — retratação (342, §2º)

O fato **deixa de ser punível** se, **antes da sentença** no processo em que ocorreu o ilícito, o agente se retrata ou declara a verdade.

### Tráfico de influência × exploração de prestígio

- **Exploração de prestígio (357):** pretexto de influir em pessoas **da Justiça** (juiz, jurado, MP, funcionário de justiça, perito, testemunha…).
- **Tráfico de influência (332):** pretexto de influir em **qualquer outro funcionário público**.
`,
    links: [CP],
    questoes: [
      q('Maria registra ocorrência dizendo que seu carro foi roubado, sabendo que isso não aconteceu, para receber o seguro, sem apontar suspeito. Quanto ao crime contra a administração da Justiça, ela pratica',
        ['denunciação caluniosa.', 'comunicação falsa de crime.', 'autoacusação falsa.', 'falso testemunho.', 'fraude processual.'],
        'B', 'Comunicou crime que não ocorreu, sem imputá-lo a alguém determinado (art. 340). Se acusasse pessoa determinada e desse causa a investigação, seria denunciação caluniosa.'),
      q('No crime de falso testemunho, o fato deixa de ser punível se o agente se retrata ou declara a verdade',
        ['a qualquer tempo, mesmo após o trânsito em julgado.', 'antes da sentença no processo em que ocorreu o ilícito.', 'até o recebimento da denúncia contra ele.', 'somente durante o inquérito policial.', 'nunca: a retratação apenas reduz a pena.'],
        'B', 'Art. 342, §2º.'),
      q('Após um acidente, antes de a polícia chegar, o motorista altera a posição do veículo para induzir o perito a erro, visando processo penal futuro. Pratica',
        ['fraude processual, com pena aplicada em dobro.', 'fraude processual simples.', 'falsa perícia.', 'favorecimento pessoal.', 'fato atípico, pois não havia processo.'],
        'A', 'Art. 347, parágrafo único: se a inovação se destina a produzir efeito em processo penal, ainda que não iniciado, as penas aplicam-se em dobro.', 'Prova 2024, questão 30'),
      q('Condenado por sentença à pena de proibição do exercício de sua profissão, o réu continua atendendo clientes normalmente durante o período da proibição. Em tese, comete o crime de',
        ['desobediência (art. 330).', 'desobediência a decisão judicial sobre perda ou suspensão de direito (art. 359).', 'resistência.', 'fraude processual.', 'exercício arbitrário das próprias razões.'],
        'B', 'Art. 359: exercer função, atividade, direito, autoridade ou múnus de que foi suspenso ou privado por decisão judicial. Detenção de 3 meses a 2 anos, ou multa.', 'Prova 2023, questão 30'),
      q('Quem solicita dinheiro a uma parte a pretexto de influir na decisão de um jurado pratica',
        ['tráfico de influência.', 'exploração de prestígio.', 'corrupção ativa.', 'coação no curso do processo.', 'denunciação caluniosa.'],
        'B', 'Pretexto de influir em juiz, jurado, MP, funcionário de justiça, perito, tradutor, intérprete ou testemunha = exploração de prestígio (357).'),
    ],
    flashcards: [
      ['Denunciação caluniosa (339)', 'Dá causa a investigação/processo contra alguém que sabe inocente. Reclusão 2 a 8 + multa.'],
      ['Comunicação falsa de crime (340)', 'Comunica crime inexistente, sem acusar alguém.'],
      ['Falso testemunho — retratação', 'Antes da sentença no processo onde mentiu: deixa de ser punível.'],
      ['Fraude processual — processo penal', 'Pena em dobro, mesmo que o processo não tenha começado.'],
      ['Exploração de prestígio (357)', 'Pretexto de influir em juiz, jurado, MP, funcionário de justiça, perito, testemunha.'],
      ['Exercício arbitrário das próprias razões sem violência', 'Só se procede mediante queixa.'],
    ],
  }),
];
