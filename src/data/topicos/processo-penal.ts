import { q, topico } from '../types';

const CPP = { label: 'Código de Processo Penal (Planalto)', url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm' };
const L9099 = { label: 'Lei 9.099/1995 (Planalto)', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9099.htm' };

export const processoPenal = [
  topico({
    id: 'pp-sujeitos',
    disciplina: 'processo-penal',
    titulo: 'Juiz, Ministério Público, acusado e defensor; suspeição dos serventuários',
    edital: 'CPP, arts. 251 a 258; 261 a 267; 274.',
    peso: 'altissima',
    incidencia: { 2023: 3, 2024: 3, 2025: 2 },
    comoCai: 'É o assunto de Processo Penal que MAIS cai: diferenciar impedimento (art. 252) de suspeição (art. 254), o abandono do processo pelo defensor (art. 265, multa de 10 a 100 salários mínimos) e a extensão da suspeição aos serventuários (art. 274).',
    resumo: `
### Impedimento (art. 252) — o juiz NÃO pode atuar

O juiz não poderá exercer jurisdição no processo em que:
1. tiver funcionado seu **cônjuge ou parente** (consanguíneo ou afim, linha reta ou colateral **até o 3º grau**) como defensor, advogado, MP, autoridade policial, auxiliar da justiça ou perito;
2. **ele próprio** tiver desempenhado qualquer dessas funções ou servido como **testemunha**;
3. tiver funcionado como juiz de **outra instância**, pronunciando-se sobre a questão;
4. ele, cônjuge ou parente até o 3º grau for **parte ou diretamente interessado**.

**Art. 253:** em órgãos colegiados, não podem atuar no mesmo processo juízes parentes entre si até o 3º grau.

### Suspeição (art. 254) — o juiz deve se declarar; se não o fizer, as partes podem recusá-lo

1. **amigo íntimo ou inimigo capital** de qualquer das partes;
2. ele, cônjuge, ascendente ou descendente responder a processo por **fato análogo** com controvérsia sobre ser crime;
3. ele, cônjuge ou parente até o 3º grau sustentar demanda ou responder a processo que será julgado por qualquer das partes;
4. tiver **aconselhado** qualquer das partes;
5. for **credor ou devedor, tutor ou curador** de qualquer das partes;
6. for **sócio, acionista ou administrador** de sociedade interessada.

> **Memorize a lógica:** impedimento = fatos **objetivos dentro do processo** (quem atuou nele). Suspeição = relações **pessoais/subjetivas com as partes** (amizade, inimizade, dívida, conselho).

- **Art. 255:** parentesco por afinidade cessa com a dissolução do casamento, **salvo se houver descendentes**; mesmo sem descendentes, **sogro, padrasto, cunhado, genro e enteado** continuam impedidos.
- **Art. 256:** não se reconhece suspeição quando a parte **injuria o juiz** ou cria de propósito o motivo.

### Ministério Público

- **Art. 257:** promover **privativamente** a ação penal pública e fiscalizar a execução da lei.
- **Art. 258:** MP não funciona onde o juiz ou parte for seu cônjuge ou parente até o 3º grau; aplicam-se ao MP as regras de suspeição e impedimento dos juízes.

### Acusado e defensor

- **Art. 261:** **nenhum acusado**, ainda que ausente ou foragido, será processado ou julgado **sem defensor**. Defesa por defensor público ou dativo: sempre por **manifestação fundamentada**.
- **Art. 262:** ao acusado **menor** dar-se-á curador.
- **Art. 263:** sem advogado, o juiz nomeia defensor, mas o acusado pode **a qualquer tempo** nomear outro de confiança ou defender-se sozinho se for habilitado. Se **não for pobre**, paga os honorários do dativo.
- **Art. 265:** o defensor **não pode abandonar** o processo sem motivo imperioso comunicado previamente ao juiz, sob pena de **multa de 10 a 100 salários mínimos**.
  - §1º A audiência pode ser **adiada** se o defensor, por motivo justificado, não puder comparecer.
  - §2º Cabe ao defensor **provar o impedimento até a abertura da audiência**; se não provar, o juiz não adia e **nomeia defensor substituto**, ainda que só para aquele ato.
- **Art. 266:** a constituição de defensor **independe de procuração** se o acusado o indicar **no interrogatório**.
- **Art. 267:** **parentes do juiz** não funcionam como defensores (nos termos do art. 252).

### Serventuários (art. 274)

As regras de **suspeição dos juízes estendem-se aos serventuários e funcionários da justiça** (ou seja, ao escrevente!), no que for aplicável.
`,
    links: [CPP],
    questoes: [
      q('De acordo com o CPP, o juiz está IMPEDIDO de atuar no processo em que',
        ['for amigo íntimo do réu.', 'tiver aconselhado uma das partes.', 'ele próprio tiver servido como testemunha.', 'for credor de uma das partes.', 'for inimigo capital da vítima.'],
        'C', 'Servir como testemunha no mesmo processo é impedimento (art. 252, II). As demais são causas de suspeição (art. 254).', 'Provas 2023, 2024 e 2025'),
      q('O defensor que abandona o processo sem motivo imperioso e sem comunicar previamente o juiz fica sujeito a',
        ['advertência verbal.', 'multa de 1 a 10 salários mínimos.', 'multa de 10 a 100 salários mínimos, sem prejuízo das demais sanções.', 'suspensão automática da OAB por 30 dias.', 'prisão administrativa.'],
        'C', 'Art. 265, caput.', 'Prova 2025, questão 22'),
      q('O defensor avisa que não poderá comparecer à audiência por motivo justificado, mas não comprova o impedimento até a abertura do ato. Nesse caso, o juiz',
        ['deve adiar a audiência obrigatoriamente.', 'não adiará o ato e nomeará defensor substituto, ainda que provisoriamente ou só para aquele ato.', 'decretará a revelia do acusado.', 'suspenderá o processo por 30 dias.', 'aplicará multa ao acusado.'],
        'B', 'Art. 265, §2º.', 'Prova 2024, questão 32'),
      q('Escrevente que é amigo íntimo do réu',
        ['pode atuar normalmente, pois as regras de suspeição só valem para juízes.', 'submete-se às prescrições sobre suspeição dos juízes, no que lhe for aplicável.', 'deve ser removido de ofício da comarca.', 'só fica impedido se for parente do réu.', 'deve comunicar o fato ao MP, que decidirá.'],
        'B', 'Art. 274: as prescrições sobre suspeição dos juízes estendem-se aos serventuários e funcionários da justiça.', 'Prova 2024, questão 33'),
      q('Sobre o acusado e seu defensor, é correto afirmar que',
        ['o acusado foragido pode ser julgado sem defensor.', 'a constituição de defensor depende sempre de procuração escrita.', 'o acusado que não for pobre pagará os honorários do defensor dativo, arbitrados pelo juiz.', 'o acusado não pode substituir o defensor nomeado pelo juiz.', 'o parente do juiz pode funcionar como defensor se houver concordância do MP.'],
        'C', 'Art. 263, parágrafo único. Nas outras: ninguém é julgado sem defensor (art. 261); a procuração é dispensada se o defensor for indicado no interrogatório (art. 266); o acusado pode trocar o defensor a qualquer tempo (art. 263); parente do juiz não pode ser defensor (art. 267).'),
      q('A dissolução do casamento que gerou o parentesco por afinidade, sem descendentes,',
        ['faz cessar qualquer impedimento.', 'não impede que funcione como juiz o sogro de quem for parte no processo.', 'faz cessar o impedimento, mas não alcança o sogro, padrasto, cunhado, genro ou enteado de quem for parte.', 'só produz efeito após 5 anos.', 'é irrelevante para impedimento e suspeição.'],
        'C', 'Art. 255.'),
    ],
    flashcards: [
      ['Impedimento (252) — ideia', 'Fatos objetivos no processo: parente ou o próprio juiz atuou nele, ou é parte.'],
      ['Suspeição (254) — ideia', 'Relação pessoal com as partes: amizade íntima, inimizade capital, conselho, dívida, sociedade.'],
      ['Grau de parentesco no impedimento', 'Até o 3º grau, inclusive.'],
      ['Abandono do processo pelo defensor', 'Multa de 10 a 100 salários mínimos.'],
      ['Defensor impedido de comparecer', 'Deve provar até a abertura da audiência; senão, juiz nomeia substituto.'],
      ['Defensor indicado no interrogatório', 'Dispensa procuração (art. 266).'],
      ['Art. 274', 'Suspeição dos juízes estende-se aos serventuários e funcionários da justiça.'],
      ['Acusado ausente ou foragido', 'Nunca é julgado sem defensor (art. 261).'],
    ],
  }),

  topico({
    id: 'pp-citacoes',
    disciplina: 'processo-penal',
    titulo: 'Citações e intimações no processo penal',
    edital: 'CPP, arts. 351 a 372.',
    peso: 'alta',
    incidencia: { 2023: 1, 2024: 1, 2025: 1 },
    comoCai: 'Caiu em todas as provas: citação do militar, do funcionário público, do preso; citação por edital (prazo de 15 dias) e suspensão do processo (art. 366); citação por hora certa (art. 362).',
    resumo: `
### Formas de citação

| Situação | Como se cita |
|---|---|
| Réu no território do juiz | **mandado** (art. 351) |
| Réu em outra comarca | **carta precatória** (art. 353) — pode ser "itinerante": se o réu estiver em outro lugar, a precatória segue para lá |
| Réu no estrangeiro, em lugar sabido | **carta rogatória**, suspendendo a prescrição até o cumprimento (art. 368) |
| **Militar** | por intermédio do **chefe do respectivo serviço** (art. 358) |
| **Funcionário público** | citado normalmente, mas o dia do comparecimento é **notificado a ele e ao chefe da repartição** (art. 359) |
| **Réu preso** | **pessoalmente** (art. 360) |
| Réu que **se oculta** | **hora certa**, na forma do CPC (art. 362); se não comparecer, recebe **defensor dativo** |
| Réu **não encontrado** | **edital com prazo de 15 dias** (art. 361) |

### Requisitos da citação por mandado (art. 357)

1. **Leitura do mandado** pelo oficial ao citando e **entrega da contrafé** (com dia e hora da citação).
2. **Declaração do oficial**, na certidão, da entrega da contrafé e de sua aceitação ou recusa.

### Art. 366 — réu citado por edital que não aparece

Se o acusado citado por **edital** não comparecer **nem constituir advogado**:
- **suspendem-se o processo e o prazo prescricional**;
- o juiz pode determinar **produção antecipada de provas urgentes**;
- e, se for o caso, decretar **prisão preventiva** (art. 312).

> **Compare:** se o réu foi citado **pessoalmente** (ou por hora certa) e não comparece, o processo **segue sem ele** (revelia — art. 367). Também segue se mudar de endereço sem avisar o juízo.

### Formação do processo (art. 363)

O processo **completa sua formação** quando realizada a **citação do acusado**. Se o acusado citado por edital comparecer **em qualquer tempo**, o processo segue o rito normal (arts. 394 e seguintes).

### Intimações (art. 370)

- Seguem, no que couber, as regras da citação.
- **Defensor constituído, advogado do querelante e do assistente:** por **publicação** no órgão oficial, **incluindo o nome do acusado**, sob pena de nulidade (§1º).
- **MP e defensor nomeado (dativo/público):** intimação **pessoal** (§4º).

### Art. 372

Adiada a instrução, o juiz marca **desde logo**, na presença das partes e testemunhas, o dia e hora do prosseguimento, lavrando termo nos autos.
`,
    links: [CPP],
    questoes: [
      q('A citação do militar será feita',
        ['por edital, com prazo de 15 dias.', 'por intermédio do chefe do respectivo serviço.', 'por carta com aviso de recebimento.', 'por hora certa.', 'pessoalmente, sem qualquer comunicação ao comando.'],
        'B', 'Art. 358.', 'Prova 2025, questão 23'),
      q('Quando o acusado for funcionário público, o dia designado para comparecer em juízo será',
        ['comunicado somente a ele.', 'notificado a ele e ao chefe de sua repartição.', 'publicado em edital.', 'comunicado apenas ao chefe da repartição.', 'informado por telefone.'],
        'B', 'Art. 359.'),
      q('Réu citado por edital que não comparece nem constitui advogado. De acordo com o art. 366 do CPP,',
        ['o processo segue à revelia.', 'ficam suspensos o processo e o curso do prazo prescricional, podendo o juiz determinar a produção antecipada de provas urgentes.', 'o juiz nomeia defensor dativo e o processo prossegue normalmente.', 'o processo é extinto sem julgamento de mérito.', 'a prescrição corre normalmente.'],
        'B', 'Art. 366. Pode também ser decretada prisão preventiva, se presentes os requisitos.'),
      q('Verificando que o réu se oculta para não ser citado, o oficial de justiça',
        ['devolverá o mandado para citação por edital.', 'certificará a ocorrência e procederá à citação com hora certa.', 'poderá arrombar a residência.', 'solicitará a prisão do réu.', 'citará qualquer vizinho em nome do réu.'],
        'B', 'Art. 362. Completada a citação com hora certa e não comparecendo o acusado, será nomeado defensor dativo.', 'Prova 2024, questão 34'),
      q('O prazo do edital de citação do réu não encontrado é de',
        ['5 dias.', '10 dias.', '15 dias.', '30 dias.', '60 dias.'],
        'C', 'Art. 361.'),
      q('A intimação do defensor constituído será feita',
        ['pessoalmente, por oficial de justiça.', 'por publicação no órgão oficial, incluindo, sob pena de nulidade, o nome do acusado.', 'por telefone.', 'sempre por carta registrada.', 'somente na audiência.'],
        'B', 'Art. 370, §1º. MP e defensor nomeado são intimados pessoalmente (§4º).'),
    ],
    flashcards: [
      ['Citação do militar', 'Por intermédio do chefe do respectivo serviço (358).'],
      ['Citação do funcionário público', 'Notifica-se ele e o chefe da repartição (359).'],
      ['Citação do réu preso', 'Pessoal (360).'],
      ['Réu que se oculta', 'Citação por hora certa (362); se não vier, defensor dativo.'],
      ['Prazo do edital de citação', '15 dias (361).'],
      ['Art. 366', 'Citado por edital, ausente e sem advogado: suspende processo e prescrição.'],
      ['Intimação do MP e do defensor nomeado', 'Pessoal.'],
      ['Réu no estrangeiro, lugar sabido', 'Carta rogatória; suspende a prescrição.'],
    ],
  }),

  topico({
    id: 'pp-procedimentos',
    disciplina: 'processo-penal',
    titulo: 'Procedimentos comum ordinário e sumário',
    edital: 'CPP, arts. 394 a 405 e 531 a 538.',
    peso: 'alta',
    incidencia: { 2023: 0, 2024: 1, 2025: 1 },
    comoCai: 'Qual rito usar (pena máxima de 4 anos é o divisor), prazo de 10 dias para a resposta à acusação, hipóteses de absolvição sumária, número de testemunhas (8 no ordinário, 5 no sumário) e prazos de audiência (60 × 30 dias).',
    resumo: `
### Qual procedimento? (art. 394, §1º)

| Rito | Quando |
|---|---|
| **Ordinário** | pena máxima **igual ou superior a 4 anos** |
| **Sumário** | pena máxima **inferior a 4 anos** |
| **Sumaríssimo** | infrações de **menor potencial ofensivo** (pena máxima até 2 anos — Lei 9.099) |

### Passo a passo (ordinário e sumário)

1. **Denúncia ou queixa.** O juiz pode **rejeitá-la** (art. 395) se: inepta; faltar pressuposto processual ou condição da ação; faltar **justa causa**.
2. Se não rejeitar, **recebe** e manda **citar** o acusado para **resposta escrita em 10 dias** (art. 396).
   - Citado por edital: o prazo corre do **comparecimento pessoal** do acusado ou do defensor constituído.
3. **Resposta à acusação** (art. 396-A): preliminares, documentos, provas, **rol de testemunhas**. Se não apresentada no prazo, o juiz **nomeia defensor**, com vista por 10 dias.
4. **Absolvição sumária** (art. 397) quando houver, de forma **manifesta**:
   - causa excludente da **ilicitude**;
   - causa excludente da **culpabilidade** (**salvo inimputabilidade**);
   - o fato **evidentemente não constitui crime**;
   - **extinção da punibilidade**.
5. **Audiência de instrução e julgamento** (art. 400): ofendido → testemunhas de acusação → testemunhas de defesa → peritos → acareações → reconhecimento → **interrogatório do acusado por último** → debates → sentença.
6. **Debates orais:** **20 minutos** para cada parte, **prorrogáveis por mais 10** (assistente do MP: 10 minutos, e a defesa ganha igual tempo). Caso complexo: **memoriais** em 5 dias sucessivos e sentença em 10 dias.

### Ordinário × sumário

| | Ordinário | Sumário |
|---|---|---|
| Audiência em até | **60 dias** | **30 dias** |
| Testemunhas por parte | **até 8** | **até 5** |
| Debates | 20 + 10 min | 20 + 10 min |

- Não entram na conta as testemunhas que não prestam compromisso e as referidas.
- **Identidade física do juiz (art. 399, §2º):** o juiz que presidiu a instrução deve proferir a sentença.
- **Sumário (art. 535):** nenhum ato será adiado, salvo quando imprescindível a prova faltante (o juiz pode determinar condução coercitiva).
- **Art. 538:** quando o JECRIM remete o caso ao juízo comum (ex.: réu não encontrado para citação), segue-se o **procedimento sumário**.
`,
    links: [CPP],
    questoes: [
      q('Crime com pena máxima de 4 anos de reclusão seguirá o procedimento',
        ['sumaríssimo.', 'sumário.', 'ordinário.', 'especial do Júri.', 'da Lei 9.099/95.'],
        'C', 'Pena máxima igual ou superior a 4 anos → ordinário (art. 394, §1º, I).'),
      q('Recebida a denúncia no procedimento comum, o acusado será citado para responder à acusação, por escrito, no prazo de',
        ['5 dias.', '8 dias.', '10 dias.', '15 dias.', '20 dias.'],
        'C', 'Art. 396.', 'Prova 2025, questão 24'),
      q('NÃO autoriza a absolvição sumária (art. 397 do CPP):',
        ['existência manifesta de causa excludente da ilicitude.', 'o fato narrado evidentemente não constituir crime.', 'estar extinta a punibilidade do agente.', 'inimputabilidade do acusado.', 'existência manifesta de causa excludente da culpabilidade, como a coação moral irresistível.'],
        'D', 'O inciso II exclui expressamente a inimputabilidade: o inimputável não é absolvido sumariamente porque pode receber medida de segurança.'),
      q('No procedimento sumário, podem ser arroladas, por parte, até',
        ['3 testemunhas.', '5 testemunhas.', '8 testemunhas.', '10 testemunhas.', '12 testemunhas.'],
        'B', 'Art. 532. No ordinário são 8 (art. 401).'),
      q('Na audiência de instrução e julgamento do procedimento ordinário, o interrogatório do acusado ocorre',
        ['antes da oitiva do ofendido.', 'logo após as testemunhas de acusação.', 'ao final da instrução, depois das demais provas orais.', 'somente se o MP requerer.', 'antes dos esclarecimentos dos peritos.'],
        'C', 'Art. 400: o interrogatório é o último ato da instrução, como meio de defesa.'),
    ],
    flashcards: [
      ['Divisor ordinário × sumário', 'Pena máxima de 4 anos (≥ 4 ordinário; < 4 sumário).'],
      ['Prazo da resposta à acusação', '10 dias.'],
      ['Testemunhas: ordinário × sumário', '8 × 5 por parte.'],
      ['Audiência: ordinário × sumário', 'Até 60 dias × até 30 dias.'],
      ['Debates orais', '20 minutos, prorrogáveis por mais 10.'],
      ['Absolvição sumária — exceção', 'Não cabe por inimputabilidade.'],
      ['Interrogatório', 'Último ato da instrução.'],
      ['JECRIM manda para o juízo comum', 'Segue o rito sumário (538).'],
    ],
  }),

  topico({
    id: 'pp-juri',
    disciplina: 'processo-penal',
    titulo: 'Tribunal do Júri',
    edital: 'CPP, arts. 406 a 497.',
    peso: 'media',
    incidencia: { 2023: 1, 2024: 1, 2025: 0 },
    comoCai: 'Decisões do fim da 1ª fase (pronúncia, impronúncia, desclassificação, absolvição sumária) e o recurso cabível contra cada uma; intimação da pronúncia; números do plenário (25 jurados sorteados, 7 no Conselho de Sentença).',
    resumo: `
### Duas fases

1. **Sumário da culpa (juízo de admissibilidade)** — perante o juiz.
2. **Plenário** — julgamento pelos jurados.

### 1ª fase — números

- Resposta à acusação: **10 dias** (art. 406); até **8 testemunhas**.
- MP/querelante se manifesta sobre preliminares e documentos em **5 dias** (art. 409).
- Audiência em até **10 dias** (art. 410); debates de **20 min + 10**.
- Procedimento concluído em até **90 dias** (art. 412).

### Como termina a 1ª fase — e o recurso

| Decisão | Quando | Recurso |
|---|---|---|
| **Pronúncia** (413) | convencido da **materialidade** e de **indícios suficientes de autoria** | **RESE** (art. 581, IV) |
| **Impronúncia** (414) | não convencido da materialidade ou dos indícios | **Apelação** (art. 416) |
| **Absolvição sumária** (415) | provada a inexistência do fato; provado não ser o autor; fato não é crime; causa de isenção de pena ou exclusão do crime | **Apelação** (art. 416) |
| **Desclassificação** (419) | crime não é doloso contra a vida | **RESE** (art. 581, II) — remete ao juiz competente |

> **Impronúncia:** enquanto não extinta a punibilidade, pode haver **nova denúncia** se surgir **prova nova** (art. 414, parágrafo único).

### Intimação da pronúncia (art. 420)

- **Pessoalmente:** acusado, defensor nomeado e MP.
- **Por publicação:** defensor constituído, querelante e assistente do MP.
- **Por edital:** acusado **solto** que não for encontrado.

**Art. 421:** preclusa a pronúncia, os autos vão ao **juiz presidente do Júri**. Se surgir circunstância nova que altere a classificação do crime, o juiz manda os autos ao MP (§1º).

### 2ª fase — números do plenário

- Rol de até **5 testemunhas** para o plenário, em **5 dias** (art. 422).
- Júri: **juiz presidente + 25 jurados** sorteados; **7** formam o **Conselho de Sentença** (art. 447).
- Instalação com no mínimo **15 jurados** presentes (art. 463).
- **3 recusas imotivadas** por parte (art. 468).
- Debates: **1h30** para acusação e para defesa; **1h** de réplica e **1h** de tréplica (art. 477).
- Serviço do júri: cidadãos **maiores de 18 anos** de notória idoneidade; dispensa a pedido para **maiores de 70 anos**.
`,
    links: [CPP],
    questoes: [
      q('Contra a decisão de impronúncia cabe',
        ['recurso em sentido estrito.', 'apelação.', 'agravo em execução.', 'embargos infringentes.', 'nenhum recurso.'],
        'B', 'Art. 416: contra impronúncia e absolvição sumária cabe apelação. Contra pronúncia, RESE.'),
      q('A decisão de pronúncia será intimada pessoalmente',
        ['ao defensor constituído e ao assistente.', 'ao acusado, ao defensor nomeado e ao Ministério Público.', 'somente ao acusado.', 'somente ao MP.', 'por edital a todos.'],
        'B', 'Art. 420, I. Defensor constituído, querelante e assistente: por publicação (art. 420, II).', 'Prova 2024, questão 36'),
      q('Após a impronúncia, enquanto não extinta a punibilidade,',
        ['não pode haver nova acusação pelo mesmo fato.', 'pode ser formulada nova denúncia ou queixa se houver prova nova.', 'o réu deve ser absolvido de ofício.', 'o processo é remetido ao juiz singular.', 'o MP deve apelar obrigatoriamente.'],
        'B', 'Art. 414, parágrafo único.', 'Prova 2023, questão 35'),
      q('O Conselho de Sentença é formado por',
        ['5 jurados.', '7 jurados.', '12 jurados.', '15 jurados.', '25 jurados.'],
        'B', 'Dos 25 sorteados, 7 compõem o Conselho de Sentença (art. 447).'),
    ],
    flashcards: [
      ['Pronúncia — requisitos', 'Materialidade + indícios suficientes de autoria.'],
      ['Recurso contra pronúncia', 'RESE.'],
      ['Recurso contra impronúncia e absolvição sumária', 'Apelação (416).'],
      ['Prazo para concluir a 1ª fase', '90 dias.'],
      ['Jurados: sorteados / Conselho / mínimo para instalar', '25 / 7 / 15.'],
      ['Recusas imotivadas', '3 por parte.'],
      ['Tempo de debates no plenário', '1h30 cada parte; réplica e tréplica de 1h.'],
    ],
  }),

  topico({
    id: 'pp-recursos',
    disciplina: 'processo-penal',
    titulo: 'Restauração de autos, recursos, revisão criminal e habeas corpus',
    edital: 'CPP, arts. 541 a 548 e 574 a 667.',
    peso: 'media',
    incidencia: { 2023: 2, 2024: 0, 2025: 0 },
    comoCai: 'Prazos dos recursos (RESE e apelação: 5 dias; embargos de declaração: 2 dias), hipóteses de RESE, revisão criminal (a qualquer tempo, nunca para piorar) e restauração de autos.',
    resumo: `
### Regras gerais dos recursos

- **Recurso de ofício** (art. 574): da sentença que **concede habeas corpus**.
- **Art. 575:** recurso que não seguiu ou atrasou **por erro dos funcionários** não fica prejudicado.
- **Art. 576:** o **MP não pode desistir** de recurso que interpôs.
- **Art. 577:** podem recorrer MP, querelante, réu, seu procurador ou defensor; não se admite recurso de quem **não tem interesse**.
- **Fungibilidade (art. 579):** salvo **má-fé**, a parte não é prejudicada por interpor um recurso pelo outro.
- **Efeito extensivo (art. 580):** havendo concurso de agentes, a decisão do recurso de um réu aproveita aos outros, se não for por motivo exclusivamente pessoal.

### Prazos

| Recurso | Prazo |
|---|---|
| **RESE** | **5 dias** (razões em 2 dias); juízo de retratação em 2 dias |
| **Apelação** | **5 dias** (razões em 8 dias; contravenção: 3) |
| Apelação do assistente não habilitado | 15 dias, contados do fim do prazo do MP |
| **Embargos de declaração** | **2 dias** |
| Embargos infringentes e de nulidade | 10 dias (decisão não unânime de 2º grau desfavorável ao réu) |

### Algumas hipóteses de RESE (art. 581)

Decisão que: **não receber a denúncia**; concluir pela **incompetência**; **pronunciar** o réu; conceder, negar ou cassar **fiança**; indeferir ou revogar **preventiva**; conceder **liberdade provisória** ou **relaxar flagrante**; **julgar extinta a punibilidade**; **conceder ou negar habeas corpus**; **anular o processo**; denegar a apelação ou julgá-la deserta; recusar homologação de **acordo de não persecução penal**.

### Apelação (art. 593)

- Sentença de **condenação ou absolvição** de juiz singular.
- Decisões do **Júri** quando: nulidade posterior à pronúncia; sentença do juiz-presidente contrária à lei ou à decisão dos jurados; erro na pena; decisão dos jurados **manifestamente contrária à prova**.
- Se cabe apelação, **não cabe RESE**, ainda que se recorra de só parte da decisão (§4º).

### Revisão criminal (arts. 621 a 631)

- Cabe quando a condenação: contraria a **lei** ou a **evidência dos autos**; se baseia em **provas falsas**; ou surgem **novas provas de inocência** ou de circunstância que diminua a pena.
- Pode ser pedida **a qualquer tempo**, antes ou depois de extinta a pena.
- Pedem: o **próprio réu** ou procurador; se morto, **cônjuge, ascendente, descendente ou irmão**.
- Reiteração só com **novas provas**.
- **Nunca agrava** a pena; o tribunal pode alterar a classificação, absolver, modificar a pena ou anular o processo.

### Habeas corpus (arts. 647 e seguintes)

- Cabe contra violência ou coação ilegal na **liberdade de ir e vir**, **salvo punição disciplinar**.
- Pode ser impetrado por **qualquer pessoa**, em favor próprio ou de outro, e pelo **MP**. Juízes e tribunais podem concedê-lo **de ofício**.
- Coação ilegal (art. 648): sem justa causa; preso além do prazo; autoridade incompetente; cessou o motivo; negada fiança cabível; processo manifestamente nulo; punibilidade extinta.

### Restauração de autos (arts. 541 a 548)

Autos originais **extraviados ou destruídos** são **restaurados**. Até a decisão que os julgue restaurados, a **sentença condenatória em execução continua a produzir efeito**, se constar da guia arquivada no presídio ou de registro que torne sua existência inequívoca (art. 548).
`,
    links: [CPP],
    questoes: [
      q('O prazo para interpor apelação no processo penal é de',
        ['2 dias.', '5 dias.', '8 dias.', '10 dias.', '15 dias.'],
        'B', 'Art. 593. As razões são apresentadas em 8 dias (art. 600).'),
      q('Sobre a revisão criminal, é correto afirmar que',
        ['só pode ser pedida antes da extinção da pena.', 'pode agravar a pena se surgirem provas novas contra o réu.', 'pode ser requerida a qualquer tempo e não pode agravar a pena imposta.', 'só o MP pode pedi-la.', 'admite reiteração com os mesmos fundamentos.'],
        'C', 'Arts. 622 e 626, parágrafo único.', 'Prova 2023, questão 37'),
      q('Cabe recurso em sentido estrito da decisão que',
        ['condena o réu.', 'absolve o réu.', 'não recebe a denúncia.', 'impronuncia o réu.', 'absolve sumariamente no Júri.'],
        'C', 'Art. 581, I. Condenação e absolvição: apelação. Impronúncia e absolvição sumária: apelação (art. 416).'),
      q('Enquanto os autos extraviados não forem julgados restaurados, a sentença condenatória em execução',
        ['perde imediatamente o efeito.', 'continua a produzir efeito, desde que conste da guia arquivada no estabelecimento prisional ou de registro que torne sua existência inequívoca.', 'fica suspensa por 30 dias.', 'deve ser substituída por nova sentença.', 'só produz efeito se o réu concordar.'],
        'B', 'Art. 548.', 'Prova 2023, questão 36'),
      q('O habeas corpus NÃO é cabível',
        ['quando alguém estiver preso por mais tempo do que determina a lei.', 'quando o processo for manifestamente nulo.', 'em relação a punições disciplinares.', 'quando estiver extinta a punibilidade.', 'quando não houver justa causa.'],
        'C', 'Art. 647: salvo nos casos de punição disciplinar.'),
    ],
    flashcards: [
      ['Prazo do RESE', '5 dias (razões em 2).'],
      ['Prazo da apelação', '5 dias (razões em 8).'],
      ['Prazo dos embargos de declaração (CPP)', '2 dias.'],
      ['Fungibilidade recursal', 'Um recurso pelo outro vale, salvo má-fé (579).'],
      ['MP pode desistir do recurso?', 'Não (576).'],
      ['Revisão criminal — quando', 'A qualquer tempo, antes ou depois de extinta a pena; nunca agrava.'],
      ['HC contra punição disciplinar', 'Não cabe (647).'],
      ['Recurso de ofício', 'Da sentença que concede habeas corpus (574).'],
    ],
  }),

  topico({
    id: 'pp-jecrim',
    disciplina: 'processo-penal',
    titulo: 'Juizado Especial Criminal (Lei 9.099/95)',
    edital: 'Lei 9.099/1995, arts. 60 a 83; 88 e 89.',
    peso: 'alta',
    incidencia: { 2023: 1, 2024: 1, 2025: 1 },
    comoCai: 'Caiu em todas as provas: conceito de menor potencial ofensivo (pena máxima até 2 anos), transação penal (art. 76), suspensão condicional do processo (art. 89, pena MÍNIMA até 1 ano), citação no Juizado (sem edital), apelação em 10 dias (art. 82).',
    resumo: `
### Conceitos

- **Infração de menor potencial ofensivo (art. 61):** **contravenções** e **crimes com pena máxima até 2 anos**, cumulada ou não com multa.
- **Critérios (art. 62):** oralidade, informalidade, economia processual e celeridade; buscar **reparação do dano** e **pena não privativa de liberdade**.
- **Competência (art. 63):** lugar em que foi **praticada** a infração.

### Fase preliminar

- **Termo circunstanciado** (art. 69) no lugar do inquérito. Quem for logo ao Juizado ou se comprometer a ir **não é preso em flagrante nem paga fiança**.
- **Composição civil dos danos** (art. 74): homologada por **sentença irrecorrível**, vale como título executivo. Em ação **privada** ou **pública condicionada**, o acordo homologado = **renúncia** ao direito de queixa ou representação.
- Sem acordo, a vítima pode **representar verbalmente** na hora; se não o fizer, **não perde o direito** ainda (prazo legal de 6 meses).

### Transação penal (art. 76)

MP propõe **pena restritiva de direitos ou multa** imediata. **Não cabe** se o autor:
1. já foi **condenado por crime a pena privativa de liberdade**, por sentença definitiva;
2. já recebeu transação nos **últimos 5 anos**;
3. tiver antecedentes, conduta social ou personalidade desfavoráveis.

Aceita: **não gera reincidência**, só impede novo benefício por 5 anos; **não consta de certidão de antecedentes** e não tem efeitos civis. Cabe **apelação** da sentença.

### Procedimento sumaríssimo

- **Citação (art. 66):** **pessoal**, no próprio Juizado ou por mandado. **Não há citação por edital**: réu não encontrado → peças vão para o **juízo comum** (que adota o rito sumário).
- **Intimação (art. 67):** por correspondência com AR, entrega ao encarregado da recepção (PJ), oficial de justiça (sem mandado ou precatória) ou qualquer meio idôneo.
- Denúncia **oral**; caso complexo → juízo comum.

### Recursos (arts. 82 e 83)

- **Apelação** contra rejeição da denúncia e contra sentença: julgada por **turma de 3 juízes** de 1º grau; prazo de **10 dias**, por **petição escrita com razões**; resposta em **10 dias**. Se confirmada pelos próprios fundamentos, a **súmula do julgamento serve de acórdão**.
- **Embargos de declaração:** obscuridade, contradição ou omissão; **5 dias**, por escrito ou **oralmente**; **interrompem** o prazo para recurso.

### Art. 88 — representação

Dependem de **representação** a lesão corporal **leve** e a lesão corporal **culposa**.

### Suspensão condicional do processo (art. 89) — "sursis processual"

- Crimes com **pena MÍNIMA igual ou inferior a 1 ano** (dentro ou fora da Lei 9.099).
- MP propõe **ao oferecer a denúncia**; prazo de **2 a 4 anos**.
- Requisitos: acusado **não processado nem condenado por outro crime** + requisitos do sursis da pena (art. 77 do CP).
- Condições obrigatórias: reparar o dano (salvo impossibilidade); não frequentar certos lugares; não sair da comarca sem autorização; **comparecer mensalmente** em juízo.
- **Revogação obrigatória:** processado por **outro crime** ou não repara o dano sem justificativa.
- **Revogação facultativa:** processado por **contravenção** ou descumpre outra condição.
- Expirado o prazo sem revogação → **extinção da punibilidade**. **Não corre prescrição** durante a suspensão.

> **Pegadinha:** transação penal → **pena MÁXIMA** até 2 anos. Suspensão do processo → **pena MÍNIMA** até 1 ano.
`,
    links: [L9099],
    questoes: [
      q('Consideram-se infrações de menor potencial ofensivo',
        ['crimes com pena mínima de até 1 ano.', 'as contravenções penais e os crimes com pena máxima não superior a 2 anos, cumulada ou não com multa.', 'apenas as contravenções penais.', 'crimes com pena máxima de até 4 anos.', 'crimes culposos de qualquer natureza.'],
        'B', 'Art. 61.'),
      q('No Juizado Especial Criminal, não encontrado o acusado para citação,',
        ['será citado por edital.', 'será citado por hora certa.', 'o juiz encaminhará as peças ao juízo comum.', 'o processo será suspenso com o prazo prescricional.', 'será decretada a revelia.'],
        'C', 'Art. 66, parágrafo único. No Juizado não há citação por edital.', 'Prova 2023, questão 34'),
      q('A apelação contra sentença no Juizado Especial Criminal será interposta no prazo de',
        ['5 dias, por termo nos autos.', '10 dias, por petição escrita, da qual constarão as razões e o pedido.', '15 dias, com razões em 8 dias.', '2 dias, oralmente.', '30 dias.'],
        'B', 'Art. 82, §1º. A resposta também é em 10 dias (§2º).', 'Prova 2025, questão 25'),
      q('A suspensão condicional do processo (art. 89) pode ser proposta nos crimes cuja pena',
        ['máxima seja de até 2 anos.', 'mínima seja igual ou inferior a 1 ano.', 'máxima seja de até 4 anos.', 'mínima seja de até 2 anos.', 'seja exclusivamente de multa.'],
        'B', 'Art. 89. O período de prova é de 2 a 4 anos.', 'Prova 2024, questão 37'),
      q('Durante o período de suspensão condicional do processo,',
        ['a prescrição corre normalmente.', 'não corre a prescrição.', 'o acusado fica preso.', 'o processo é arquivado definitivamente.', 'a vítima perde o direito à reparação.'],
        'B', 'Art. 89, §6º.'),
      q('Será revogada OBRIGATORIAMENTE a suspensão condicional do processo se o beneficiário',
        ['vier a ser processado por contravenção.', 'deixar de comparecer uma vez ao fórum.', 'vier a ser processado por outro crime.', 'mudar de emprego.', 'casar-se.'],
        'C', 'Art. 89, §3º: processado por outro crime ou não reparar o dano sem justificativa. Contravenção ou descumprimento de outra condição: revogação facultativa (§4º).'),
      q('Os embargos de declaração no Juizado Especial Criminal',
        ['são opostos em 2 dias e suspendem o prazo recursal.', 'são opostos em 5 dias, por escrito ou oralmente, e interrompem o prazo para recurso.', 'só podem ser opostos por escrito, em 10 dias.', 'não são cabíveis.', 'são julgados pela turma recursal.'],
        'B', 'Art. 83, §§1º e 2º.'),
    ],
    flashcards: [
      ['Menor potencial ofensivo', 'Contravenções + crimes com pena MÁXIMA até 2 anos.'],
      ['Transação penal — impedimentos', 'Condenação definitiva a pena privativa por crime; transação nos últimos 5 anos; antecedentes desfavoráveis.'],
      ['Suspensão condicional do processo', 'Pena MÍNIMA ≤ 1 ano; prazo de 2 a 4 anos.'],
      ['Citação por edital no JECRIM', 'Não existe: remete ao juízo comum.'],
      ['Apelação no JECRIM', '10 dias, petição com razões; julgada por turma de 3 juízes.'],
      ['Embargos de declaração no JECRIM', '5 dias, escritos ou orais; interrompem o prazo.'],
      ['Dependem de representação (art. 88)', 'Lesão corporal leve e lesão culposa.'],
      ['Composição civil homologada (ação privada/condicionada)', 'Renúncia ao direito de queixa ou representação.'],
    ],
  }),
];
