import { q, topico } from '../types';

const CPC = { label: 'Código de Processo Civil (Planalto)', url: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm' };
const L9099 = { label: 'Lei 9.099/1995 (Planalto)', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9099.htm' };
const L12153 = { label: 'Lei 12.153/2009 (Planalto)', url: 'https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2009/lei/l12153.htm' };

export const processoCivil = [
  topico({
    id: 'pc-auxiliares',
    disciplina: 'processo-civil',
    titulo: 'Impedimento e suspeição; auxiliares da Justiça (escrivão e oficial de justiça)',
    edital: 'CPC, arts. 144 a 155.',
    peso: 'alta',
    incidencia: { 2023: 0, 2024: 2, 2025: 0 },
    comoCai: 'É a parte do CPC sobre o SEU futuro trabalho: incumbências do escrivão/chefe de secretaria (art. 152), ordem cronológica (art. 153), incumbências do oficial de justiça (art. 154) e responsabilidade civil (art. 155). Em 2024 caiu a ordem cronológica.',
    resumo: `
### Impedimento do juiz (art. 144) — principais hipóteses

O juiz não pode atuar no processo:
1. em que **interveio como mandatário** da parte, oficiou como **perito**, funcionou como **MP** ou foi **testemunha**;
2. de que conheceu em **outro grau de jurisdição**, tendo proferido decisão;
3. quando nele estiver postulando **seu cônjuge, companheiro ou parente até o 3º grau** como advogado, defensor ou MP (só se o advogado já estava no processo antes do juiz — §1º);
4. quando for **parte** ele próprio, cônjuge, companheiro ou parente até o 3º grau;
5. quando for **sócio ou membro de direção** de pessoa jurídica parte;
6. quando for **herdeiro presuntivo, donatário ou empregador** de qualquer das partes;
7. em que figure como parte **instituição de ensino** com a qual tenha emprego ou contrato;
8. *(inciso VIII foi declarado inconstitucional pelo STF em 2023)*;
9. quando **promover ação contra a parte ou seu advogado**.

### Suspeição do juiz (art. 145)

1. **amigo íntimo ou inimigo** de qualquer das partes **ou de seus advogados**;
2. que **receber presentes** de interessados, **aconselhar** alguma parte ou **subministrar meios** para as despesas do litígio;
3. quando a parte for **credora ou devedora** dele, do cônjuge/companheiro ou de parentes destes em linha reta até o 3º grau;
4. **interessado** no julgamento em favor de qualquer parte.
- Pode declarar-se suspeito por **foro íntimo**, sem dizer as razões (§1º).
- **Prazo para alegar:** **15 dias** do conhecimento do fato (art. 146).
- As causas valem também para **MP, auxiliares da justiça** e demais sujeitos imparciais (art. 148).

### Quem são os auxiliares da Justiça (art. 149)

Escrivão, **chefe de secretaria**, **oficial de justiça**, perito, depositário, administrador, intérprete, tradutor, mediador, conciliador judicial, partidor, distribuidor, contabilista e regulador de avarias (além de outros previstos nas normas de organização judiciária).

- Em cada comarca, no mínimo **tantos oficiais de justiça quantos sejam os juízos** (art. 151).

### Incumbências do escrivão ou chefe de secretaria (art. 152)

1. **Redigir** ofícios, mandados, cartas precatórias e demais atos do ofício;
2. **Efetivar ordens judiciais**, realizar **citações e intimações**;
3. **Comparecer às audiências** ou, não podendo, **designar servidor** para substituí-lo;
4. **Guardar os autos**, sem deixá-los sair do cartório, **exceto**: conclusão ao juiz; vista a procurador, Defensoria, MP ou Fazenda; remessa ao contabilista ou partidor; remessa a outro juízo por mudança de competência;
5. **Fornecer certidão** de qualquer ato ou termo, **independentemente de despacho**, respeitado o segredo de justiça;
6. Praticar **de ofício os atos meramente ordinatórios** (o juiz titular edita ato regulamentando).
- No impedimento do escrivão, o juiz convoca **substituto** ou nomeia **pessoa idônea** para o ato.

### Ordem cronológica (art. 153)

- O escrivão atende **preferencialmente à ordem cronológica** de recebimento para publicação e efetivação dos pronunciamentos judiciais.
- A lista fica **disponível para consulta pública** permanente.
- **Fora da regra:** atos **urgentes** (reconhecidos pelo juiz) e **preferências legais** — que têm lista própria, também em ordem cronológica.
- A parte preterida **reclama nos próprios autos**; o servidor presta informações em **2 dias**. Constatada a preterição: cumprimento **imediato** e **processo administrativo disciplinar** contra o servidor.

### Incumbências do oficial de justiça (art. 154)

1. Fazer **pessoalmente** citações, prisões, penhoras, arrestos, sempre que possível **na presença de 2 testemunhas**, certificando lugar, dia e hora;
2. Executar as ordens do juiz;
3. **Entregar o mandado em cartório** após cumpri-lo;
4. **Auxiliar o juiz na manutenção da ordem**;
5. Efetuar **avaliações**;
6. Certificar **proposta de autocomposição** apresentada pela parte — o juiz intima a outra parte para se manifestar em **5 dias**; **silêncio = recusa**.

### Responsabilidade (art. 155)

Escrivão, chefe de secretaria e oficial de justiça respondem **civil e regressivamente** quando: **recusarem-se, sem justo motivo, a cumprir no prazo** os atos; ou **praticarem ato nulo com dolo ou culpa**.
`,
    links: [CPC],
    questoes: [
      q('Incumbe ao escrivão ou ao chefe de secretaria, nos termos do CPC:',
        ['auxiliar o juiz na manutenção da ordem.', 'comparecer às audiências ou, não podendo fazê-lo, designar servidor para substituí-lo.', 'efetuar avaliações.', 'fazer pessoalmente as prisões.', 'certificar proposta de autocomposição feita durante diligência.'],
        'B', 'Art. 152, III. As demais são incumbências do oficial de justiça (art. 154).', 'Prova de 2018 e tema recorrente'),
      q('A parte que se considerar preterida na ordem cronológica de cumprimento dos atos pelo cartório poderá',
        ['impetrar mandado de segurança no tribunal.', 'reclamar, nos próprios autos, ao juiz do processo, que requisitará informações ao servidor, a serem prestadas em 2 dias.', 'pedir a remoção do servidor à Corregedoria.', 'aguardar a correição anual.', 'requerer a anulação do processo.'],
        'B', 'Art. 153, §4º. Constatada a preterição, o juiz manda cumprir imediatamente e instaurar PAD contra o servidor (§5º).', 'Prova 2024, questão 38'),
      q('O escrivão NÃO pode permitir que os autos saiam do cartório, EXCETO quando',
        ['a parte sem advogado pedir.', 'devam ser remetidos ao contabilista ou ao partidor.', 'um estagiário pedir carga.', 'o oficial de justiça solicitar.', 'houver pedido de qualquer interessado.'],
        'B', 'Art. 152, IV: conclusão ao juiz; vista a procurador, Defensoria, MP ou Fazenda; contabilista ou partidor; remessa a outro juízo por mudança de competência.'),
      q('Certificada pelo oficial de justiça proposta de autocomposição feita por uma das partes, o juiz intimará a parte contrária para manifestar-se no prazo de',
        ['2 dias, entendendo-se o silêncio como aceitação.', '5 dias, entendendo-se o silêncio como recusa.', '10 dias, suspendendo-se o processo.', '15 dias, entendendo-se o silêncio como aceitação.', '48 horas.'],
        'B', 'Art. 154, parágrafo único.'),
      q('É causa de SUSPEIÇÃO do juiz (e não de impedimento):',
        ['ter funcionado como perito no processo.', 'ser parte no processo seu cônjuge.', 'ser amigo íntimo do advogado de uma das partes.', 'ter proferido decisão no processo em outro grau de jurisdição.', 'ser herdeiro presuntivo de uma das partes.'],
        'C', 'Art. 145, I: amigo íntimo ou inimigo de qualquer das partes ou de seus advogados. As demais estão no art. 144 (impedimento).'),
      q('O escrivão e o oficial de justiça são responsáveis, civil e regressivamente, quando',
        ['o juiz atrasar a sentença.', 'praticarem ato nulo com dolo ou culpa.', 'a parte perder o prazo.', 'o processo for anulado por erro do advogado.', 'houver greve dos servidores.'],
        'B', 'Art. 155, II. Também quando se recusarem, sem justo motivo, a cumprir no prazo os atos impostos (inciso I).'),
    ],
    flashcards: [
      ['Prazo para alegar impedimento/suspeição (CPC)', '15 dias do conhecimento do fato.'],
      ['Suspeição: amizade com quem?', 'Com as partes OU com seus advogados.'],
      ['Escrivão — certidões', 'Fornece independentemente de despacho, respeitado o segredo.'],
      ['Escrivão não pode ir à audiência', 'Designa servidor para substituí-lo.'],
      ['Ordem cronológica — exceções', 'Atos urgentes e preferências legais.'],
      ['Preterição na ordem cronológica', 'Reclamação nos autos; informações em 2 dias; PAD se confirmada.'],
      ['Oficial de justiça — testemunhas', 'Sempre que possível, 2 testemunhas.'],
      ['Proposta de acordo certificada pelo oficial', 'Outra parte tem 5 dias; silêncio = recusa.'],
    ],
  }),

  topico({
    id: 'pc-atos',
    disciplina: 'processo-civil',
    titulo: 'Atos processuais: forma, tempo, lugar, prazos e comunicação',
    edital: 'CPC, arts. 188 a 275.',
    peso: 'altissima',
    incidencia: { 2023: 1, 2024: 0, 2025: 1 },
    comoCai: 'Horário dos atos (6h às 20h), atos em férias e feriados, contagem de prazo em dias úteis, suspensão de 20/12 a 20/01, prazos do juiz e do serventuário (1 e 5 dias), início dos prazos (art. 231), citação por hora certa e por edital. Em 2025: penhora fora do horário + inviolabilidade do domicílio.',
    resumo: `
### Forma

- **Instrumentalidade (art. 188):** atos independem de forma, salvo exigência legal; valem se atingirem a finalidade.
- **Segredo de justiça (art. 189):** interesse público ou social; **casamento, divórcio, união estável, filiação, alimentos e guarda**; dados protegidos pela intimidade; **arbitragem** com confidencialidade comprovada. Consulta e certidões: só **partes e procuradores**; terceiro com interesse jurídico pode pedir certidão do **dispositivo** da sentença.
- **Língua portuguesa** obrigatória; documento estrangeiro só com **tradução juramentada** (ou via diplomática).
- **Cotas marginais ou interlineares** são proibidas: o juiz manda riscar e aplica multa de **meio salário mínimo** (art. 202).
- **Sem espaços em branco, entrelinhas, emendas ou rasuras**, salvo se ressalvadas (art. 211).

### Pronunciamentos do juiz (art. 203)

- **Sentença:** põe fim à fase de conhecimento ou extingue a execução (arts. 485 e 487).
- **Decisão interlocutória:** qualquer outra decisão.
- **Despacho:** demais pronunciamentos (sem conteúdo decisório).
- **Atos meramente ordinatórios** (juntada, vista obrigatória): o **servidor pratica de ofício**; o juiz revê se necessário.
- **Acórdão:** julgamento colegiado dos tribunais.

### Autos (arts. 206 a 208)

O escrivão **autua** a petição inicial (juízo, natureza, número, partes, data), **numera e rubrica** as folhas; termos de juntada, vista e conclusão são **notas datadas e rubricadas** pelo escrivão.

### Tempo (arts. 212 a 216)

- Atos em **dias úteis, das 6h às 20h**.
- Atos iniciados antes das 20h podem terminar depois se o adiamento prejudicar.
- **Citações, intimações e penhoras** podem ser feitas **em férias, feriados ou fora do horário**, **sem autorização judicial**, respeitada a **inviolabilidade do domicílio** (CF, art. 5º, XI: à noite, só com consentimento).
- **Peticionamento eletrônico:** até as **24h** do último dia (horário do juízo).
- Em férias e feriados só se praticam: os atos acima e a **tutela de urgência**.
- **Correm nas férias** (onde houver): jurisdição voluntária e conservação de direitos, **alimentos**, nomeação/remoção de **tutor e curador**.
- **Feriados forenses:** sábados, domingos e dias sem expediente.

### Prazos

- **Prazo da parte sem previsão:** **5 dias** (art. 218, §3º). Comparecimento sem prazo fixado: após **48 horas**.
- **Ato antes do início do prazo** é **tempestivo**.
- Contagem **só em dias úteis** (prazos processuais — art. 219).
- **Suspensão de 20 de dezembro a 20 de janeiro**, inclusive; sem audiências nem sessões (art. 220).
- **Exclui o dia do começo e inclui o do vencimento** (art. 224). Publicação no DJe = **primeiro dia útil seguinte à disponibilização**; o prazo começa no dia útil seguinte à publicação.
- **Juiz (art. 226):** despachos em **5 dias**; decisões interlocutórias em **10**; sentenças em **30**.
- **Serventuário (art. 228):** remeter **conclusos em 1 dia** e **executar atos em 5 dias**. Em autos eletrônicos, a juntada é **automática**.
- **Litisconsortes com advogados de escritórios diferentes:** prazo **em dobro** — **não se aplica a autos eletrônicos** (art. 229).
- Advogado intimado que não devolve os autos em **3 dias**: perde a vista fora do cartório e paga **multa de meio salário mínimo** (art. 234).

### Início do prazo (art. 231) — os mais cobrados

| Forma | Começa em |
|---|---|
| Correio | juntada do **AR** |
| Oficial de justiça | juntada do **mandado cumprido** |
| Escrivão (em cartório) | data da **citação/intimação** |
| Edital | dia útil seguinte ao **fim da dilação** fixada pelo juiz |
| Eletrônica (portal) | dia útil seguinte à **consulta** ou ao fim do prazo para consultar |
| Diário da Justiça | data da **publicação** |
| Carga dos autos | **dia da carga** |
| Citação por e-mail | **5º dia útil** seguinte à confirmação do recebimento |

### Citação

- Ato que **convoca** o réu, executado ou interessado para integrar a relação processual (art. 238). Comparecimento espontâneo **supre** a falta.
- Citação válida: **litispendência, coisa litigiosa e mora** (art. 240). O despacho que a ordena **interrompe a prescrição**, retroagindo à propositura.
- **Não se cita** (salvo perecimento do direito — art. 244): quem está em **culto religioso**; cônjuge/parente do morto **no dia do falecimento e nos 7 dias seguintes**; **noivos nos 3 primeiros dias** após o casamento; **doente grave**.
- **Preferencialmente eletrônica**, em até **2 dias úteis** da decisão; sem confirmação em **3 dias úteis**, faz-se por correio, oficial, escrivão ou edital (art. 246).
- **Não se cita por correio/meio eletrônico** (art. 247): ações de estado; incapaz; pessoa de direito público; local sem entrega domiciliar; se o autor justificadamente pedir outra forma.
- **Hora certa (art. 252):** oficial procura **2 vezes** sem encontrar e **suspeita de ocultação** → intima familiar ou vizinho (ou porteiro de condomínio) de que voltará **no dia útil imediato**. Depois, o escrivão envia carta/telegrama/e-mail em **10 dias** (art. 254).
- **Edital (arts. 256 e 257):** citando desconhecido/incerto ou em lugar ignorado, incerto ou inacessível; prazo de **20 a 60 dias**.

### Cartas (art. 237)

- **De ordem:** tribunal → juízo a ele vinculado.
- **Rogatória:** para **órgão estrangeiro**.
- **Precatória:** entre juízos brasileiros de **territórios diferentes**.
- **Arbitral:** **juízo arbitral** pede cooperação ao Judiciário.

### Intimação

- Dá **ciência** de atos e termos (art. 269); **preferencialmente eletrônica**.
- Na publicação, **sob pena de nulidade**, constam os **nomes das partes e dos advogados com número da OAB** (art. 272, §2º).
- Mudou de endereço sem avisar: vale a intimação no endereço dos autos (art. 274, parágrafo único).
- **Oficial de justiça** só quando frustrada a via eletrônica ou postal (art. 275).
`,
    links: [CPC],
    questoes: [
      q('Os atos processuais realizar-se-ão em dias úteis, das',
        ['8 às 18 horas.', '6 às 20 horas.', '7 às 19 horas.', '9 às 17 horas.', '6 às 22 horas.'],
        'B', 'Art. 212.'),
      q('Independentemente de autorização judicial, as citações, intimações e penhoras',
        ['só podem ser feitas em dias úteis, das 6h às 20h.', 'podem ser realizadas em férias forenses, feriados ou fora do horário legal, observada a inviolabilidade do domicílio.', 'podem ser feitas à noite dentro da casa do devedor, mesmo sem consentimento.', 'dependem sempre de autorização do juiz para serem feitas aos sábados.', 'são proibidas em feriados.'],
        'B', 'Art. 212, §2º, combinado com o art. 5º, XI, da CF: à noite, só se entra na casa com consentimento do morador (ou flagrante, desastre, socorro).', 'Prova 2025, questão 26'),
      q('Incumbe ao serventuário remeter os autos conclusos e executar os atos processuais, respectivamente, nos prazos de',
        ['1 dia e 5 dias.', '2 dias e 10 dias.', '5 dias e 10 dias.', '24 horas e 48 horas.', '1 dia e 15 dias.'],
        'A', 'Art. 228.'),
      q('Quando a citação for feita por oficial de justiça, o prazo começa a correr da',
        ['data da diligência.', 'data de juntada aos autos do mandado cumprido.', 'data em que o réu assinou a contrafé.', 'publicação no Diário da Justiça.', 'data de expedição do mandado.'],
        'B', 'Art. 231, II.', 'Prova 2023, questão 39'),
      q('Salvo para evitar o perecimento do direito, NÃO se fará a citação',
        ['de quem estiver em viagem a trabalho.', 'de noivos nos 3 primeiros dias seguintes ao casamento.', 'de quem estiver no horário de almoço.', 'do réu em seu local de trabalho.', 'de idosos.'],
        'B', 'Art. 244, III. Também não se cita quem está em culto religioso, cônjuge/parente do morto no dia e 7 dias seguintes e doente grave.'),
      q('O juiz proferirá despachos, decisões interlocutórias e sentenças, respectivamente, nos prazos de',
        ['1, 5 e 10 dias.', '5, 10 e 30 dias.', '2, 5 e 15 dias.', '5, 15 e 30 dias.', '10, 20 e 30 dias.'],
        'B', 'Art. 226.'),
      q('Sobre os prazos processuais no CPC, é correto afirmar que',
        ['contam-se em dias corridos.', 'suspendem-se entre 20 de dezembro e 20 de janeiro, inclusive.', 'o ato praticado antes do início do prazo é intempestivo.', 'o prazo em dobro dos litisconsortes vale também nos autos eletrônicos.', 'sem prazo fixado, a parte terá 15 dias.'],
        'B', 'Art. 220. Erros: dias úteis (219); ato antecipado é tempestivo (218 §4º); dobro não vale nos eletrônicos (229 §2º); prazo supletivo é 5 dias (218 §3º).'),
      q('Para que órgão jurisdicional estrangeiro pratique ato de cooperação em processo brasileiro, expede-se carta',
        ['precatória.', 'de ordem.', 'rogatória.', 'arbitral.', 'de sentença.'],
        'C', 'Art. 237, II.'),
    ],
    flashcards: [
      ['Horário dos atos processuais', 'Dias úteis, das 6h às 20h.'],
      ['Citação/intimação/penhora fora do horário', 'Pode, sem autorização judicial, respeitando a inviolabilidade do domicílio.'],
      ['Prazo supletivo da parte', '5 dias.'],
      ['Contagem dos prazos processuais', 'Só dias úteis.'],
      ['Suspensão de fim de ano', '20/12 a 20/01, inclusive.'],
      ['Prazos do juiz', 'Despacho 5; interlocutória 10; sentença 30.'],
      ['Prazos do serventuário', 'Conclusão em 1 dia; atos em 5 dias.'],
      ['Início do prazo: oficial de justiça', 'Juntada do mandado cumprido.'],
      ['Citação por hora certa', '2 tentativas + suspeita de ocultação; volta no dia útil imediato.'],
      ['Prazo do edital de citação (CPC)', '20 a 60 dias.'],
      ['Cotas marginais nos autos', 'Proibidas; multa de meio salário mínimo.'],
      ['Litisconsortes com advogados diferentes', 'Prazo em dobro, exceto autos eletrônicos.'],
    ],
  }),

  topico({
    id: 'pc-tutela',
    disciplina: 'processo-civil',
    titulo: 'Tutela provisória (urgência e evidência)',
    edital: 'CPC, arts. 294 a 311.',
    peso: 'alta',
    incidencia: { 2023: 1, 2024: 1, 2025: 0 },
    comoCai: 'Requisitos da tutela de urgência, caução, irreversibilidade, estabilização da tutela antecipada (art. 304), prazos (15 dias para aditar; 30 dias para o pedido principal da cautelar) e hipóteses da tutela de evidência (art. 311).',
    resumo: `
### Espécies

- **Urgência** → **cautelar** (protege o resultado) ou **antecipada** (adianta o próprio pedido).
  - Pode ser **antecedente** (antes do pedido principal) ou **incidental** (no curso do processo; não paga custas).
- **Evidência** → não exige perigo; o direito é muito claro.

### Regras comuns

- Conserva a eficácia durante o processo, mas pode ser **revogada ou modificada a qualquer tempo** (art. 296).
- Decisão **motivada de forma clara e precisa** (art. 298).
- Pedida ao **juiz da causa**; se antecedente, ao juízo competente para o pedido principal.

### Tutela de urgência (art. 300)

- **Requisitos:** **probabilidade do direito** + **perigo de dano ou risco ao resultado útil do processo**.
- Juiz pode exigir **caução** (real ou fidejussória) — dispensável para **hipossuficiente**.
- Pode ser concedida **liminarmente** ou após **justificação prévia**.
- **Antecipada não é concedida** se houver **perigo de irreversibilidade** dos efeitos.
- Cautelar: arresto, sequestro, arrolamento de bens, registro de protesto contra alienação e qualquer medida idônea.
- O requerente responde **objetivamente** pelos prejuízos se a sentença lhe for desfavorável, entre outras hipóteses (art. 302).

### Tutela antecipada antecedente (arts. 303 e 304)

- Petição limitada ao pedido de tutela + indicação do pedido final.
- **Concedida:** autor **adita** a inicial em **15 dias** (ou prazo maior fixado).
- **Indeferida:** emenda em **até 5 dias**, sob pena de indeferimento.
- **Estabilização (art. 304):** se o réu **não recorrer** da decisão, ela fica **estável** e o processo é **extinto**.
  - Qualquer parte pode ajuizar ação para rever, reformar ou invalidar em **2 anos** da ciência da extinção.
  - A estabilidade **não faz coisa julgada**.

### Tutela cautelar antecedente (arts. 305 a 310)

- Réu citado para **contestar em 5 dias**.
- Efetivada a medida, o **pedido principal** deve ser feito em **30 dias**.
- **Cessa a eficácia** se: o pedido principal não for feito no prazo; a medida não for efetivada em **30 dias**; ou o pedido principal for julgado improcedente / extinto sem mérito.

### Tutela de evidência (art. 311) — independe de perigo

1. **Abuso do direito de defesa** ou propósito protelatório;
2. fatos comprovados **só por documento** + tese firmada em **casos repetitivos ou súmula vinculante**;
3. pedido reipersecutório fundado em **contrato de depósito** (ordem de entrega sob multa);
4. inicial com prova documental suficiente e o réu **não opõe dúvida razoável**.

> **Liminar na evidência:** só nos incisos **II e III**.
`,
    links: [CPC],
    questoes: [
      q('A tutela de urgência será concedida quando houver elementos que evidenciem',
        ['apenas a probabilidade do direito.', 'a probabilidade do direito e o perigo de dano ou o risco ao resultado útil do processo.', 'o abuso do direito de defesa.', 'tese firmada em súmula vinculante.', 'prova exclusivamente documental.'],
        'B', 'Art. 300. As demais hipóteses são de tutela de evidência (art. 311).'),
      q('Para conceder a tutela de urgência, o juiz',
        ['deve sempre exigir caução.', 'pode exigir caução real ou fidejussória idônea, que pode ser dispensada se a parte economicamente hipossuficiente não puder oferecê-la.', 'nunca pode exigir caução.', 'só pode exigir caução em dinheiro.', 'deve exigir caução apenas da Fazenda Pública.'],
        'B', 'Art. 300, §1º.', 'Prova 2023, questão 40'),
      q('A tutela antecipada concedida em caráter antecedente torna-se estável se',
        ['o autor não aditar a inicial.', 'da decisão que a conceder não for interposto o respectivo recurso.', 'o juiz assim decidir de ofício.', 'houver acordo entre as partes.', 'transcorrerem 30 dias sem pedido principal.'],
        'B', 'Art. 304. O processo é extinto e qualquer parte pode buscar a revisão em 2 anos; a decisão estabilizada não faz coisa julgada.'),
      q('Efetivada a tutela cautelar antecedente, o pedido principal deverá ser formulado no prazo de',
        ['5 dias.', '10 dias.', '15 dias.', '30 dias.', '60 dias.'],
        'D', 'Art. 308.'),
      q('Pode ser concedida LIMINARMENTE a tutela de evidência quando',
        ['ficar caracterizado o abuso do direito de defesa.', 'as alegações puderem ser comprovadas documentalmente e houver tese firmada em casos repetitivos ou súmula vinculante.', 'a inicial for instruída com prova suficiente e o réu não opuser dúvida razoável.', 'o réu for revel.', 'houver perigo de dano.'],
        'B', 'Art. 311, parágrafo único: liminar só nos incisos II (tese em repetitivos/súmula vinculante) e III (contrato de depósito). Abuso de defesa e "réu sem dúvida razoável" pressupõem manifestação do réu.', 'Prova 2024, questão 40'),
    ],
    flashcards: [
      ['Requisitos da tutela de urgência', 'Probabilidade do direito + perigo de dano/risco ao resultado útil.'],
      ['Antecipada × irreversibilidade', 'Não se concede se houver perigo de irreversibilidade.'],
      ['Aditamento na antecipada antecedente', '15 dias.'],
      ['Estabilização', 'Sem recurso do réu, a tutela antecipada fica estável; revisão em 2 anos; não faz coisa julgada.'],
      ['Cautelar antecedente — contestação', '5 dias.'],
      ['Cautelar antecedente — pedido principal', '30 dias após efetivada.'],
      ['Evidência — liminar', 'Só incisos II (repetitivos/súmula vinculante) e III (depósito).'],
    ],
  }),

  topico({
    id: 'pc-procedimento',
    disciplina: 'processo-civil',
    titulo: 'Procedimento comum, sentença e cumprimento de sentença',
    edital: 'CPC, arts. 318 a 538.',
    peso: 'alta',
    incidencia: { 2023: 1, 2024: 1, 2025: 1 },
    comoCai: 'Trecho grande; a banca escolhe números: audiência de conciliação (30/20 dias), contestação (15 dias), revelia e exceções, testemunhas (até 10, 3 por fato), debates (20+10 min), remessa necessária, cumprimento de sentença (15 dias, multa de 10%) e prisão civil por alimentos (3 dias para pagar; 3 últimas prestações).',
    resumo: `
### Petição inicial

- Requisitos no art. 319. Faltando algo, emenda em **15 dias** (art. 321).
- **Indeferimento** (art. 330): inepta; parte ilegítima; falta de interesse; não atendida a emenda.
- **Improcedência liminar** (art. 332): pedido contra súmula do STF/STJ, repetitivos, IRDR/IAC ou súmula de TJ sobre direito local; ou **prescrição/decadência**.

### Audiência de conciliação ou mediação (art. 334)

- Designada com **antecedência mínima de 30 dias**; réu citado com **pelo menos 20 dias**.
- **Não se realiza** se **ambas** as partes manifestarem desinteresse, ou se não couber autocomposição.
- Réu manifesta desinteresse com **10 dias** de antecedência.
- **Falta injustificada** = ato atentatório à dignidade da justiça: **multa de até 2%** da vantagem pretendida ou do valor da causa.
- Pauta com intervalo mínimo de **20 minutos** entre audiências.

### Defesa do réu

- **Contestação em 15 dias** (art. 335), contados da audiência, do pedido de cancelamento ou, se não houver audiência, conforme o art. 231.
- **Reconvenção** na própria contestação (art. 343).
- **Revelia** (art. 344): presumem-se verdadeiros os fatos. **Não** ocorre a presunção (art. 345): vários réus e algum contesta; direitos **indisponíveis**; falta instrumento indispensável; alegações **inverossímeis**.
- **Réplica:** 15 dias.

### Saneamento e provas

- Rol de testemunhas em prazo **não superior a 15 dias** (art. 357, §4º).
- **Até 10 testemunhas**, no máximo **3 para cada fato** (art. 357, §6º).

### Audiência de instrução e julgamento

- Ordem (art. 361): perito e assistentes → depoimento do autor → do réu → testemunhas do autor → do réu.
- **Debates orais:** **20 minutos** para cada parte, prorrogáveis por **10** (art. 364). Caso complexo: razões finais escritas em **15 dias**, sucessivos.
- Sentença na audiência ou em **30 dias** (art. 366).

### Sentença

- **Sem** resolução de mérito: art. 485. **Com** resolução: art. 487.
- Elementos (art. 489): **relatório, fundamentos e dispositivo**.
- Publicada, o juiz só a altera para corrigir **inexatidão material ou erro de cálculo**, ou por **embargos de declaração** (art. 494).
- **Remessa necessária** (art. 496): sentença contra União, Estados, DF, Municípios, autarquias e fundações públicas. **Dispensada** abaixo de: **1.000 salários mínimos** (União); **500** (Estados, DF, capitais e suas autarquias/fundações); **100** (demais Municípios).
- **Coisa julgada material** (art. 502): torna imutável e indiscutível a decisão de mérito não mais sujeita a recurso.

### Cumprimento de sentença (quantia certa)

- Devedor intimado para pagar em **15 dias** (art. 523).
- Sem pagamento: **multa de 10% + honorários de 10%**.
- **Impugnação:** **15 dias** após o fim do prazo para pagar, **independentemente de penhora** (art. 525).

### Alimentos (arts. 528 e seguintes)

- Executado intimado **pessoalmente** para, em **3 dias**, pagar, provar que pagou ou justificar a impossibilidade.
- Sem pagamento ou justificativa: **prisão civil de 1 a 3 meses**, em regime **fechado**, separado dos presos comuns.
- A prisão vale para as **3 prestações anteriores ao ajuizamento** e as que vencerem no curso do processo.
- Cumprir a prisão **não exime** de pagar.

### Obrigação de fazer, não fazer e entregar

O juiz pode fixar **multa (astreintes)** de ofício ou a requerimento (art. 537).
`,
    links: [CPC],
    questoes: [
      q('A audiência de conciliação ou de mediação será designada com antecedência mínima de',
        ['10 dias, devendo o réu ser citado com 5 dias de antecedência.', '30 dias, devendo o réu ser citado com pelo menos 20 dias de antecedência.', '15 dias, devendo o réu ser citado com 10 dias de antecedência.', '60 dias, com citação em 30 dias.', '20 dias, com citação em 15 dias.'],
        'B', 'Art. 334, caput.'),
      q('O não comparecimento injustificado do autor ou do réu à audiência de conciliação',
        ['gera revelia.', 'é considerado ato atentatório à dignidade da justiça, sancionado com multa de até 2% da vantagem econômica pretendida ou do valor da causa.', 'extingue o processo.', 'é irrelevante.', 'gera multa de 10% do valor da causa.'],
        'B', 'Art. 334, §8º.'),
      q('A revelia NÃO produz o efeito de presumir verdadeiras as alegações do autor quando',
        ['o réu for pessoa jurídica.', 'o litígio versar sobre direitos indisponíveis.', 'o valor da causa for alto.', 'o réu morar em outra comarca.', 'o autor for idoso.'],
        'B', 'Art. 345, II. Também nos casos de pluralidade de réus com contestação, falta de instrumento indispensável e alegações inverossímeis.'),
      q('No cumprimento definitivo de sentença que reconhece obrigação de pagar quantia certa, não ocorrendo pagamento voluntário em 15 dias, o débito será acrescido de',
        ['multa de 2%.', 'multa de 10% e honorários advocatícios de 10%.', 'multa de 20%.', 'juros de 1% ao mês apenas.', 'multa de 5% e honorários de 5%.'],
        'B', 'Art. 523, §1º.'),
      q('No cumprimento de sentença de alimentos, o débito que autoriza a prisão civil compreende',
        ['todas as prestações em atraso.', 'até as 3 prestações anteriores ao ajuizamento da execução e as que se vencerem no curso do processo.', 'apenas a última prestação.', 'as 12 últimas prestações.', 'somente as prestações vencidas após a citação.'],
        'B', 'Art. 528, §7º. A prisão é de 1 a 3 meses, em regime fechado.', 'Prova 2025, questão 27'),
      q('O número de testemunhas arroladas no procedimento comum não pode ser superior a',
        ['5, sendo 2 para cada fato.', '8, sendo 3 para cada fato.', '10, sendo 3, no máximo, para a prova de cada fato.', '12, sem limite por fato.', '3 por parte.'],
        'C', 'Art. 357, §6º.'),
    ],
    flashcards: [
      ['Emenda da petição inicial', '15 dias.'],
      ['Audiência de conciliação', 'Antecedência mínima de 30 dias; citação com 20 dias.'],
      ['Falta à audiência de conciliação', 'Multa de até 2%.'],
      ['Prazo da contestação', '15 dias.'],
      ['Testemunhas no CPC', 'Até 10; no máximo 3 por fato.'],
      ['Debates orais no CPC', '20 minutos + 10.'],
      ['Remessa necessária — limites', 'União 1.000 SM; Estados/capitais 500 SM; demais municípios 100 SM.'],
      ['Cumprimento de sentença (quantia)', '15 dias para pagar; depois multa 10% + honorários 10%.'],
      ['Alimentos — prazo para pagar', '3 dias.'],
      ['Prisão civil por alimentos', '1 a 3 meses, regime fechado; 3 últimas prestações + as que vencerem.'],
    ],
  }),

  topico({
    id: 'pc-recursos',
    disciplina: 'processo-civil',
    titulo: 'Recursos no CPC',
    edital: 'CPC, arts. 994 a 1.026.',
    peso: 'alta',
    incidencia: { 2023: 1, 2024: 2, 2025: 0 },
    comoCai: 'Prazo geral de 15 dias (embargos de declaração: 5), recurso adesivo, preparo em dobro, efeitos da apelação, hipóteses de agravo de instrumento (art. 1.015), multa do agravo interno (1% a 5%) e dos embargos protelatórios (2% e 10%).',
    resumo: `
### Lista de recursos (art. 994)

Apelação; agravo de instrumento; agravo interno; embargos de declaração; recurso ordinário; recurso especial; recurso extraordinário; agravo em REsp/RE; embargos de divergência.

### Regras gerais

- Recursos **não impedem a eficácia** da decisão, salvo lei ou decisão em contrário (art. 995).
- Podem recorrer: **parte vencida, terceiro prejudicado e MP** (art. 996).
- **Prazo geral: 15 dias** para recorrer e responder; **embargos de declaração: 5 dias** (art. 1.003, §5º).
- **Desistência:** a qualquer tempo, **sem anuência** do recorrido (art. 998). **Renúncia:** independe de aceitação (art. 999). Aceitar a decisão impede recorrer (art. 1.000).
- **Despachos não têm recurso** (art. 1.001).

### Recurso adesivo (art. 997)

- Quando **ambas as partes perdem em parte**, uma pode aderir ao recurso da outra.
- Prazo: o de **responder** ao recurso principal.
- Cabe só em **apelação, recurso especial e recurso extraordinário**.
- **Não é conhecido** se o principal for **desistido** ou **inadmitido**.

### Preparo (art. 1.007)

- Insuficiente → intimação para **completar em 5 dias**.
- **Não comprovado** → recolher **em dobro**, sob pena de deserção.
- **Dispensados:** MP, União, Estados, DF, Municípios, autarquias e isentos.

### Apelação

- Cabe **da sentença** (art. 1.009). Questões interlocutórias sem agravo de instrumento são levantadas em **preliminar de apelação ou contrarrazões**.
- Interposta no **1º grau**; vai ao tribunal **sem juízo de admissibilidade** no 1º grau (art. 1.010, §3º).
- **Efeito suspensivo como regra**. Produz efeitos **imediatos** a sentença que (art. 1.012, §1º): homologa divisão/demarcação; **condena a pagar alimentos**; extingue sem mérito ou julga improcedentes **embargos do executado**; julga procedente pedido de **arbitragem**; **confirma, concede ou revoga tutela provisória**; **decreta interdição**.

### Agravo de instrumento (art. 1.015)

Contra interlocutórias sobre: **tutelas provisórias**; **mérito**; rejeição de convenção de arbitragem; **desconsideração da personalidade jurídica**; rejeição/revogação de **gratuidade**; exibição de documento; **exclusão de litisconsorte**; limitação do litisconsórcio; intervenção de terceiros; efeito suspensivo de embargos à execução; **redistribuição do ônus da prova**; outros casos legais. Também contra **todas** as interlocutórias em liquidação, cumprimento de sentença, execução e inventário.
- Interposto **direto no tribunal**. Relator pode dar **efeito suspensivo** e intima o agravado para responder em **15 dias**.
- **Autos físicos:** agravante junta cópia do agravo no 1º grau em **3 dias**, sob pena de inadmissão (se o agravado alegar e provar).

### Agravo interno (art. 1.021)

- Contra **decisão do relator**, para o órgão colegiado; resposta em 15 dias.
- **Manifestamente inadmissível ou improcedente por unanimidade** → multa de **1% a 5%** do valor atualizado da causa; novo recurso só com **depósito prévio** (exceto Fazenda e beneficiário de gratuidade, que pagam ao final).

### Embargos de declaração (arts. 1.022 a 1.026)

- Para **obscuridade, contradição, omissão** ou **erro material**.
- **5 dias**, petição ao juiz, **sem preparo**. Se puderem mudar a decisão, o embargado se manifesta em 5 dias.
- Juiz decide em **5 dias**.
- **Não têm efeito suspensivo** e **interrompem** o prazo de outros recursos.
- **Protelatórios:** multa de até **2%**; na reiteração, até **10%** (+ depósito prévio). Após **2 embargos protelatórios**, não se admitem novos.
`,
    links: [CPC],
    questoes: [
      q('Excetuados os embargos de declaração, o prazo para interpor os recursos e para responder-lhes é de',
        ['5 dias.', '10 dias.', '15 dias.', '20 dias.', '30 dias.'],
        'C', 'Art. 1.003, §5º. Embargos de declaração: 5 dias.'),
      q('O recurso adesivo',
        ['cabe em qualquer recurso.', 'é admissível na apelação, no recurso extraordinário e no recurso especial, e não será conhecido se houver desistência do recurso principal.', 'deve ser interposto no prazo de 5 dias.', 'subsiste mesmo se o recurso principal for inadmitido.', 'depende de concordância do recorrente principal.'],
        'B', 'Art. 997, §2º.', 'Prova 2023, questão 42'),
      q('Cabe agravo de instrumento contra decisão interlocutória que versar sobre',
        ['indeferimento de prova pericial.', 'tutelas provisórias.', 'designação de audiência.', 'qualquer despacho.', 'valor da causa.'],
        'B', 'Art. 1.015, I.', 'Prova 2024, questão 41'),
      q('Quando o agravo interno for declarado manifestamente inadmissível ou improcedente em votação unânime, o órgão colegiado condenará o agravante a pagar ao agravado multa fixada entre',
        ['0,5% e 1% do valor da causa.', '1% e 5% do valor atualizado da causa.', '2% e 10% do valor da condenação.', '5% e 20% do valor da causa.', '10% e 20% do valor da causa.'],
        'B', 'Art. 1.021, §4º.', 'Prova 2024, questão 42'),
      q('Os embargos de declaração',
        ['têm efeito suspensivo e suspendem o prazo para outros recursos.', 'não possuem efeito suspensivo e interrompem o prazo para a interposição de recurso.', 'exigem preparo.', 'devem ser opostos em 15 dias.', 'só cabem contra sentença.'],
        'B', 'Art. 1.026. São opostos em 5 dias, sem preparo, contra qualquer decisão judicial.'),
      q('Começa a produzir efeitos imediatamente após a publicação a sentença que',
        ['julga procedente ação de cobrança.', 'condena a pagar alimentos.', 'declara a nulidade de contrato.', 'julga improcedente ação de despejo.', 'condena a indenizar danos morais.'],
        'B', 'Art. 1.012, §1º, II: a apelação, nesse caso, não tem efeito suspensivo.'),
    ],
    flashcards: [
      ['Prazo geral dos recursos (CPC)', '15 dias.'],
      ['Prazo dos embargos de declaração (CPC)', '5 dias, sem preparo.'],
      ['Recurso adesivo cabe em', 'Apelação, REsp e RE.'],
      ['Preparo não comprovado', 'Recolher em dobro, sob pena de deserção.'],
      ['Agravo interno protelatório (unânime)', 'Multa de 1% a 5%.'],
      ['Embargos protelatórios', 'Até 2%; reiteração até 10%.'],
      ['Despacho tem recurso?', 'Não (1.001).'],
      ['Apelação sem efeito suspensivo — exemplos', 'Alimentos, tutela provisória, interdição, embargos do executado.'],
    ],
  }),

  topico({
    id: 'pc-jec',
    disciplina: 'processo-civil',
    titulo: 'Juizado Especial Cível (Lei 9.099/95)',
    edital: 'Lei 9.099/1995, arts. 3º a 19.',
    peso: 'altissima',
    incidencia: { 2023: 1, 2024: 1, 2025: 2 },
    comoCai: 'Caiu em todas as provas. Valor (40 salários mínimos), quem pode ser parte, advogado obrigatório acima de 20 SM, pedido oral, citação sem edital, proibição de intervenção de terceiros.',
    resumo: `
### Competência (art. 3º) — causas de menor complexidade

1. Valor até **40 salários mínimos**;
2. causas do antigo rito sumário (art. 275, II, do CPC/73 — ex.: cobrança de condomínio, acidente de trânsito, honorários de profissionais liberais);
3. **ação de despejo para uso próprio**;
4. **possessórias sobre imóveis** de até **40 SM**.

- **Executa:** seus próprios julgados e **títulos extrajudiciais até 40 SM**.
- **Excluídas:** causas de natureza **alimentar, falimentar, fiscal, de interesse da Fazenda Pública**, **acidentes de trabalho**, **resíduos** e **estado e capacidade das pessoas**.
- Optar pelo Juizado = **renúncia ao que exceder 40 SM**, **salvo conciliação**.

### Foro (art. 4º)

Domicílio do réu (ou onde exerce atividade/tem estabelecimento); lugar do cumprimento da obrigação; domicílio do autor ou lugar do fato nas ações de **reparação de dano**. O foro do domicílio do réu sempre pode ser escolhido.

### Juiz, conciliadores e juízes leigos (arts. 5º a 7º)

- O juiz tem liberdade para determinar provas e dá valor às **regras de experiência**; decide de forma **justa e equânime**.
- **Conciliadores:** preferencialmente **bacharéis em Direito**.
- **Juízes leigos:** **advogados com mais de 5 anos** de experiência; **impedidos de advogar nos Juizados Especiais** enquanto atuarem.

### Partes (art. 8º)

- **NÃO podem ser partes:** **incapaz, preso**, pessoas jurídicas de **direito público**, **empresas públicas da União**, **massa falida** e **insolvente civil**.
- **Podem ser AUTORES:** pessoas físicas capazes (não os cessionários de direito de PJ); **MEI, microempresas e EPP**; **OSCIP**; sociedades de crédito ao microempreendedor.
- **Maior de 18 anos** pode ser autor sem assistência, inclusive para conciliação.

### Advogado (art. 9º)

- Até **20 SM**: advogado **facultativo**.
- Acima de **20 SM**: advogado **obrigatório**.
- Se uma parte tiver advogado (ou o réu for PJ/firma individual), a outra pode ter assistência judiciária do Juizado.
- Mandato ao advogado pode ser **verbal**, salvo poderes especiais.
- Réu **PJ** pode ser representado por **preposto credenciado** com carta de preposição, **sem necessidade de vínculo empregatício**.

### Outras regras

- **Sem intervenção de terceiros nem assistência**; litisconsórcio é admitido (art. 10).
- Atos públicos; podem ocorrer em **horário noturno** (art. 12).
- **Prazos em dias úteis** (art. 12-A).
- Atos válidos se atingem a finalidade; **sem prejuízo, sem nulidade** (art. 13).

### Pedido e citação

- Processo começa com **pedido escrito ou oral** à Secretaria (art. 14). Pedido oral é **reduzido a escrito** pela Secretaria (fichas ou formulários). Pedido genérico é permitido.
- Pedidos **alternativos ou cumulados** (se conexos e a soma não passar do limite).
- Registrado o pedido, sessão de conciliação em **15 dias** (art. 16), sem distribuição e autuação prévias.
- Se ambas as partes comparecerem, a conciliação acontece **na hora**, sem registro prévio e sem citação (art. 17). Havendo **pedidos contrapostos**, dispensa-se contestação formal.
- **Citação (art. 18):** por **correspondência com AR em mão própria**; PJ: entrega ao **encarregado da recepção** (identificado); **oficial de justiça** sem mandado ou precatória. **Não há citação por edital.** Comparecimento espontâneo supre a falta.
- **Intimações (art. 19):** como a citação ou por **qualquer meio idôneo**. Atos da audiência: partes **cientes na hora**. Mudança de endereço não comunicada: vale o endereço anterior.
`,
    links: [L9099],
    questoes: [
      q('NÃO podem ser partes no Juizado Especial Cível:',
        ['a microempresa e a pessoa física capaz.', 'o incapaz, o preso e a massa falida.', 'a OSCIP e o microempreendedor individual.', 'o maior de 18 anos sem assistência.', 'a empresa de pequeno porte.'],
        'B', 'Art. 8º, caput: incapaz, preso, PJ de direito público, empresas públicas da União, massa falida e insolvente civil.', 'Prova de 2018'),
      q('Nas causas de valor até 20 salários mínimos, no JEC,',
        ['a assistência por advogado é obrigatória.', 'as partes comparecerão pessoalmente, podendo ser assistidas por advogado.', 'é vedada a presença de advogado.', 'só o réu precisa de advogado.', 'a parte deve ser representada pela Defensoria.'],
        'B', 'Art. 9º. Acima de 20 SM, a assistência é obrigatória.', 'Prova 2024, questão 43'),
      q('O pedido no Juizado Especial Cível',
        ['deve ser obrigatoriamente escrito e assinado por advogado.', 'pode ser escrito ou oral; o oral será reduzido a escrito pela Secretaria do Juizado.', 'só pode ser oral.', 'deve ser feito por petição eletrônica.', 'depende de distribuição e autuação prévias.'],
        'B', 'Art. 14, caput e §3º.', 'Prova 2025, questão 29'),
      q('No JEC, a citação',
        ['pode ser feita por edital, se o réu não for encontrado.', 'não se fará por edital.', 'é feita sempre por oficial de justiça com mandado.', 'exige carta precatória para outra comarca.', 'é feita por hora certa.'],
        'B', 'Art. 18, §2º.'),
      q('A opção pelo procedimento da Lei 9.099/95',
        ['permite cobrar valores acima de 40 SM.', 'importa renúncia ao crédito excedente ao limite legal, salvo na hipótese de conciliação.', 'é obrigatória para causas até 40 SM.', 'exclui a possibilidade de acordo.', 'admite intervenção de terceiros.'],
        'B', 'Art. 3º, §3º.', 'Prova 2023, questão 43'),
      q('Os juízes leigos do Juizado Especial Cível serão recrutados',
        ['entre bacharéis em Direito, sem exigência de experiência.', 'entre advogados com mais de 5 anos de experiência.', 'entre advogados com mais de 2 anos de experiência.', 'entre servidores do Tribunal.', 'entre conciliadores.'],
        'B', 'Art. 7º. Atenção: no Juizado da Fazenda Pública (Lei 12.153), exige-se mais de 2 anos.'),
    ],
    flashcards: [
      ['Valor-limite do JEC', '40 salários mínimos.'],
      ['Advogado obrigatório no JEC', 'Acima de 20 salários mínimos.'],
      ['Não podem ser partes no JEC', 'Incapaz, preso, PJ de direito público, empresa pública da União, massa falida, insolvente civil.'],
      ['Podem propor ação no JEC', 'Pessoa física capaz, MEI/ME/EPP, OSCIP, sociedades de crédito ao microempreendedor.'],
      ['Juiz leigo no JEC', 'Advogado com mais de 5 anos.'],
      ['Citação por edital no JEC', 'Não existe.'],
      ['Intervenção de terceiros no JEC', 'Proibida; litisconsórcio é permitido.'],
      ['Sessão de conciliação após o pedido', 'Em 15 dias.'],
      ['Renúncia ao excedente', 'Optar pelo JEC renuncia ao que passar de 40 SM, salvo acordo.'],
    ],
  }),

  topico({
    id: 'pc-jefp',
    disciplina: 'processo-civil',
    titulo: 'Juizado Especial da Fazenda Pública (Lei 12.153/09)',
    edital: 'Lei 12.153/2009 (inteira).',
    peso: 'altissima',
    incidencia: { 2023: 1, 2024: 1, 2025: 1 },
    comoCai: 'Caiu em TODAS as provas: valor de 60 SM, causas excluídas, quem pode ser autor/réu, ausência de prazo diferenciado e de reexame necessário, RPV em 60 dias (40 SM Estados, 30 SM Municípios), juiz leigo com 2 anos, uniformização de jurisprudência (art. 18).',
    resumo: `
### Competência (art. 2º)

- Causas cíveis de interesse dos **Estados, DF, Territórios e Municípios** até **60 salários mínimos**.
- **Excluídas:** **mandado de segurança**, **desapropriação**, divisão e demarcação, **ação popular**, **improbidade**, **execução fiscal**, direitos **difusos e coletivos**; causas sobre **imóveis** do ente público; **impugnação da pena de demissão** de servidor civil ou de sanção disciplinar a militar.
- Prestações vincendas: **12 parcelas vincendas + vencidas** não podem passar de 60 SM.
- Onde houver Juizado da Fazenda instalado, a competência é **absoluta**.

### Partes (art. 5º)

- **Autores:** **pessoas físicas**, **microempresas e EPP**.
- **Réus:** **Estados, DF, Territórios, Municípios** e suas **autarquias, fundações e empresas públicas**.

### Regras especiais

- O juiz pode dar **cautelares e antecipações** de ofício ou a pedido (art. 3º). Fora isso, **só cabe recurso contra a sentença** (art. 4º).
- **Sem prazo diferenciado** para a Fazenda (nem para recorrer); citação para audiência de conciliação com **30 dias** de antecedência (art. 7º).
- Representantes dos réus podem **conciliar, transigir ou desistir**, conforme a lei do ente (art. 8º).
- O ente réu fornece os **documentos** até a **instalação da audiência de conciliação** (art. 9º).
- Exame técnico: laudo **até 5 dias antes** da audiência (art. 10).
- **Não há reexame necessário** (art. 11).

### Cumprimento

- **Fazer, não fazer, entregar coisa:** **ofício do juiz** à autoridade citada (art. 12).
- **Pagar quantia** (art. 13), após o trânsito em julgado:
  - Até o limite de pequeno valor → pagamento em **até 60 dias** da requisição, **sem precatório** (RPV).
  - Acima → **precatório**. A parte pode **renunciar ao excedente** para receber sem precatório.
  - Desatendida a requisição → **sequestro** do valor, sem ouvir a Fazenda.
  - Limites (até lei local): **40 SM para Estados e DF**; **30 SM para Municípios**.
  - **Saque:** pela parte, **pessoalmente, em qualquer agência**, sem alvará; por procurador, só na **agência destinatária**, com **procuração específica e firma reconhecida**.

### Conciliadores e juízes leigos (arts. 15 e 16)

- Conciliadores: preferencialmente **bacharéis em Direito**.
- Juízes leigos: **advogados com mais de 2 anos** de experiência; impedidos de advogar em **todos os Juizados da Fazenda Pública do país**.
- O **conciliador conduz a audiência**, sob supervisão do juiz, e pode **ouvir partes e testemunhas**; sem acordo, o **juiz preside a instrução** e pode dispensar novos depoimentos.

### Turmas Recursais e uniformização

- Turmas Recursais: juízes de 1º grau, **mandato de 2 anos**, sem recondução (salvo se não houver outro juiz na sede).
- **Pedido de uniformização** (art. 18) quando Turmas divergirem sobre **direito material**:
  - Turmas do **mesmo Estado** → reunião conjunta, presidida por **desembargador indicado pelo TJ** (pode ser por meio eletrônico).
  - Turmas de **Estados diferentes** sobre lei federal, ou contrariedade a **súmula do STJ** → julgado pelo **STJ**.

### Disposições finais

- TJs instalariam os Juizados em **até 2 anos**; podiam **limitar a competência por até 5 anos** (arts. 22 e 23).
- Aplicam-se **subsidiariamente** o CPC, a Lei 9.099 e a Lei 10.259.
`,
    links: [L12153],
    questoes: [
      q('Compete aos Juizados Especiais da Fazenda Pública processar e julgar causas de interesse dos Estados e Municípios até o valor de',
        ['20 salários mínimos.', '40 salários mínimos.', '60 salários mínimos.', '80 salários mínimos.', '100 salários mínimos.'],
        'C', 'Art. 2º.'),
      q('Podem ser AUTORES no Juizado Especial da Fazenda Pública',
        ['as pessoas físicas, as microempresas e as empresas de pequeno porte.', 'apenas as pessoas físicas.', 'os Municípios e suas autarquias.', 'qualquer pessoa jurídica.', 'o Ministério Público.'],
        'A', 'Art. 5º, I. Réus: Estados, DF, Territórios, Municípios e suas autarquias, fundações e empresas públicas.', 'Prova 2025, questão 30'),
      q('Está INCLUÍDA na competência do Juizado Especial da Fazenda Pública:',
        ['ação de mandado de segurança.', 'ação popular.', 'ação de cobrança de diferenças salariais movida por servidor estadual, de valor até 60 SM.', 'execução fiscal.', 'ação que impugna a pena de demissão de servidor.'],
        'C', 'As demais estão expressamente excluídas pelo art. 2º, §1º.'),
      q('Nas causas do Juizado Especial da Fazenda Pública,',
        ['a Fazenda tem prazo em dobro para recorrer.', 'há reexame necessário.', 'não haverá prazo diferenciado para as pessoas jurídicas de direito público e não haverá reexame necessário.', 'a citação para a audiência deve ocorrer com 10 dias de antecedência.', 'só a Fazenda pode recorrer de decisões interlocutórias.'],
        'C', 'Arts. 7º e 11. A citação é com antecedência mínima de 30 dias.'),
      q('Até que lei do ente fixe o valor, a obrigação de pequeno valor paga sem precatório, no Juizado da Fazenda Pública, é de',
        ['60 SM para Estados e 40 SM para Municípios.', '40 SM para Estados e DF e 30 SM para Municípios.', '30 SM para todos os entes.', '20 SM para Estados e 10 SM para Municípios.', '60 SM para todos os entes.'],
        'B', 'Art. 13, §3º. O pagamento ocorre em até 60 dias da requisição.', 'Prova 2023, questão 44'),
      q('O pedido de uniformização fundado em divergência entre Turmas Recursais do mesmo Estado será julgado',
        ['pelo STJ.', 'pelo STF.', 'em reunião conjunta das Turmas em conflito, sob a presidência de desembargador indicado pelo Tribunal de Justiça.', 'pelo Órgão Especial do TJ.', 'pelo juiz que proferiu a sentença.'],
        'C', 'Art. 18, §1º.', 'Prova 2024, questão 44'),
      q('No Juizado da Fazenda Pública, os juízes leigos serão recrutados entre advogados com mais de',
        ['1 ano de experiência.', '2 anos de experiência.', '3 anos de experiência.', '5 anos de experiência.', '10 anos de experiência.'],
        'B', 'Art. 15, §1º. No JEC (Lei 9.099), são 5 anos.'),
    ],
    flashcards: [
      ['Valor-limite do Juizado da Fazenda', '60 salários mínimos.'],
      ['Autores no JEFP', 'Pessoas físicas, ME e EPP.'],
      ['Réus no JEFP', 'Estados, DF, Territórios, Municípios + autarquias, fundações e empresas públicas.'],
      ['Excluídas do JEFP', 'MS, desapropriação, popular, improbidade, execução fiscal, difusos/coletivos, imóveis do ente, demissão de servidor.'],
      ['Prazo diferenciado para a Fazenda no JEFP?', 'Não. E não há reexame necessário.'],
      ['Citação para conciliação no JEFP', 'Antecedência mínima de 30 dias.'],
      ['RPV no JEFP', 'Até 60 dias; 40 SM (Estados/DF) e 30 SM (Municípios).'],
      ['Juiz leigo no JEFP', 'Advogado com mais de 2 anos.'],
      ['Uniformização — Turmas do mesmo Estado', 'Reunião conjunta presidida por desembargador indicado pelo TJ.'],
      ['Uniformização — Estados diferentes ou súmula do STJ', 'Julgada pelo STJ.'],
    ],
  }),
];
