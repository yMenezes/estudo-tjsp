import { q, topico } from '../types';

const E = { label: 'Lei 10.261/68 — Estatuto (ALESP, texto compilado)', url: 'https://www.al.sp.gov.br/repositorio/legislacao/lei/1968/lei-10261-28.10.1968.html' };
const LIA = { label: 'Lei 8.429/92 — Improbidade (Planalto)', url: 'https://www.planalto.gov.br/ccivil_03/leis/l8429.htm' };

const AVISO_TEXTO = '\n\n> **Como ler o texto oficial:** no site da ALESP, quando um artigo aparece duas vezes, a versão marcada com **(NR)** e que vem por último é a que vale hoje. As outras foram substituídas.\n';

export const administrativo = [
  topico({
    id: 'da-estatuto-provimento',
    disciplina: 'administrativo',
    titulo: 'Estatuto paulista: provimento, posse, exercício, afastamentos e vacância',
    edital: 'Lei 10.261/68, arts. 1º a 86 e 171 a 175.',
    peso: 'alta',
    incidencia: { 2023: 0, 2024: 0, 2025: 2 },
    comoCai: 'Os arts. 1º a 86 e 171 a 175 entraram no edital em 2025 e já caíram: posse de servidor aprovado e afastamento de servidor atleta (art. 75). Números: posse em 30 dias (+30), exercício em 30 dias (+30), trânsito de 8 dias, reversão até 58 anos, readmissão após 5 anos (demissão a bem do serviço público).',
    resumo: `
### Conceitos (arts. 3º a 10)

- **Funcionário público:** pessoa legalmente investida em **cargo público**.
- **Cargo:** conjunto de atribuições e responsabilidades. Cargos são **isolados ou de carreira**.
- **Classe:** cargos da mesma denominação. **Carreira:** classes da mesma natureza, escalonadas. **Quadro:** conjunto de carreiras e cargos isolados.
- É **vedado** dar ao funcionário serviços diferentes dos do cargo, **exceto** chefia, direção e comissões legais.

### Formas de provimento (art. 11)

**Nomeação, transferência, reintegração, acesso, reversão, aproveitamento e readmissão.**
Sem candidato aprovado, o cargo pode ser ocupado pelo regime trabalhista por **até 2 anos**, vedada a recondução (art. 12).

| Forma | O que é | Detalhe |
|---|---|---|
| **Nomeação** | em caráter vitalício, em comissão ou efetivo | efetivo exige **concurso**; provas de **0 a 100** e títulos até **50** pontos; segue a **ordem de classificação** |
| **Transferência** | de um cargo efetivo para outro | a pedido ou de ofício; por permuta a pedido de ambos |
| **Reintegração** | volta por **decisão judicial transitada em julgado**, com **ressarcimento** | decreto em até **30 dias** do trânsito; se o cargo estiver ocupado, o ocupante é exonerado ou reconduzido, sem indenização |
| **Acesso** | elevação a cargo de maior responsabilidade | interstício de **3 anos** |
| **Reversão** | **aposentado** volta ao serviço | de ofício, quando cessa a invalidez; **a pedido, não pode ter mais de 58 anos**; exige inspeção médica (nova inspeção após **90 dias**) |
| **Aproveitamento** | volta do funcionário **em disponibilidade** | cargo equivalente, nunca de padrão superior |
| **Readmissão** | volta do **demitido ou exonerado**, **sem ressarcimento** | se demitido a bem do serviço público, só após **5 anos** |
| **Readaptação** | cargo mais compatível com a capacidade | depende de **inspeção médica**; sem diminuir nem aumentar vencimentos |

- **Substituição** (arts. 23 e 24): no impedimento de chefe; o substituto recebe o padrão e as vantagens do substituído.
- **Remoção** (art. 43): entre repartições da mesma Secretaria ou órgãos da mesma repartição, a pedido ou de ofício. **Não pode** haver remoção/transferência de ofício para fora da localidade de residência **6 meses antes até 3 meses depois das eleições** (art. 45).

### Posse (arts. 46 a 55)

- Ato que **investe** o cidadão no cargo, por **termo** em que promete cumprir os deveres.
- **Requisitos (art. 47):** ser **brasileiro**; **18 anos**; obrigações **militares** em dia; **direitos políticos**; **boa conduta**; **boa saúde** (inspeção oficial — para cargo em comissão basta atestado de saúde ocupacional); **aptidão**; condições especiais do cargo. Deficiência estacionária que não impeça o desempenho **não impede** a posse.
- Pode ser por **procuração** (ausente do Estado, em comissão do Governo ou casos especiais).
- A autoridade que dá posse **verifica os requisitos**, sob pena de responsabilidade.
- **Prazo (art. 52):** **30 dias** da publicação do ato, **prorrogável por mais 30** a pedido. Em férias/licença, conta da volta. **Sem posse no prazo → ato de provimento sem efeito.**
- Suspensão do prazo para perícia médica: **até 120 dias**; recurso contra decisão médica: **30 dias** (interposto em até **5 dias**).

### Exercício (arts. 57 a 65)

- Ato pelo qual o funcionário **assume** as atribuições. Quem dá exercício é o **chefe da repartição** onde for lotado.
- **Prazo (art. 60):** **30 dias** da **posse** (ou da publicação, na remoção), **prorrogável por 30**. **Não entrou em exercício → exonerado.**
- **Trânsito** por mudança de sede: até **8 dias** (art. 61).

### Afastamentos que caem

- **Preso** (flagrante, preventiva, temporária) ou **pronunciado** → afastado **com prejuízo da remuneração** até condenação ou absolvição definitiva (art. 70).
- **Mandato federal ou estadual** → afastado, **com prejuízo** do vencimento (art. 72).
- **Prefeito ou vereador remunerado** → afastado, **pode optar** pela remuneração (art. 73).
- **Vereança não remunerada** → afasta-se só nos dias de sessão que coincidirem com o expediente, **sem prejuízo**; é **vedada remoção/transferência** durante o mandato (art. 74).
- **Competições desportivas** (art. 75), com autorização do Governador e prazo certo:
  - representando o **Brasil ou o Estado** em competição **oficial** → **sem prejuízo** do vencimento;
  - **outros casos** → **com prejuízo**.
- Organismo internacional → com prejuízo (art. 68-A).

### Tempo de serviço (arts. 76 a 85)

- Apurado **em dias**; ano = **365 dias**.
- **Efetivo exercício (art. 78)**, entre outros: **férias**; **casamento (8 dias)**; falecimento de cônjuge, filhos, pais, irmãos (**8 dias**); de avós, netos, sogros, padrasto ou madrasta (**2 dias**); serviços obrigatórios por lei; acidente em serviço; licença à gestante; **licença-prêmio**; licença-paternidade; doação de órgãos; adoção.
- **Tempo de serviço gratuito não conta** para nada (art. 85).

### Vacância (art. 86)

**Exoneração, demissão, transferência, acesso, aposentadoria e falecimento.**
- **Exoneração:** a pedido; de ofício para **cargo em comissão**; quando **não entra em exercício** no prazo.
- **Demissão:** é **penalidade**.

### Acumulação (arts. 171 a 175)

- Vedada, **exceto**: juiz + professor; 2 de professor; professor + técnico ou científico; 2 cargos privativos de médico — sempre com **correlação de matérias e compatibilidade de horários**.
- Efetivo nomeado para **cargo em comissão** perde o vencimento do efetivo, **salvo se optar** por ele (art. 172).
- **Acumulação ilegal** apurada em processo: **demitido de todos os cargos** e devolve o que recebeu. **Com boa-fé**, fica no cargo que exerce **há mais tempo**. Sem boa-fé, fica **inabilitado por 5 anos**.
- **Qualquer cidadão** pode denunciar acumulação ilegal.
${AVISO_TEXTO}`,
    links: [E],
    questoes: [
      q('Nos termos da Lei 10.261/68, a posse deverá verificar-se no prazo de',
        ['15 dias da nomeação, improrrogável.', '30 dias da publicação do ato de provimento, prorrogável por mais 30 dias a requerimento do interessado.', '60 dias da publicação, improrrogável.', '30 dias da homologação do concurso.', '10 dias úteis da publicação.'],
        'B', 'Art. 52 e §1º. Sem posse no prazo, o ato de provimento fica sem efeito (§3º).', 'Prova 2025, questão 37'),
      q('O funcionário que, empossado, não entrar em exercício dentro do prazo legal',
        ['terá o ato de nomeação tornado sem efeito.', 'será exonerado.', 'será demitido.', 'será posto em disponibilidade.', 'perderá apenas os vencimentos do período.'],
        'B', 'Art. 60, §4º. Atenção à diferença: quem não toma posse tem o ATO tornado sem efeito; quem toma posse e não entra em exercício é EXONERADO.'),
      q('Servidor estadual, atleta, é convocado para representar o Brasil em competição desportiva oficial. Com autorização do Governador, será afastado',
        ['sem prejuízo do vencimento ou remuneração, por prazo certo.', 'com prejuízo do vencimento.', 'por prazo indeterminado, sem prejuízo.', 'somente se usar férias.', 'mediante licença sem vencimentos de 2 anos.'],
        'A', 'Art. 75, §2º, I. Nos demais casos (competições não oficiais ou sem representar o País/Estado), o afastamento é com prejuízo (inciso II).', 'Prova 2025, questão 36'),
      q('A readmissão do ex-funcionário demitido a bem do serviço público',
        ['é proibida.', 'só pode ser decretada após 5 anos do ato demissório, precedida de reexame do processo administrativo.', 'pode ocorrer a qualquer tempo, com ressarcimento.', 'depende apenas de novo concurso.', 'ocorre automaticamente após 2 anos.'],
        'B', 'Art. 39, §§1º e 2º. A readmissão não dá direito a ressarcimento de prejuízos.'),
      q('Constatada, em processo administrativo, acumulação ilegal de cargos, e provada a boa-fé, o funcionário',
        ['será demitido de todos os cargos.', 'será mantido no cargo ou função que exercer há mais tempo.', 'poderá escolher o cargo de maior vencimento.', 'ficará inabilitado por 5 anos.', 'não sofrerá qualquer consequência.'],
        'B', 'Art. 174, §1º. Sem boa-fé: demitido de todos e inabilitado por 5 anos (§2º).'),
      q('São formas de provimento de cargo público na Lei 10.261/68, EXCETO:',
        ['reintegração.', 'reversão.', 'readmissão.', 'aproveitamento.', 'exoneração.'],
        'E', 'Exoneração é forma de VACÂNCIA (art. 86). As formas de provimento estão no art. 11.'),
      q('Considera-se de efetivo exercício o afastamento do funcionário em virtude de casamento por até',
        ['2 dias.', '5 dias.', '8 dias.', '10 dias.', '15 dias.'],
        'C', 'Art. 78, II. Falecimento de cônjuge, filhos, pais e irmãos também: 8 dias. Avós, netos, sogros, padrasto ou madrasta: 2 dias.'),
    ],
    flashcards: [
      ['Formas de provimento (art. 11)', 'Nomeação, transferência, reintegração, acesso, reversão, aproveitamento, readmissão.'],
      ['Prazo para posse', '30 dias da publicação + 30 a pedido. Sem posse: ato sem efeito.'],
      ['Prazo para exercício', '30 dias da posse + 30. Sem exercício: exoneração.'],
      ['Reversão a pedido — idade', 'Não pode ter mais de 58 anos.'],
      ['Readmissão após demissão a bem do serviço público', 'Só depois de 5 anos.'],
      ['Reintegração', 'Por decisão judicial transitada; com ressarcimento; decreto em 30 dias.'],
      ['Período de trânsito', 'Até 8 dias.'],
      ['Atleta representando Brasil/Estado', 'Afastado sem prejuízo; outros casos, com prejuízo.'],
      ['Servidor preso ou pronunciado', 'Afastado com prejuízo da remuneração.'],
      ['Acumulação ilegal com boa-fé', 'Fica no cargo mais antigo.'],
      ['Acumulação ilegal sem boa-fé', 'Demitido de todos e inabilitado por 5 anos.'],
      ['Requisitos da posse — idade', '18 anos completos.'],
    ],
  }),

  topico({
    id: 'da-estatuto-deveres',
    disciplina: 'administrativo',
    titulo: 'Estatuto paulista: deveres, proibições, responsabilidade, penalidades e prescrição',
    edital: 'Lei 10.261/68, arts. 239 a 263.',
    peso: 'altissima',
    incidencia: { 2023: 2, 2024: 1, 2025: 1 },
    comoCai: 'Penas disciplinares e quando cabe cada uma; casos de demissão a bem do serviço público (art. 257); inassiduidade (15 dias seguidos ou 20 úteis intercalados); suspensão até 90 dias e conversão em multa de 50%; prescrição (2 e 5 anos); art. 262 (suspensão do pagamento por não atender exigência).',
    resumo: `
### Direito de petição (arts. 239 e 240)

- **Qualquer pessoa**, física ou jurídica, **sem pagar nada**, pode peticionar contra ilegalidade ou abuso e reclamar de abuso, erro ou omissão. A Administração **não pode se recusar** a protocolar ou apreciar.
- Servidor pode requerer, representar, pedir reconsideração e recorrer em **30 dias**, salvo prazo específico.

### Deveres (art. 241) — destaques

Ser **assíduo e pontual**; cumprir ordens superiores, **representando** quando manifestamente ilegais; zelo e presteza; **sigilo** sobre assuntos da repartição; **representar** sobre irregularidades (vale também denunciar à **ouvidoria**); tratar as pessoas com **urbanidade**; **residir** no local onde exerce o cargo (ou onde autorizado); zelar pelo material; atender com **preferência** requisições para defesa do Estado em juízo; estar atualizado com leis e normas; proceder de forma digna na vida pública e privada.

### Proibições (arts. 242 a 244) — destaques

- Retirar documento ou objeto da repartição **sem permissão**; entreter-se em atividades estranhas no expediente; **faltar sem causa**; tratar de interesses particulares na repartição; promover manifestações de apreço/desapreço; **comércio entre colegas** e listas de donativos; usar material do serviço em particular.
- Contratar com o Governo; gerenciar empresa que contrate com o Estado (pode ser **acionista, quotista ou comanditário**); **praticar usura**; **ser procurador ou intermediário** em repartição pública (**exceto** para cônjuge ou parente até **2º grau**); receber estipêndios de fornecedores; valer-se do cargo para proveito.
- **Trabalhar sob ordens imediatas de parentes até 2º grau**, salvo função de confiança e livre escolha, limitado a **2 auxiliares** nessa condição (art. 244).

### Responsabilidade (arts. 245 a 250)

- Responde pelos prejuízos à Fazenda por **dolo ou culpa**.
- **Alcance, desfalque, remissão** ou omissão de recolhimento → repõe **de uma só vez**. Outros casos → desconto de até **1/10** do vencimento.
- Responsabilidades **administrativa, civil e penal são independentes**.
- **Absolvido na Justiça** por decisão que **negue a autoria ou a existência do fato** → **reintegrado** com todos os direitos.
- O processo administrativo só fica **sobrestado** aguardando decisão judicial por **despacho motivado** da autoridade competente para punir.

### Penas disciplinares (art. 251)

1. **Repreensão** — por escrito; indisciplina ou falta de cumprimento dos deveres.
2. **Suspensão** — **até 90 dias**; falta grave ou **reincidência**. O suspenso perde vantagens do exercício. Pode ser **convertida em multa de 50% por dia** de vencimento, ficando o servidor **obrigado a trabalhar**.
3. **Multa** — casos previstos em lei.
4. **Demissão** — procedimento irregular grave; **ineficiência** (só se impossível readaptar); aplicação indevida de dinheiro público; **inassiduidade**.
5. **Demissão a bem do serviço público** (art. 257).
6. **Cassação de aposentadoria ou disponibilidade**.

### Inassiduidade (art. 256, §1º)

Ausência **sem causa justificável** por **mais de 15 dias consecutivos** ou **mais de 20 dias úteis intercalados em 1 ano**. Nos 15 consecutivos, contam sábados, domingos, feriados e pontos facultativos após a 1ª falta.

### Demissão a bem do serviço público (art. 257) — principais

Incontinência pública e escandalosa, vício de jogos proibidos; **crime contra a administração pública, a fé pública e a Fazenda**; revelar segredo dolosamente com prejuízo; **insubordinação grave**; **ofensa física em serviço** (salvo legítima defesa); lesar o patrimônio público; **receber propina, presente ou vantagem**; pedir empréstimo a quem tem interesse na repartição; **advocacia administrativa**; declaração falsa de salário-família; crime **hediondo, tortura, tráfico, terrorismo**; crime contra o Sistema Financeiro ou **lavagem**; **ato de improbidade**.

### Cassação de aposentadoria ou disponibilidade (art. 259)

Inativo que: praticou, na ativa, falta punível com demissão; aceitou ilegalmente cargo público; aceitou representação de Estado estrangeiro sem autorização; praticou usura.

### Competência para punir (art. 260)

Governador (todas); Secretários, PGE, Controlador Geral e Superintendentes de autarquia; **Chefes de Gabinete até suspensão**; **Coordenadores até 60 dias** de suspensão; **Diretores de Departamento e Divisão até 30 dias**. Vários infratores → autoridade da **pena mais grave**.

### Prescrição (art. 261)

| Falta | Prescreve em |
|---|---|
| Repreensão, suspensão ou multa | **2 anos** |
| Demissão, demissão a bem do serviço público, cassação | **5 anos** |
| Também é crime | prazo da **prescrição penal em abstrato**, se for **maior que 5 anos** |

- Começa no **dia da falta** (ou quando cessar, se continuada/permanente).
- **Interrompem:** a portaria que instaura **sindicância** e a que instaura **processo administrativo**.
- **Não corre:** processo sobrestado aguardando a Justiça; vínculo desfeito e depois restabelecido; **suspensão da sindicância**; **práticas autocompositivas**; prazo do **TAC**.

### Art. 262

O funcionário que, **sem justa causa**, não atende exigência com **prazo certo** tem o **pagamento suspenso até que a cumpra** (vale também para aposentados e em disponibilidade).

### Art. 263

**Todas as penas** constam do **assentamento individual**.
`,
    links: [E],
    questoes: [
      q('A pena de suspensão, na Lei 10.261/68,',
        ['não pode exceder 30 dias.', 'não excederá 90 dias e pode ser convertida em multa de 50% por dia de vencimento, ficando o funcionário obrigado a permanecer em serviço.', 'não pode ser convertida em multa.', 'é aplicada verbalmente.', 'não exclui as vantagens do cargo.'],
        'B', 'Art. 254, caput e §2º.'),
      q('Configura inassiduidade a ausência ao serviço, sem causa justificável, por mais de',
        ['30 dias consecutivos.', '15 dias consecutivos ou 20 dias úteis intercalados, durante 1 ano.', '45 dias intercalados em 1 ano.', '10 dias consecutivos.', '60 dias intercalados em 2 anos.'],
        'B', 'Art. 256, §1º. Pena: demissão.', 'Prova 2024, questão 52'),
      q('Será aplicada a pena de demissão a bem do serviço público ao funcionário que',
        ['faltar ao serviço por 5 dias sem justificativa.', 'praticar, em serviço, ofensas físicas contra particulares, salvo em legítima defesa.', 'chegar atrasado reiteradamente.', 'deixar de usar uniforme.', 'tratar de interesses particulares na repartição.'],
        'B', 'Art. 257, V.', 'Prova 2023, questão 56'),
      q('A falta sujeita à pena de repreensão, multa ou suspensão prescreve em',
        ['1 ano.', '2 anos.', '3 anos.', '5 anos.', '8 anos.'],
        'B', 'Art. 261, I. Demissão, demissão a bem do serviço público e cassação: 5 anos.'),
      q('O funcionário que, sem justa causa, deixar de atender a exigência para cujo cumprimento tenha sido marcado prazo certo',
        ['será demitido.', 'terá suspenso o pagamento de seu vencimento ou remuneração até que satisfaça a exigência.', 'receberá repreensão verbal.', 'será removido de ofício.', 'perderá o cargo em comissão.'],
        'B', 'Art. 262. Vale também para aposentados e em disponibilidade.', 'Prova 2024, questão 54'),
      q('Quanto à responsabilidade do funcionário, é correto afirmar que',
        ['a responsabilidade administrativa depende da condenação penal.', 'as responsabilidades administrativa, civil e criminal são independentes.', 'a absolvição criminal por falta de provas obriga a reintegração.', 'o processo administrativo sempre aguarda o julgamento criminal.', 'o funcionário só responde por dolo.'],
        'B', 'Art. 250, §1º. A reintegração automática ocorre quando a absolvição judicial NEGA a autoria ou a existência do fato (§2º). O sobrestamento depende de despacho motivado (§3º).'),
      q('É vedado ao funcionário trabalhar sob as ordens imediatas de parentes',
        ['até o 4º grau, sem exceção.', 'até o 2º grau, salvo em função de confiança e livre escolha, até o limite de 2 auxiliares nessas condições.', 'até o 3º grau, sem exceção.', 'apenas cônjuge.', 'até o 1º grau.'],
        'B', 'Art. 244.'),
    ],
    flashcards: [
      ['Penas disciplinares (art. 251)', 'Repreensão, suspensão, multa, demissão, demissão a bem do serviço público, cassação de aposentadoria/disponibilidade.'],
      ['Suspensão — limite', 'Até 90 dias; conversível em multa de 50%/dia com trabalho.'],
      ['Inassiduidade', '+15 dias consecutivos ou +20 dias úteis intercalados em 1 ano.'],
      ['Prescrição — repreensão/suspensão/multa', '2 anos.'],
      ['Prescrição — demissão/cassação', '5 anos.'],
      ['O que interrompe a prescrição', 'Portaria de instauração de sindicância ou de processo administrativo.'],
      ['Art. 262', 'Não atender exigência com prazo certo: pagamento suspenso até cumprir.'],
      ['Indenização por alcance/desfalque', 'Paga de uma só vez. Outros casos: desconto até 1/10.'],
      ['Procurador de partes em repartição', 'Proibido, salvo para cônjuge ou parente até 2º grau.'],
      ['Absolvição judicial que gera reintegração', 'A que nega a autoria ou a existência do fato.'],
      ['Coordenador pode aplicar', 'Até suspensão de 60 dias.'],
    ],
  }),

  topico({
    id: 'da-estatuto-processo',
    disciplina: 'administrativo',
    titulo: 'Estatuto paulista: apuração preliminar, autocomposição, TAC, sindicância, processo administrativo, recursos e revisão',
    edital: 'Lei 10.261/68, arts. 264 a 323.',
    peso: 'altissima',
    incidencia: { 2023: 3, 2024: 4, 2025: 0 },
    comoCai: 'Em 2024 foram 4 questões só daqui: oitiva do denunciante (art. 279), alegações finais e advogado dativo (art. 292), defesa na inassiduidade (art. 311) e revisão (art. 315). Em 2023: práticas autocompositivas, número de testemunhas (5 no processo, 3 na sindicância) e revisão. É o trecho com mais números — use os flashcards.',
    resumo: `
### Providências preliminares

- Quem souber de irregularidade **deve apurar imediatamente**; pode submeter às **práticas autocompositivas** ou propor **TAC** (art. 264).
- **Apuração preliminar** (art. 265): investigativa, quando a infração ou a autoria não estão claras; concluída em **30 dias**; termina com opinião por **arquivamento, sindicância ou processo**.
- **Afastamento preventivo** (art. 266), por despacho fundamentado do Chefe de Gabinete: **até 180 dias, prorrogável uma vez**, **sem prejuízo** de vencimentos. Também pode: designar para atividades burocráticas, recolher carteira funcional e armas, proibir porte, exigir comparecimento periódico.
- O período de afastamento preventivo **conta como efetivo exercício** e **não é descontado** da suspensão aplicada (art. 267).

### Práticas autocompositivas (arts. 267-B a 267-D)

- **Mediação, conciliação, processos circulares** e outras técnicas de **justiça restaurativa**.
- Princípios: **voluntariedade, corresponsabilidade, reparação do dano, confidencialidade, informalidade, consensualidade e celeridade**.
- Participação **voluntária**; a **recusa não pode prejudicar** o servidor.
- As partes reconhecem os **fatos essenciais**, sem isso valer como admissão de culpa.
- O conteúdo das sessões é **sigiloso** e **não serve de prova**.
- Cumprido o acordo, **extingue a punibilidade** se: **não houve prejuízo ao erário** (ou foi reparado) **e** a pena em tese era **repreensão, suspensão ou multa**.

### Termo de Ajustamento de Conduta — TAC (arts. 267-E a 267-M)

- O servidor **assume a responsabilidade** e se compromete a ajustar a conduta e **reparar o dano**.
- Cabe em **extravio ou dano a bem público sem dolo**, com **ressarcimento integral**.
- **Requisitos:** não ter agido com **dolo ou má-fé**; **mais de 5 anos** no cargo; **sem punição** nos últimos **5 anos**; **sem sindicância ou processo** em curso; **sem TAC** nos últimos **3 anos**.
- Prazo de cumprimento: **de 1 a 2 anos**. Cumprido → **extinção da punibilidade**. Durante o prazo, **não corre prescrição**.

### Suspensão condicional da sindicância (art. 267-N)

- Proposta por quem preside a sindicância, por **1 a 2 anos**.
- Requisitos: **mais de 5 anos** no cargo e **sem punição** nos últimos **5 anos**.
- Condições: **relatórios trimestrais** e frequência regular.
- Revogada se for processado por outra falta ou descumprir condições. Novo benefício só depois do **dobro do prazo** anterior.
- Durante a suspensão: **não corre prescrição** e é **vedado** ocupar **cargo em comissão** ou **função de confiança**.

### Sindicância × processo administrativo

| | Sindicância | Processo administrativo |
|---|---|---|
| Quando | falta punível com **repreensão, suspensão ou multa** | **obrigatório** para **demissão, demissão a bem do serviço público e cassação** |
| Testemunhas | até **3** por parte | até **5** por parte |
| Prazo | concluída em **60 dias** | instaurado em **8 dias** (improrrogável) e concluído em **90 dias da citação** |
| Quem instaura | autoridades do art. 260 (e o Controlador Geral) | autoridades do art. 260 **até o inciso IV** (e o Controlador Geral) |

- Não há sindicância contra quem **já perdeu o vínculo** (exonerado, aposentado, demitido).
- **Denúncia anônima** não serve para instaurar sindicância.
- **Presidência:** servidores **efetivos e confirmados na carreira**.
- **Impedidos de apurar:** amigo íntimo ou inimigo, parentes até o **3º grau**, cônjuge/companheiro do denunciante ou acusado, e subordinado do acusado.

### Passo a passo do processo administrativo

1. **Portaria** com nome do acusado, infração, fatos, normas violadas e **pena mais alta em tese**.
2. **Citação pessoal**, no mínimo **2 dias antes do interrogatório**. Não encontrado → **edital** publicado **uma vez** no Diário Oficial, **10 dias antes**.
3. **Denunciante** é ouvido entre a citação e o interrogatório, **com o advogado do acusado** presente; o **acusado não assiste**, mas pode ler as declarações antes de ser interrogado (art. 279).
4. Não compareceu → **revelia** e **advogado dativo** (arts. 280 e 281).
5. Após o interrogatório: **3 dias** para requerer provas; até **5 testemunhas**; antecedentes **só por documentos**.
6. Testemunha pode se recusar se for parente próximo do acusado; servidor que se recusa sem justa causa sofre a medida do art. 262.
7. **Alegações finais em 7 dias**; sem alegações → **advogado dativo** com novo prazo (art. 292).
8. **Relatório em 10 dias**.
9. **Julgamento em 20 dias** (ou diligência, cumprida em 15, com vista à defesa por 5).
10. Decisão publicada no **Diário Oficial em 8 dias**.

- Advogado intimado **pelo Diário Oficial**, com nome e OAB.
- **Não há nulidade sem prejuízo** à verdade ou à decisão (art. 305).
- É proibido divulgar à imprensa notas sobre o processo, salvo interesse da Administração.
- **Reabilitação (art. 307):** **5 anos** sem nova infração após cumprir a sanção → ela não pode mais ser considerada contra o servidor.
- **Demissão** e **demissão a bem do serviço público** impedem nova investidura por **5** e **10 anos**.

### Processo por inassiduidade (arts. 308 a 311)

- O superior comunica, com ficha funcional e atestados de frequência.
- **Não se instaura** se o servidor **já pediu exoneração**; **extingue-se** se pedir exoneração **até o interrogatório**.
- **Defesa só pode alegar:** **força maior, coação ilegal ou motivo legalmente justificável** que impediu o comparecimento.

### Recursos (arts. 312 a 314)

- **Uma única vez**, contra decisão que aplica pena; prazo de **30 dias** da publicação ou intimação.
- Apresentado à **autoridade que puniu**, que em **10 dias** mantém ou reforma; mantida, sobe ao superior.
- Vale mesmo com **nome ou destinatário errado**.
- **Reconsideração** só de decisão do **Governador** em instância única, em 30 dias, sem renovação.
- Recursos **sem efeito suspensivo**; se providos, retroagem à data do ato.

### Revisão (arts. 315 a 321)

- **A qualquer tempo**, contra punição de que não caiba mais recurso, se surgirem **fatos ou circunstâncias novas** ou **vícios insanáveis**.
- **Mera alegação de injustiça não basta.** Não se repete pedido com o mesmo fundamento. **Ônus da prova é do requerente.**
- **A pena nunca é agravada.**
- Pedida pelo interessado ou, se falecido/incapaz, por curador, cônjuge, companheiro, ascendente, descendente ou irmão — **sempre por advogado**.
- Conduzida por servidor que **não atuou** no processo original; rol de testemunhas em **8 dias**.
- Procedente: pode **alterar a classificação, absolver, modificar a pena ou anular o processo**.

### Disposições finais

- **28 de outubro:** Dia do Funcionário Público Estadual.
- **Prazos do Estatuto: em dias corridos**; exclui o dia inicial; vencimento em dia sem expediente → próximo dia útil.
`,
    links: [E],
    questoes: [
      q('Na sindicância, a autoridade sindicante e cada acusado poderão arrolar até',
        ['2 testemunhas.', '3 testemunhas.', '5 testemunhas.', '8 testemunhas.', '10 testemunhas.'],
        'B', 'Art. 273, I. No processo administrativo, até 5 (art. 283, §1º).', 'Prova 2023, questão 58'),
      q('Havendo denunciante no processo administrativo, ele',
        ['será ouvido depois do interrogatório do acusado.', 'prestará declarações entre a citação e o interrogatório, acompanhado pelo advogado do acusado; o acusado não assistirá à inquirição, mas poderá ter ciência das declarações antes de ser interrogado.', 'não pode ser ouvido.', 'será ouvido na presença do acusado.', 'só depõe por escrito.'],
        'B', 'Art. 279 e parágrafos.', 'Prova 2024, questão 56'),
      q('Encerrada a fase probatória, a defesa poderá apresentar alegações finais no prazo de',
        ['3 dias; não apresentadas, o processo segue sem elas.', '7 dias; não apresentadas, o presidente designará advogado dativo, assinando-lhe novo prazo.', '10 dias; não apresentadas, aplica-se revelia.', '15 dias, prorrogáveis.', '5 dias; não apresentadas, o acusado é punido.'],
        'B', 'Art. 292.', 'Prova 2024, questão 53'),
      q('No processo por inassiduidade, a defesa',
        ['pode versar sobre qualquer matéria.', 'só poderá versar sobre força maior, coação ilegal ou motivo legalmente justificável que impeça o comparecimento ao trabalho.', 'não é admitida.', 'deve ser apresentada em 2 dias.', 'só pode alegar doença.'],
        'B', 'Art. 311.', 'Prova 2024, questão 52'),
      q('A revisão de punição disciplinar',
        ['pode agravar a pena.', 'pode ser requerida a qualquer tempo, se surgirem fatos ou circunstâncias ainda não apreciados ou vícios insanáveis, não bastando a simples alegação de injustiça.', 'só pode ser pedida em 30 dias.', 'pode ser reiterada pelo mesmo fundamento.', 'dispensa advogado.'],
        'B', 'Arts. 315 a 317.', 'Provas 2023 e 2024'),
      q('São requisitos para a celebração de Termo de Ajustamento de Conduta, entre outros:',
        ['ter mais de 2 anos no cargo.', 'ter mais de 5 anos de efetivo exercício, não ter sofrido punição disciplinar nos últimos 5 anos e não ter celebrado TAC nos últimos 3 anos.', 'ter agido com dolo, mas reparado o dano.', 'ter processo disciplinar em curso.', 'ser ocupante de cargo em comissão.'],
        'B', 'Art. 267-F. Também: não ter agido com dolo ou má-fé e não ter sindicância/processo em curso.'),
      q('Sobre as práticas autocompositivas no Estatuto paulista, é correto afirmar que',
        ['a recusa do funcionário em participar será considerada em seu desfavor.', 'o conteúdo das sessões restaurativas é sigiloso e não pode ser usado como prova.', 'exigem confissão de culpa.', 'só podem ser usadas após a condenação.', 'são conduzidas pelo chefe imediato do acusado.'],
        'B', 'Art. 267-B, §3º. A participação é voluntária e a recusa não pode prejudicá-lo; reconhecer os fatos essenciais não é admitir culpa.', 'Prova 2023, questão 57'),
      q('O processo administrativo deverá ser instaurado e concluído, respectivamente, nos prazos de',
        ['8 dias (improrrogável) do recebimento da determinação e 90 dias da citação do acusado.', '30 dias e 60 dias.', '15 dias e 120 dias.', '5 dias e 30 dias.', '10 dias e 180 dias.'],
        'A', 'Art. 277.'),
      q('Os recursos contra decisão que aplica penalidade disciplinar',
        ['têm efeito suspensivo e podem ser interpostos várias vezes.', 'cabem uma única vez, no prazo de 30 dias, e não têm efeito suspensivo.', 'devem ser dirigidos diretamente ao Governador.', 'não são admitidos se o destinatário estiver errado.', 'têm prazo de 10 dias.'],
        'B', 'Arts. 312 e 314. O recurso é apreciado mesmo se incorretamente denominado ou endereçado (art. 312, §5º).'),
    ],
    flashcards: [
      ['Apuração preliminar — prazo', '30 dias.'],
      ['Afastamento preventivo', 'Até 180 dias, prorrogável uma vez; sem prejuízo; conta como exercício.'],
      ['Sindicância — quando', 'Repreensão, suspensão ou multa.'],
      ['Processo administrativo — quando', 'Obrigatório para demissão, demissão a bem do serviço público e cassação.'],
      ['Testemunhas: sindicância × processo', '3 × 5.'],
      ['Sindicância — prazo', '60 dias.'],
      ['Processo — prazos', 'Instaurar em 8 dias; concluir em 90 dias da citação.'],
      ['Citação no processo', 'Pessoal, 2 dias antes do interrogatório; edital 10 dias antes.'],
      ['Alegações finais', '7 dias; sem elas, advogado dativo.'],
      ['Relatório / julgamento', '10 dias / 20 dias.'],
      ['TAC — requisitos de tempo', '+5 anos no cargo; sem punição em 5 anos; sem TAC em 3 anos.'],
      ['TAC — prazo de cumprimento', '1 a 2 anos.'],
      ['Suspensão condicional da sindicância', '1 a 2 anos; +5 anos no cargo; sem punição em 5 anos.'],
      ['Recurso disciplinar', 'Uma vez, 30 dias, sem efeito suspensivo.'],
      ['Revisão', 'A qualquer tempo, fato novo ou vício insanável; nunca agrava; sempre por advogado.'],
      ['Impedimento para nova investidura', 'Demissão: 5 anos. A bem do serviço público: 10 anos.'],
      ['Prazos do Estatuto', 'Dias corridos.'],
      ['Denúncia anônima', 'Não instaura sindicância.'],
    ],
  }),

  topico({
    id: 'da-improbidade',
    disciplina: 'administrativo',
    titulo: 'Improbidade administrativa (Lei 8.429/92, com a reforma de 2021)',
    edital: 'Lei Federal 8.429/1992.',
    peso: 'altissima',
    incidencia: { 2023: 3, 2024: 3, 2025: 3 },
    comoCai: 'Três questões em todas as provas. Pontos favoritos: exigência de DOLO, sujeitos (agente público e particular), as três espécies (arts. 9, 10 e 11) e suas sanções (art. 12), indisponibilidade de bens (art. 16), afastamento do cargo (art. 20) e prescrição de 8 anos com intercorrente de 4 (art. 23).',
    resumo: `
### Ponto de partida: só existe improbidade com DOLO

- Desde a Lei 14.230/2021, **só condutas dolosas** são improbidade (art. 1º, §1º).
- **Dolo** = vontade livre e consciente de alcançar o resultado ilícito; **não basta a voluntariedade** (§2º).
- O mero exercício da função, sem dolo com fim ilícito, **afasta** a responsabilidade (§3º).
- Aplicam-se os princípios do **direito administrativo sancionador** (§4º).

### Quem pode ser vítima (art. 1º)

Administração **direta e indireta** de qualquer Poder, de todos os entes; e entidades **privadas** que recebem **subvenção, benefício ou incentivo** público, ou cujo **custeio/criação** tenha recursos públicos (aqui, o ressarcimento se limita à parte pública).

### Quem responde

- **Agente público (art. 2º):** agente político, servidor e **todo aquele que exerce, ainda que transitoriamente ou sem remuneração**, por qualquer forma de vínculo, mandato, cargo, emprego ou função nessas entidades.
- **Particular** que celebra **convênio, contrato de repasse, contrato de gestão, termo de parceria** etc. com recursos públicos.
- **Terceiro (art. 3º)** que **induza ou concorra dolosamente**. Sócios e diretores de empresa **não respondem** pelo ato da PJ, **salvo** participação e benefício diretos comprovados.
- **Herdeiros (art. 8º):** só a obrigação de **reparar o dano, até o limite da herança**.

### As três espécies e as sanções (art. 12)

| | **Enriquecimento ilícito** (art. 9º) | **Lesão ao erário** (art. 10) | **Violação de princípios** (art. 11) |
|---|---|---|---|
| Ideia | o agente **ganha** vantagem indevida | o erário **perde** (perda efetiva e comprovada) | fere honestidade, imparcialidade e legalidade (**rol taxativo**) |
| Perda dos bens acrescidos | sim | se houver | — |
| **Perda da função** | sim | sim | **não** |
| **Suspensão dos direitos políticos** | **até 14 anos** | **até 12 anos** | **não** |
| **Multa civil** | **= valor do acréscimo** | **= valor do dano** | **até 24 vezes a remuneração** |
| **Proibição de contratar** | **até 14 anos** | **até 12 anos** | **até 4 anos** |

- A multa pode ser **dobrada** se ineficaz diante da situação econômica do réu.
- As sanções **só são executadas após o trânsito em julgado** (art. 12, §9º).
- Perda da função e suspensão dos direitos políticos **só se efetivam com o trânsito em julgado** (art. 20).

### Exemplos de cada espécie

- **Art. 9º:** receber propina; usar em obra particular máquinas ou servidores públicos; **patrimônio desproporcional à renda**; aceitar consultoria de quem tem interesse em decisão sua.
- **Art. 10:** permitir que bem público vá para particular; **frustrar licitação** ou dispensá-la indevidamente; conceder benefício fiscal ilegal; liberar verba sem observar normas. **Mera falha formal sem perda efetiva não gera ressarcimento** (§1º).
- **Art. 11 (rol fechado):** revelar segredo funcional com benefício por informação privilegiada; **negar publicidade** a atos oficiais; **frustrar o caráter concorrencial** de concurso ou licitação; **deixar de prestar contas** (podendo) para ocultar irregularidades; revelar antes da hora medida econômica; descumprir normas de parcerias; **nepotismo** (parentes até 3º grau); **publicidade com promoção pessoal**. Exige o fim de obter **proveito ou benefício indevido** e **lesividade relevante**.

### Declaração de bens (art. 13)

Posse e exercício dependem da **declaração de imposto de renda**, atualizada anualmente. Recusar-se a entregar no prazo ou declarar falso → **demissão**.

### Representação (art. 14)

**Qualquer pessoa** pode representar à autoridade administrativa, por escrito ou reduzida a termo, com qualificação, fatos, autoria e provas.

### Indisponibilidade de bens (art. 16)

- Pode ser pedida de forma **antecedente ou incidental**, para garantir o **ressarcimento** ou o acréscimo ilícito.
- Exige **perigo de dano irreparável ou risco ao resultado útil** + **probabilidade** dos atos — **a urgência não se presume**.
- Regra: **ouvir o réu em 5 dias** antes; sem oitiva só se o contraditório puder frustrar a medida.
- Recai só sobre o necessário ao **ressarcimento** — **não sobre a multa** nem sobre patrimônio lícito.
- **Não alcança:** até **40 salários mínimos** em poupança, aplicação ou conta-corrente; **bem de família** (salvo se fruto de vantagem indevida).
- Decisão que defere ou indefere → **agravo de instrumento**.

### Ação de improbidade (art. 17)

- Proposta pelo **Ministério Público** — e, segundo o **STF** (ADIs 7042 e 7043), também pela **pessoa jurídica lesada**.
- Segue o **procedimento comum do CPC**; contestação em **30 dias**.
- **Revelia não gera presunção de veracidade**.
- Cabe **acordo de não persecução civil** (art. 17-B).

### Afastamento do agente (art. 20, §§1º e 2º)

O juiz pode afastá-lo do cargo, **sem prejuízo da remuneração**, quando necessário à **instrução** ou para **evitar novos ilícitos**: **até 90 dias, prorrogáveis uma vez**.

### Prescrição (art. 23)

- **8 anos**, contados do **fato** (ou do fim da permanência).
- Inquérito civil ou processo administrativo **suspendem** o prazo por **até 180 dias**.
- Inquérito civil deve terminar em **365 dias**, prorrogável uma vez.
- **Interrompem:** ajuizamento da ação; sentença condenatória; acórdão que confirma condenação ou reforma absolvição (TJ/TRF, STJ, STF).
- **Prescrição intercorrente:** após cada interrupção, o prazo recomeça **pela metade (4 anos)**; o juiz reconhece **de ofício**, ouvido o MP.
- O **STF** decidiu que o novo regime de prescrição **não retroage** (Tema 1.199), e que o **ressarcimento de dano por ato doloso é imprescritível** (Tema 897).

### Independência das sanções (art. 21)

Aplicam-se **independentemente** de dano efetivo (salvo para ressarcimento e art. 10) e da aprovação ou rejeição das contas pelo controle interno ou Tribunal de Contas.
`,
    links: [LIA],
    questoes: [
      q('Após a Lei 14.230/2021, consideram-se atos de improbidade administrativa',
        ['as condutas dolosas e culposas tipificadas nos arts. 9º, 10 e 11.', 'somente as condutas dolosas tipificadas nos arts. 9º, 10 e 11, ressalvados tipos de leis especiais.', 'qualquer irregularidade formal.', 'somente condutas que causem dano ao erário.', 'apenas as condutas culposas graves.'],
        'B', 'Art. 1º, §1º. A modalidade culposa do art. 10 foi extinta.', 'Prova 2023, questão 52'),
      q('Nos atos de improbidade que importam enriquecimento ilícito (art. 9º), a suspensão dos direitos políticos pode chegar a',
        ['4 anos.', '8 anos.', '10 anos.', '12 anos.', '14 anos.'],
        'E', 'Art. 12, I. Lesão ao erário: até 12 anos. Violação de princípios: não há suspensão dos direitos políticos.'),
      q('Ao condenado por ato de improbidade que atenta contra os princípios da administração (art. 11) podem ser aplicadas',
        ['perda da função pública e suspensão dos direitos políticos por até 14 anos.', 'multa civil de até 24 vezes o valor da remuneração e proibição de contratar com o poder público por até 4 anos.', 'apenas perda da função.', 'multa equivalente ao dano e suspensão de direitos políticos por 12 anos.', 'prisão civil.'],
        'B', 'Art. 12, III.', 'Prova 2024, questão 57'),
      q('As sanções da Lei de Improbidade',
        ['podem ser executadas logo após a sentença de 1º grau.', 'somente poderão ser executadas após o trânsito em julgado da sentença condenatória.', 'são executadas após a decisão do Tribunal de Contas.', 'são executadas pela própria Administração, sem processo judicial.', 'dependem de condenação criminal.'],
        'B', 'Art. 12, §9º.', 'Prova 2024, questão 59'),
      q('Da decisão que deferir ou indeferir a indisponibilidade de bens na ação de improbidade caberá',
        ['apelação.', 'agravo de instrumento.', 'embargos de declaração, apenas.', 'mandado de segurança.', 'nenhum recurso.'],
        'B', 'Art. 16, §9º.', 'Prova 2024, questão 58'),
      q('É vedada a decretação de indisponibilidade da quantia, depositada em poupança, outras aplicações ou conta-corrente, de até',
        ['20 salários mínimos.', '30 salários mínimos.', '40 salários mínimos.', '60 salários mínimos.', '100 salários mínimos.'],
        'C', 'Art. 16, §13. Também é vedada sobre o bem de família, salvo se fruto de vantagem indevida.'),
      q('A ação para aplicar as sanções da Lei de Improbidade prescreve em',
        ['5 anos da posse do agente.', '8 anos, contados da ocorrência do fato ou, nas infrações permanentes, do dia em que cessou a permanência.', '10 anos.', '4 anos da ciência do fato.', 'nunca prescreve.'],
        'B', 'Art. 23. Interrompida a prescrição, o prazo recomeça pela metade (4 anos) — prescrição intercorrente.', 'Prova 2023, questão 54'),
      q('O afastamento do agente público do cargo, determinado pelo juiz na ação de improbidade,',
        ['é com prejuízo da remuneração e por prazo indeterminado.', 'é sem prejuízo da remuneração, por até 90 dias, prorrogáveis uma única vez por igual prazo.', 'só pode ocorrer após o trânsito em julgado.', 'é de 180 dias, improrrogável.', 'é automático com o ajuizamento da ação.'],
        'B', 'Art. 20, §§1º e 2º.'),
      q('Constitui ato de improbidade que atenta contra os princípios (art. 11):',
        ['receber propina para facilitar contrato.', 'nomear parente de até 3º grau da autoridade nomeante para cargo em comissão.', 'permitir a venda de bem público abaixo do preço de mercado.', 'adquirir bens desproporcionais à renda.', 'utilizar servidores públicos em obra particular.'],
        'B', 'Nepotismo está no art. 11, XI. Receber propina, ter bens desproporcionais à renda e usar servidores em obra particular são enriquecimento ilícito (art. 9º); vender bem público abaixo do preço é lesão ao erário (art. 10).'),
    ],
    flashcards: [
      ['Improbidade culposa existe?', 'Não, desde 2021: só dolosa.'],
      ['Dolo na LIA', 'Vontade livre e consciente de alcançar o resultado ilícito; não basta voluntariedade.'],
      ['Art. 9º — sanções', 'Perda de bens e da função; direitos políticos até 14 anos; multa = acréscimo; não contratar até 14 anos.'],
      ['Art. 10 — sanções', 'Perda da função; direitos políticos até 12 anos; multa = dano; não contratar até 12 anos.'],
      ['Art. 11 — sanções', 'Multa até 24x a remuneração; não contratar até 4 anos. Sem perda da função nem suspensão de direitos políticos.'],
      ['Execução das sanções', 'Só após o trânsito em julgado.'],
      ['Indisponibilidade — oitiva do réu', 'Regra: ouvir em 5 dias.'],
      ['Indisponibilidade — impenhorável', 'Até 40 SM em conta/poupança; bem de família.'],
      ['Recurso contra indisponibilidade', 'Agravo de instrumento.'],
      ['Afastamento judicial do agente', 'Até 90 dias + 90; sem prejuízo da remuneração.'],
      ['Prescrição da improbidade', '8 anos do fato; intercorrente de 4 anos.'],
      ['Suspensão da prescrição por inquérito', 'Até 180 dias.'],
      ['Herdeiros', 'Só reparam o dano, até o limite da herança.'],
      ['Contestação na ação de improbidade', '30 dias.'],
    ],
  }),
];
