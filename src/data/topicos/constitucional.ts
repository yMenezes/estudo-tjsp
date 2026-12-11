import { q, topico } from '../types';

const CF = { label: 'Constituição Federal (Planalto)', url: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm' };

export const constitucional = [
  topico({
    id: 'dc-art5',
    disciplina: 'constitucional',
    titulo: 'Direitos e deveres individuais e coletivos (art. 5º) e remédios constitucionais',
    edital: 'CF, Título II, Capítulo I (art. 5º).',
    peso: 'altissima',
    incidencia: { 2023: 3, 2024: 3, 2025: 2 },
    comoCai: 'É o assunto mais cobrado de Constitucional. A VUNESP copia incisos e troca uma palavra. Favoritos: inviolabilidade do domicílio (inciso XI, caiu em 2025), direitos do preso, MS coletivo (associação com 1 ano), ação popular (cidadão, isento de custas salvo má-fé), habeas data, crimes inafiançáveis e penas proibidas.',
    resumo: `
### Os incisos que mais caem

**Liberdades**
- **IV** livre manifestação do pensamento, **vedado o anonimato**.
- **VI** liberdade de consciência e de crença; **VIII** escusa de consciência: ninguém perde direitos por crença ou convicção, **salvo** se as invocar para fugir de obrigação legal a todos imposta **e** recusar prestação alternativa.
- **XI** **casa é asilo inviolável**: só se entra **sem consentimento** em caso de **flagrante delito, desastre, para prestar socorro** (a qualquer hora) ou, **durante o dia, por determinação judicial**.
- **XII** sigilo de correspondência e de comunicações telegráficas, de dados e **telefônicas** — no último caso, quebra **por ordem judicial**, para **investigação criminal ou instrução processual penal**.
- **XVI** reunião **pacífica, sem armas**, em locais abertos ao público, **independentemente de autorização**, exigido **prévio aviso** à autoridade.
- **XVII a XXI** associação: fins lícitos, **vedada a paramilitar**; criação **independe de autorização**; dissolução compulsória **só por decisão judicial transitada em julgado** (suspensão das atividades: decisão judicial); ninguém é obrigado a associar-se; associação autorizada **representa** seus filiados.
- **XXV** **requisição administrativa**: iminente perigo público → uso da propriedade particular, com **indenização ulterior, se houver dano**.

**Direito de petição e acesso à Justiça**
- **XXXIV** **independentemente de taxas**: direito de **petição** e obtenção de **certidões**.
- **XXXV** a lei não excluirá do Judiciário lesão ou ameaça a direito.
- **XXXVI** a lei não prejudicará **direito adquirido, ato jurídico perfeito e coisa julgada**.
- **XXXVII** não haverá juízo ou tribunal de exceção.
- **XXXVIII** **Júri**: plenitude de defesa, sigilo das votações, soberania dos veredictos, competência para **crimes dolosos contra a vida**.

**Matéria penal**
- **XLII** **racismo**: inafiançável e **imprescritível**, reclusão.
- **XLIII** inafiançáveis e **insuscetíveis de graça ou anistia**: **tortura, tráfico, terrorismo e hediondos** (os "3 T + H").
- **XLIV** inafiançável e imprescritível: ação de **grupos armados** contra a ordem constitucional.
- **XLV** a pena não passa da pessoa do condenado; reparação do dano e perdimento de bens alcançam sucessores **até o limite do patrimônio transferido**.
- **XLVI** penas admitidas: privação ou restrição da liberdade; perda de bens; multa; prestação social alternativa; suspensão ou interdição de direitos.
- **XLVII** **não haverá penas**: de **morte (salvo guerra declarada)**, de caráter **perpétuo**, de **trabalhos forçados**, de **banimento**, **cruéis**.
- **LI** **brasileiro nato nunca é extraditado**; o **naturalizado** pode ser: crime comum **antes** da naturalização ou **tráfico** comprovado.
- **LII** estrangeiro não é extraditado por crime **político ou de opinião**.

**Processo e prisão**
- **LIV** devido processo legal; **LV** contraditório e ampla defesa; **LVI** provas ilícitas inadmissíveis; **LVII** presunção de inocência até o **trânsito em julgado**.
- **LVIII** quem é civilmente identificado não passa por identificação criminal, salvo hipóteses legais.
- **LXI** prisão só em **flagrante** ou por **ordem escrita e fundamentada de autoridade judiciária**, salvo transgressão militar ou crime propriamente militar.
- **LXII** prisão comunicada **imediatamente** ao juiz e à família ou pessoa indicada.
- **LXIII** preso informado de seus direitos, inclusive o de **permanecer calado**, com assistência da família e de advogado.
- **LXIV** o preso tem direito à **identificação dos responsáveis por sua prisão ou interrogatório**.
- **LXV** prisão ilegal será **imediatamente relaxada**.
- **LXVII** não há prisão civil por dívida, **salvo alimentos** (o depositário infiel está no texto, mas o STF considera ilícita essa prisão — Súmula Vinculante 25).
- **LXXV** Estado indeniza **erro judiciário** e quem ficar **preso além do tempo**.
- **LXXVIII** **razoável duração do processo**. **LXXIX** proteção de **dados pessoais**, inclusive digitais.

### Remédios constitucionais

| Remédio | Para quê | Detalhes |
|---|---|---|
| **Habeas corpus** (LXVIII) | liberdade de locomoção | **gratuito** |
| **Mandado de segurança** (LXIX) | direito **líquido e certo** não amparado por HC ou HD | contra ilegalidade ou abuso de autoridade |
| **MS coletivo** (LXX) | idem, coletivo | **partido político com representação no Congresso**; **sindicato, entidade de classe ou associação** legalmente constituída e **em funcionamento há pelo menos 1 ano** |
| **Mandado de injunção** (LXXI) | falta de norma que torna inviável um direito | |
| **Habeas data** (LXXII) | **conhecer ou retificar** informações da própria pessoa em bancos de dados públicos | **gratuito** |
| **Ação popular** (LXXIII) | anular ato lesivo ao **patrimônio público, moralidade, meio ambiente, patrimônio histórico e cultural** | **qualquer cidadão**; **isento de custas e sucumbência, salvo má-fé** |

- **LXXVI** gratuitos aos reconhecidamente pobres: **registro civil de nascimento** e **certidão de óbito**.
- **LXXVII** gratuitos: **HC, HD** e atos necessários ao exercício da cidadania.

### Parágrafos finais

- §1º normas de direitos fundamentais têm **aplicação imediata**.
- §3º tratados de **direitos humanos** aprovados em cada Casa, em **2 turnos**, por **3/5** → equivalentes a **emendas constitucionais**.
- §4º o Brasil se submete ao **Tribunal Penal Internacional**.
`,
    links: [CF],
    questoes: [
      q('De acordo com a Constituição, a casa é asilo inviolável do indivíduo, ninguém nela podendo penetrar sem consentimento do morador,',
        ['salvo em caso de flagrante delito, somente durante o dia.', 'salvo em caso de flagrante delito ou desastre, ou para prestar socorro, ou, durante o dia, por determinação judicial.', 'salvo por determinação judicial, a qualquer hora.', 'salvo por ordem de autoridade policial, durante a noite.', 'em nenhuma hipótese.'],
        'B', 'Art. 5º, XI. Flagrante, desastre e socorro: a qualquer hora. Ordem judicial: só durante o dia.', 'Prova 2025, questão 31'),
      q('O mandado de segurança coletivo pode ser impetrado por',
        ['qualquer cidadão.', 'partido político com representação no Congresso Nacional e organização sindical, entidade de classe ou associação legalmente constituída e em funcionamento há pelo menos 1 ano.', 'associação em funcionamento há pelo menos 2 anos.', 'o Ministério Público, exclusivamente.', 'qualquer pessoa jurídica.'],
        'B', 'Art. 5º, LXX.', 'Prova 2024, questão 47'),
      q('Sobre a ação popular, é correto afirmar que',
        ['pode ser proposta por qualquer pessoa, inclusive estrangeiros não residentes.', 'qualquer cidadão é parte legítima e fica isento de custas judiciais e do ônus da sucumbência, salvo comprovada má-fé.', 'só o Ministério Público pode propô-la.', 'serve para proteger a liberdade de locomoção.', 'o autor sempre paga as custas.'],
        'B', 'Art. 5º, LXXIII.', 'Prova 2024, questão 46'),
      q('São crimes inafiançáveis e insuscetíveis de graça ou anistia:',
        ['racismo e ação de grupos armados.', 'tortura, tráfico ilícito de entorpecentes, terrorismo e crimes hediondos.', 'homicídio simples e roubo.', 'todos os crimes punidos com reclusão.', 'crimes contra a administração pública.'],
        'B', 'Art. 5º, XLIII. Racismo e ação de grupos armados são inafiançáveis e IMPRESCRITÍVEIS (incisos XLII e XLIV).'),
      q('O preso tem direito à identificação dos responsáveis por sua prisão ou por seu interrogatório policial. Essa garantia está prevista',
        ['apenas no Código de Processo Penal.', 'no art. 5º, LXIV, da Constituição.', 'apenas em tratados internacionais.', 'na Lei de Execução Penal, exclusivamente.', 'no art. 7º da Constituição.'],
        'B', 'Art. 5º, LXIV.', 'Prova 2024, questão 45'),
      q('NÃO é pena vedada pela Constituição:',
        ['de banimento.', 'de trabalhos forçados.', 'de caráter perpétuo.', 'de perda de bens.', 'de morte, salvo em caso de guerra declarada.'],
        'D', 'A perda de bens é pena ADMITIDA (art. 5º, XLVI, b). As outras estão no rol das penas proibidas (XLVII).'),
      q('Em caso de iminente perigo público, a autoridade competente poderá usar propriedade particular,',
        ['sem qualquer indenização.', 'assegurada ao proprietário indenização ulterior, se houver dano.', 'com indenização prévia em dinheiro.', 'somente com autorização judicial.', 'mediante desapropriação.'],
        'B', 'Art. 5º, XXV (requisição administrativa).', 'Prova 2023, questão 46'),
    ],
    flashcards: [
      ['Casa — entrada sem consentimento', 'Flagrante, desastre, socorro (qualquer hora); ordem judicial (só de dia).'],
      ['Inafiançáveis e imprescritíveis', 'Racismo e ação de grupos armados contra a ordem constitucional.'],
      ['Inafiançáveis e sem graça/anistia', 'Tortura, tráfico, terrorismo e hediondos (3T + H).'],
      ['Penas proibidas', 'Morte (salvo guerra declarada), perpétua, trabalhos forçados, banimento, cruéis.'],
      ['MS coletivo — associação', 'Legalmente constituída e funcionando há pelo menos 1 ano.'],
      ['Ação popular', 'Qualquer cidadão; isento de custas e sucumbência, salvo má-fé.'],
      ['Gratuitos sempre', 'HC, HD e atos para exercício da cidadania.'],
      ['Gratuitos para os pobres', 'Registro civil de nascimento e certidão de óbito.'],
      ['Extradição de brasileiro nato', 'Nunca.'],
      ['Tratados de direitos humanos com status de emenda', '2 turnos, 3/5 dos votos, em cada Casa.'],
      ['Reunião pacífica', 'Sem armas, independe de autorização; exige prévio aviso.'],
    ],
  }),

  topico({
    id: 'dc-sociais',
    disciplina: 'constitucional',
    titulo: 'Direitos sociais (arts. 6º a 11)',
    edital: 'CF, Título II, Capítulo II.',
    peso: 'alta',
    incidencia: { 2023: 0, 2024: 1, 2025: 1 },
    comoCai: 'Lista do art. 6º e números do art. 7º: jornada de 8h/44h, turnos de 6h, hora extra 50%, férias com 1/3, licença-gestante 120 dias, prescrição de 5 anos até 2 anos após o fim do contrato, trabalho do menor (16 anos; aprendiz a partir de 14; noturno/insalubre só depois dos 18).',
    resumo: `
### Art. 6º — direitos sociais

**Educação, saúde, alimentação, trabalho, moradia, transporte, lazer, segurança, previdência social, proteção à maternidade e à infância, assistência aos desamparados.**
Desde 2021: brasileiro em situação de vulnerabilidade social tem direito a uma **renda básica familiar** (parágrafo único).

> Dica: "**EDU SAU ALI TRA MO TRANS LA SE PRE PRO ASSIS**".

### Art. 7º — números que caem

| Direito | Regra |
|---|---|
| Salário mínimo | nacionalmente unificado; **vedada a vinculação** para qualquer fim |
| Irredutibilidade do salário | **salvo convenção ou acordo coletivo** (VI) |
| 13º salário | com base na remuneração integral |
| Noturno | remuneração **superior** à do diurno |
| Jornada | **até 8h diárias e 44h semanais** (compensação por acordo/convenção) |
| Turnos ininterruptos de revezamento | **6 horas**, salvo negociação coletiva (XIV) |
| Repouso semanal | **preferencialmente aos domingos** |
| Hora extra | no mínimo **50%** a mais |
| Férias | anuais, com pelo menos **1/3** a mais |
| Licença à gestante | **120 dias**, sem prejuízo do emprego e do salário |
| Licença-paternidade | nos termos da lei (5 dias até a lei regular, pelo ADCT) |
| Prescrição | **5 anos** para urbanos e rurais, **até 2 anos após o fim do contrato** (XXIX) |
| Trabalho do menor | proibido **noturno, perigoso ou insalubre a menores de 18**; proibido **qualquer trabalho a menores de 16**, **salvo aprendiz a partir de 14** (XXXIII) |

### Arts. 8º a 11

- **Sindicato (8º):** livre associação; **unicidade sindical** (um por categoria na mesma base, **não inferior a um Município**); ninguém é obrigado a filiar-se; dirigente sindical tem estabilidade do registro da candidatura até **1 ano após o mandato**.
- **Greve (9º):** assegurada; os trabalhadores decidem a oportunidade e os interesses a defender; abusos sujeitam os responsáveis às penas da lei.
- **Art. 10:** participação dos trabalhadores nos colegiados de órgãos públicos que discutem seus interesses.
- **Art. 11:** empresas com **mais de 200 empregados** → eleição de **um representante** para entendimento direto com o empregador.
`,
    links: [CF],
    questoes: [
      q('De acordo com o art. 7º da Constituição, é direito dos trabalhadores urbanos e rurais:',
        ['jornada de 8 horas diárias e 48 semanais.', 'irredutibilidade do salário, salvo o disposto em convenção ou acordo coletivo.', 'remuneração do serviço extraordinário superior, no mínimo, em 30% à do normal.', 'licença à gestante de 90 dias.', 'férias anuais com 1/2 a mais do salário.'],
        'B', 'Art. 7º, VI. Correções: 44 semanais; 50%; 120 dias; 1/3.', 'Prova 2025, questão 35'),
      q('Quanto ao trabalho do menor, a Constituição',
        ['permite qualquer trabalho a partir dos 14 anos.', 'proíbe trabalho noturno, perigoso ou insalubre a menores de 18 anos e qualquer trabalho a menores de 16, salvo na condição de aprendiz, a partir de 14 anos.', 'proíbe qualquer trabalho a menores de 18 anos.', 'permite trabalho insalubre a partir dos 16 anos.', 'não trata do tema.'],
        'B', 'Art. 7º, XXXIII.', 'Prova 2024, questão 48'),
      q('O prazo prescricional para créditos resultantes das relações de trabalho é de',
        ['2 anos, até o limite de 5 anos após a extinção do contrato.', '5 anos, até o limite de 2 anos após a extinção do contrato.', '3 anos.', '10 anos.', '5 anos, sem limite após o fim do contrato.'],
        'B', 'Art. 7º, XXIX.'),
      q('É direito social expressamente previsto no art. 6º da Constituição:',
        ['o transporte.', 'a internet gratuita.', 'o acesso ao crédito.', 'a aposentadoria integral.', 'o porte de arma.'],
        'A', 'Transporte foi incluído em 2015 (EC 90).'),
    ],
    flashcards: [
      ['Jornada constitucional', 'Até 8h diárias e 44h semanais.'],
      ['Turnos ininterruptos de revezamento', '6 horas, salvo negociação coletiva.'],
      ['Hora extra', 'Mínimo de 50% a mais.'],
      ['Férias', 'Pelo menos 1/3 a mais.'],
      ['Licença-gestante', '120 dias.'],
      ['Prescrição trabalhista', '5 anos, até 2 anos após o fim do contrato.'],
      ['Trabalho do menor', 'Nada antes dos 16 (aprendiz desde 14); noturno/perigoso/insalubre só após 18.'],
      ['Representante dos empregados (art. 11)', 'Empresas com mais de 200 empregados.'],
    ],
  }),

  topico({
    id: 'dc-nacionalidade',
    disciplina: 'constitucional',
    titulo: 'Nacionalidade (arts. 12 e 13)',
    edital: 'CF, Título II, Capítulo III.',
    peso: 'alta',
    incidencia: { 2023: 1, 2024: 0, 2025: 1 },
    comoCai: 'Quem é nato e quem é naturalizado; os 7 cargos privativos de brasileiro nato; perda da nacionalidade (texto novo de 2023); idioma e símbolos.',
    resumo: `
### Brasileiros natos (art. 12, I)

1. **Nascidos no Brasil**, ainda que de pais estrangeiros, **desde que estes não estejam a serviço de seu país**.
2. Nascidos no **estrangeiro**, de pai ou mãe brasileiros, **desde que qualquer deles esteja a serviço do Brasil**.
3. Nascidos no **estrangeiro**, de pai ou mãe brasileiros, **registrados em repartição brasileira** competente **ou** que venham a **residir no Brasil e optem**, a qualquer tempo, depois da maioridade, pela nacionalidade brasileira.

### Naturalizados (art. 12, II)

1. Na forma da lei; para originários de **países de língua portuguesa**: **1 ano ininterrupto** de residência + **idoneidade moral**.
2. Estrangeiros de qualquer nacionalidade residentes no Brasil há **mais de 15 anos ininterruptos**, **sem condenação penal**, que **requeiram**.

- **Portugueses** com residência permanente, havendo **reciprocidade**, têm os direitos de brasileiro, salvo exceções da Constituição.
- A lei **não pode distinguir** natos e naturalizados, **salvo nos casos da Constituição**.

### Cargos privativos de brasileiro nato (art. 12, §3º)

1. **Presidente e Vice-Presidente** da República
2. **Presidente da Câmara** dos Deputados
3. **Presidente do Senado** Federal
4. **Ministro do STF**
5. **Carreira diplomática**
6. **Oficial das Forças Armadas**
7. **Ministro de Estado da Defesa**

> Dica: "**MP3.COM**" — **M**inistro do STF, **P**residente e vice, **P**residente da Câmara, **P**residente do Senado, **C**arreira diplomática, **O**ficial das Forças Armadas, **M**inistro da Defesa.
> Atenção: deputado, senador, ministro do STJ e demais ministros de Estado **podem** ser naturalizados.

### Perda da nacionalidade (art. 12, §4º — redação de 2023)

1. **Cancelamento da naturalização** por sentença judicial, por **fraude** no processo de naturalização ou **atentado contra a ordem constitucional e o Estado Democrático**;
2. **Pedido expresso** de perda perante autoridade brasileira, **ressalvadas situações de apatridia**.
- Quem renunciou pode **readquirir** a nacionalidade originária, nos termos da lei (§5º).

### Art. 13

- **Língua portuguesa** é o idioma oficial.
- **Símbolos nacionais:** **bandeira, hino, armas e selo** nacionais.
- Estados, DF e Municípios **podem ter símbolos próprios**.
`,
    links: [CF],
    questoes: [
      q('É cargo privativo de brasileiro nato:',
        ['Senador da República.', 'Ministro do Superior Tribunal de Justiça.', 'Ministro do Supremo Tribunal Federal.', 'Governador de Estado.', 'Deputado Federal.'],
        'C', 'Art. 12, §3º, IV.', 'Provas 2023 e 2025'),
      q('Estrangeiros originários de países de língua portuguesa podem naturalizar-se exigindo-se',
        ['residência por 15 anos ininterruptos.', 'apenas residência por 1 ano ininterrupto e idoneidade moral.', 'residência por 4 anos e domínio do idioma.', 'casamento com brasileiro.', 'serviço militar no Brasil.'],
        'B', 'Art. 12, II, a.'),
      q('São símbolos da República Federativa do Brasil:',
        ['a bandeira, o hino, as armas e o selo nacionais.', 'a bandeira e o hino, apenas.', 'a bandeira, o hino e a Constituição.', 'o brasão e o lema "Ordem e Progresso".', 'a bandeira, o hino, as armas e o idioma.'],
        'A', 'Art. 13, §1º.'),
      q('É considerado brasileiro nato',
        ['o filho de diplomatas franceses a serviço da França, nascido em São Paulo.', 'o nascido no exterior, filho de mãe brasileira, registrado em repartição brasileira competente.', 'o estrangeiro residente no Brasil há mais de 15 anos.', 'o português com residência permanente no Brasil.', 'o filho de estrangeiros nascido no exterior que se muda para o Brasil.'],
        'B', 'Art. 12, I, c. No caso dos filhos de diplomatas franceses, os pais estão a serviço do seu país, o que exclui a nacionalidade brasileira.'),
    ],
    flashcards: [
      ['Cargos privativos de nato', 'Presidente e Vice; Pres. Câmara; Pres. Senado; Ministro do STF; diplomata; oficial das Forças Armadas; Ministro da Defesa.'],
      ['Naturalização — língua portuguesa', '1 ano ininterrupto + idoneidade moral.'],
      ['Naturalização extraordinária', 'Mais de 15 anos ininterruptos, sem condenação penal, mediante requerimento.'],
      ['Perda da nacionalidade (2023)', 'Cancelamento da naturalização por fraude ou atentado à democracia; pedido expresso (sem gerar apatridia).'],
      ['Símbolos nacionais', 'Bandeira, hino, armas e selo.'],
    ],
  }),

  topico({
    id: 'dc-adm-publica',
    disciplina: 'constitucional',
    titulo: 'Administração Pública e servidores (arts. 37 a 41)',
    edital: 'CF, Título III, Capítulo VII, Seções I e II.',
    peso: 'altissima',
    incidencia: { 2023: 2, 2024: 3, 2025: 1 },
    comoCai: 'Princípios (LIMPE), concurso (validade de 2 anos + 2), teto remuneratório (inciso XI, caiu em 2025), acumulação de cargos, responsabilidade objetiva do Estado (§6º), mandato eletivo do servidor (art. 38), estabilidade e suas hipóteses de perda (art. 41).',
    resumo: `
### Princípios (art. 37, caput) — LIMPE

**L**egalidade, **I**mpessoalidade, **M**oralidade, **P**ublicidade, **E**ficiência.

### Concurso e cargos

- Cargos acessíveis a **brasileiros** e a **estrangeiros, na forma da lei** (I).
- Investidura depende de **concurso de provas ou de provas e títulos**, salvo **cargo em comissão** de livre nomeação e exoneração (II).
- **Validade do concurso:** **até 2 anos, prorrogável uma vez, por igual período** (III).
- Aprovado no prazo de validade tem **prioridade** sobre novos concursados (IV).
- **Funções de confiança:** **exclusivamente** servidores efetivos. **Cargos em comissão:** percentuais mínimos para servidores de carreira. Ambos só para **direção, chefia e assessoramento** (V).
- Direito à **livre associação sindical** (VI) e **greve** nos termos de **lei específica** (VII).
- **Reserva de vagas** para pessoas com deficiência (VIII). **Contratação temporária** por excepcional interesse público (IX).
- Desrespeito às regras de concurso → **nulidade do ato e punição** (§2º).

### Remuneração

- Fixada ou alterada **por lei específica**; **revisão geral anual**, sempre na mesma data e sem distinção de índices (X).
- **Teto (XI):** subsídio dos **Ministros do STF**. Nos **Estados**: Executivo → **Governador**; Legislativo → **Deputados Estaduais**; **Judiciário → Desembargadores do TJ**, limitado a **90,25%** do subsídio dos Ministros do STF (também vale para MP, Procuradores e Defensores).
- Vencimentos do Legislativo e do Judiciário **não podem ser superiores** aos do Executivo (XII).
- **Vedada vinculação ou equiparação** de remunerações (XIII). Acréscimos não se acumulam para acréscimos posteriores (XIV). **Irredutibilidade** (XV).

### Acumulação de cargos (XVI) — só com compatibilidade de horários

- **2 cargos de professor**;
- **1 de professor + 1 técnico ou científico**;
- **2 cargos ou empregos privativos de profissionais de saúde**, com profissão regulamentada.
- A proibição alcança empregos e funções em autarquias, fundações, empresas públicas, sociedades de economia mista e controladas (XVII).

### Outros parágrafos importantes

- **§1º Publicidade oficial:** caráter **educativo, informativo ou de orientação social**; **sem nomes, símbolos ou imagens** que caracterizem promoção pessoal.
- **§4º Improbidade:** **suspensão dos direitos políticos, perda da função, indisponibilidade dos bens e ressarcimento ao erário**, sem prejuízo da ação penal.
- **§6º Responsabilidade objetiva:** PJ de direito público e de direito privado **prestadoras de serviço público** respondem pelos danos que seus agentes, nessa qualidade, causarem a terceiros, com **direito de regresso** contra o agente em caso de **dolo ou culpa**.

### Servidor com mandato eletivo (art. 38)

| Mandato | Regra |
|---|---|
| Federal, estadual ou distrital | **afastado do cargo** |
| **Prefeito** | afastado, **pode optar** pela remuneração |
| **Vereador** | com **compatibilidade de horários**: acumula (recebe as duas); sem compatibilidade: como Prefeito |
| Tempo de serviço | conta para tudo, **exceto promoção por merecimento** |

### Servidores (arts. 39 a 41)

- Aplicam-se aos servidores vários direitos do art. 7º (salário mínimo, 13º, noturno, jornada, repouso, hora extra, férias + 1/3, licença-gestante e paternidade…).
- **Aposentadoria compulsória:** **70 anos**, ou **75 anos** na forma de lei complementar (hoje, 75).
- **Professor** (educação infantil, fundamental e médio): idade mínima **reduzida em 5 anos**.

### Estabilidade (art. 41)

- **Estável após 3 anos** de efetivo exercício, nomeado por **concurso** para cargo **efetivo**.
- Condição: **avaliação especial de desempenho** por comissão (§4º).
- **Perde o cargo** só por: **sentença judicial transitada em julgado**; **processo administrativo** com ampla defesa; **avaliação periódica de desempenho** (lei complementar), com ampla defesa.
- Demissão invalidada por sentença → **reintegração**; o ocupante da vaga, se estável, é **reconduzido** (sem indenização), aproveitado em outro cargo ou posto em disponibilidade.
- Cargo extinto ou desnecessário → **disponibilidade com remuneração proporcional** ao tempo de serviço.
`,
    links: [CF],
    questoes: [
      q('O prazo de validade do concurso público será de',
        ['até 1 ano, prorrogável uma vez.', 'até 2 anos, prorrogável uma vez, por igual período.', '2 anos, prorrogável duas vezes.', '4 anos, improrrogável.', 'até 3 anos, prorrogável por 1 ano.'],
        'B', 'Art. 37, III.'),
      q('No âmbito do Poder Judiciário estadual, o teto remuneratório é o subsídio dos',
        ['Ministros do STF, integralmente.', 'Desembargadores do Tribunal de Justiça, limitado a 90,25% do subsídio dos Ministros do STF.', 'Governadores.', 'Deputados Estaduais.', 'Juízes de primeiro grau.'],
        'B', 'Art. 37, XI.', 'Prova 2025, questão 34'),
      q('É permitida a acumulação remunerada de cargos públicos, havendo compatibilidade de horários, no caso de',
        ['dois cargos técnicos.', 'um cargo de professor com outro técnico ou científico.', 'dois cargos administrativos.', 'um cargo de escrevente e outro de oficial de justiça.', 'qualquer cargo com um emprego público.'],
        'B', 'Art. 37, XVI, b.'),
      q('As pessoas jurídicas de direito público e as de direito privado prestadoras de serviços públicos responderão pelos danos que seus agentes, nessa qualidade, causarem a terceiros,',
        ['somente se provada a culpa do agente.', 'assegurado o direito de regresso contra o responsável nos casos de dolo ou culpa.', 'sem direito de regresso.', 'apenas se o dano for patrimonial.', 'somente após condenação criminal do agente.'],
        'B', 'Art. 37, §6º: responsabilidade objetiva do Estado; regresso contra o agente com dolo ou culpa.', 'Prova 2024, questão 50'),
      q('Servidor público eleito vereador, havendo compatibilidade de horários,',
        ['será afastado do cargo, sem remuneração.', 'perceberá as vantagens de seu cargo, sem prejuízo da remuneração do cargo eletivo.', 'deverá optar por uma das remunerações.', 'terá de pedir exoneração.', 'ficará em disponibilidade.'],
        'B', 'Art. 38, III.'),
      q('O servidor público estável perderá o cargo',
        ['por decisão do chefe imediato.', 'em virtude de sentença judicial transitada em julgado, mediante processo administrativo com ampla defesa ou por avaliação periódica de desempenho, na forma de lei complementar.', 'somente por sentença criminal.', 'por simples conveniência da Administração.', 'após 3 faltas injustificadas.'],
        'B', 'Art. 41, §1º.', 'Prova 2023, questão 48'),
      q('Os vencimentos dos cargos do Poder Legislativo e do Poder Judiciário',
        ['podem ser superiores aos do Executivo.', 'não poderão ser superiores aos pagos pelo Poder Executivo.', 'devem ser equiparados aos do Executivo.', 'são fixados por decreto.', 'são vinculados ao salário mínimo.'],
        'B', 'Art. 37, XII.', 'Prova 2024, questão 49'),
    ],
    flashcards: [
      ['LIMPE', 'Legalidade, Impessoalidade, Moralidade, Publicidade, Eficiência.'],
      ['Validade do concurso', 'Até 2 anos, prorrogável uma vez por igual período.'],
      ['Funções de confiança', 'Exclusivamente para servidores efetivos.'],
      ['Teto no Judiciário estadual', 'Desembargadores do TJ, até 90,25% do subsídio do STF.'],
      ['Acumulação permitida', '2 professor; professor + técnico/científico; 2 de saúde regulamentada.'],
      ['Responsabilidade do Estado (§6º)', 'Objetiva, com regresso contra o agente por dolo ou culpa.'],
      ['Servidor eleito Prefeito', 'Afastado, pode optar pela remuneração.'],
      ['Servidor eleito Vereador', 'Com compatibilidade, acumula; sem, segue regra do Prefeito.'],
      ['Estabilidade', '3 anos + avaliação especial de desempenho.'],
      ['Perda do cargo do estável', 'Sentença transitada; PAD; avaliação periódica (LC).'],
      ['Aposentadoria compulsória', '70 anos, ou 75 na forma de LC (hoje 75).'],
    ],
  }),

  topico({
    id: 'dc-judiciario',
    disciplina: 'constitucional',
    titulo: 'Órgãos do Poder Judiciário (art. 92)',
    edital: 'CF, art. 92.',
    peso: 'media',
    incidencia: { 2023: 1, 2024: 0, 2025: 0 },
    comoCai: 'Lista dos órgãos (incluindo o CNJ), sede na Capital Federal e jurisdição nacional. Caiu em 2023; ficou de fora em 2024 e 2025, por isso pode voltar.',
    resumo: `
### Art. 92 — são órgãos do Poder Judiciário

1. **Supremo Tribunal Federal** (STF)
2. **Conselho Nacional de Justiça** (CNJ) — inciso I-A
3. **Superior Tribunal de Justiça** (STJ)
4. **Tribunal Superior do Trabalho** (TST) — inciso II-A
5. **Tribunais Regionais Federais e Juízes Federais**
6. **Tribunais e Juízes do Trabalho**
7. **Tribunais e Juízes Eleitorais**
8. **Tribunais e Juízes Militares**
9. **Tribunais e Juízes dos Estados, do DF e Territórios**

### Parágrafos

- §1º **STF, CNJ e Tribunais Superiores** têm **sede na Capital Federal**.
- §2º **STF e Tribunais Superiores** têm **jurisdição em todo o território nacional**.

> **Pegadinhas:** o **CNJ é órgão do Judiciário**, mas **não tem jurisdição** (função administrativa e de controle) — por isso o §2º não o menciona. **Não são órgãos do Judiciário:** Ministério Público, Defensoria, Tribunal de Contas, OAB, Polícia.
`,
    links: [CF],
    questoes: [
      q('NÃO é órgão do Poder Judiciário, segundo o art. 92 da Constituição:',
        ['o Conselho Nacional de Justiça.', 'o Tribunal Superior do Trabalho.', 'o Tribunal de Contas da União.', 'os Tribunais e Juízes Militares.', 'os Tribunais e Juízes Eleitorais.'],
        'C', 'O TCU auxilia o Legislativo no controle externo; não integra o Judiciário.'),
      q('Têm sede na Capital Federal',
        ['apenas o STF.', 'o STF, o Conselho Nacional de Justiça e os Tribunais Superiores.', 'todos os tribunais do país.', 'o STF e os Tribunais Regionais Federais.', 'apenas os Tribunais Superiores.'],
        'B', 'Art. 92, §1º.', 'Prova 2023, questão 50'),
      q('Têm jurisdição em todo o território nacional',
        ['o STF e os Tribunais Superiores.', 'o CNJ e o STF.', 'todos os Tribunais de Justiça.', 'os Tribunais Regionais Federais.', 'apenas o STF.'],
        'A', 'Art. 92, §2º. O CNJ não tem jurisdição.'),
    ],
    flashcards: [
      ['CNJ é órgão do Judiciário?', 'Sim (art. 92, I-A), mas sem jurisdição.'],
      ['Sede na Capital Federal', 'STF, CNJ e Tribunais Superiores.'],
      ['Jurisdição nacional', 'STF e Tribunais Superiores.'],
      ['Tribunal de Contas é órgão do Judiciário?', 'Não.'],
    ],
  }),
];
