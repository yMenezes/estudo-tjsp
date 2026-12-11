import { q, topico } from '../types';

const R850 = { label: 'Resolução TJSP 850/2021 (texto compilado no site do TJSP)', url: 'https://esaj.tjsp.jus.br/gcn-frontend-vue/legislacao/find/196070' };
const R963 = { label: 'Resolução TJSP 963/2025 (site do TJSP)', url: 'https://esaj.tjsp.jus.br/gcn-frontend-vue/legislacao/find/229313' };
const LC1111 = { label: 'LC 1.111/2010 (ALESP, texto compilado)', url: 'https://www.al.sp.gov.br/repositorio/legislacao/lei.complementar/2010/lei.complementar-1111-25.05.2010.html' };
const RI = { label: 'Regimento Interno do TJSP (PDF)', url: 'https://www.tjsp.jus.br/Download/Portal/Biblioteca/Biblioteca/Legislacao/RegimentoInternoTJSP.pdf' };
const NSCGJ = { label: 'Normas da Corregedoria — Tomo I (página oficial, versão atualizada)', url: 'https://www.tjsp.jus.br/Corregedoria/Comunicados/NormasJudiciais' };

const AVISO_NORMAS = `
> **Leia o texto oficial também.** Este resumo foi feito a partir da versão publicada do Tomo I e das questões de 2023 e 2024. O TJSP atualiza as Normas com frequência (a versão atual é de 22/10/2026), e alguns números de artigos podem ter mudado. Use o link abaixo e leia as seções do edital pelo menos uma vez.
`;

export const legislacaoInterna = [
  topico({
    id: 'li-teletrabalho',
    disciplina: 'legislacao-interna',
    titulo: 'Teletrabalho no TJSP (Resolução 850/2021)',
    edital: 'Resolução TJSP nº 850/2021.',
    peso: 'alta',
    incidencia: { 2023: 0, 2024: 0, 2025: 1 },
    comoCai: 'Entrou no edital em 2025 e caiu: teletrabalho do escrevente. Pontos fortes: limites de 70% e 50%, quem NÃO pode fazer teletrabalho (art. 11), deveres, regras de almoço e reuniões, desligamento e retorno em 5 dias úteis.',
    resumo: `
### Ideia geral

- **Teletrabalho** = atividades fora das dependências do TJSP, por ambiente virtual (art. 1º).
- Garante **os mesmos direitos** do presencial, **inclusive auxílio-alimentação**, **exceto auxílio-transporte** (art. 3º).
- **Não pode gerar despesa ao Tribunal** (art. 4º): o servidor providencia, **às suas expensas**, mesa, cadeira, computador, internet, energia etc. (arts. 5º e 20).
- Objetivos (art. 2º): reduzir tempo e custo de deslocamento, aumentar produtividade, melhorar qualidade de vida, ajudar o meio ambiente, ampliar oportunidades a quem tem dificuldade de locomoção, cultura de resultados.

### Para quem (art. 7º)

**Escreventes técnicos judiciários**, servidores dos gabinetes de juízes atendidos pelas UPJs, assistentes judiciários e jurídicos, de 1ª e 2ª instâncias, Capital e Interior, além de **psicólogos e assistentes sociais**. Demais cargos: pedido justificado pelo gestor e decidido pela **Presidência**.

### Regras (art. 9º)

| Regra | Valor |
|---|---|
| Atividades | **exclusivamente processamento digital** |
| Limite em unidades ligadas à Presidência, Vice, CGJ e Presidências de Seção | **até 70%** do quadro (arredonda para cima) |
| Limite nas **unidades de 1º grau** (exceto gabinetes) | **até 50%** do quadro (arredonda para cima) |
| **Gabinetes** | número definido pelo **juiz ou desembargador** |
| Mais interessados que vagas | o gestor indica os de **perfil mais adequado**; pode haver **revezamento** |
| Reuniões virtuais com o gestor | **no mínimo mensais** |
| Contato com o servidor | **dias úteis**, no horário de expediente |
| **Almoço** | **30 minutos** (+15 de tolerância), **entre 12h e 14h**; proibido marcar reunião nesse período, salvo urgência |
| Ponto | **log in e log off** no sistema |
| Meta de produtividade | cumpri-la **equivale à jornada**; superá-la **não gera hora extra** nem banco de horas |

### Como começa (art. 10)

- **Facultativo**, no **interesse e a critério da Administração**.
- Requerimento em formulário próprio, com **autorização prévia** do magistrado ou gestor, compromisso de cumprir as regras e **declaração** de que o local atende às exigências.
- Comunicação à **SGP em até 10 dias úteis**; autorização **publicada no DJE**; nomes no **Portal da Transparência** (atualização mínima **semestral**).
- Pode pedir para **residir em local diverso** da lotação (a critério da Administração).
- Após **30 dias** de teletrabalho, a estação de trabalho no fórum pode ser **desativada**.

### NÃO pode fazer teletrabalho (art. 11)

1. **Contraindicação médica** comprovada;
2. **Penalidade disciplinar** nos **2 anos** anteriores;
3. **Desligado** do teletrabalho (por descumprimento) nos últimos **6 meses**;
4. **Removido** nos últimos **6 meses**;
5. Sem **conceito positivo** na última avaliação de desempenho;
6. No **primeiro ano do estágio probatório**.

> Ou seja: **logo após tomar posse, sua mãe ainda não poderá fazer teletrabalho** — só depois do 1º ano do estágio probatório.

### Deveres (art. 12) — destaques

Cumprir a **meta** com qualidade; **comparecer** ao fórum quando chamado; telefone atualizado e ativo; consultar **e-mail institucional diariamente**; manter o gestor informado; **sigilo** dos dados; **fazer o trabalho pessoalmente** (proibido usar terceiros); participar de capacitações e reuniões; **não falar com partes ou advogados sem ciência do gestor**; manter estrutura própria.
- Descumprimento ou denúncia identificada: **esclarecimentos em 2 dias úteis**; o gestor pode suspender o teletrabalho (art. 13).

### Chefia e produtividade

- Chefia e gestor fazem com o servidor o **plano de trabalho** (atividades, metas, comparecimento, reuniões) e garantem equipe presencial (art. 14).
- Relatório **semestral** de produtividade à SGP (art. 15).
- Só tarefas com **mensuração objetiva** (art. 17).
- A produtividade no teletrabalho deve ser **superior** à do presencial (art. 18) — **exceto** para o regime especial do Capítulo IV.

### Desligamento (art. 19)

A pedido; fim do teletrabalho na unidade; interesse da Administração; **metas não atingidas** ou regras descumpridas; a critério do gestor ou da Presidência; mudança de posto ou cargo.
- **Retorno ao presencial em até 5 dias úteis**, cumprindo o plano de trabalho nesse período.

### Magistrados (Capítulo III)

- Entrância **final** e intermediária com **mais de 3 varas**: comparecer ao fórum **pelo menos 3 dias úteis por semana**.
- Intermediária com **3 ou menos varas**, entrância **inicial** e **substitutos**: **pelo menos 4 dias**.
- Em cada dia útil, presença de pelo menos **1/3** dos magistrados do fórum (não vale para vara única).
- A **CGJ** pode cessar o teletrabalho do juiz (ex.: produtividade baixa, processos **conclusos há mais de 100 dias**).

### Capítulo IV — deficiência, doença grave ou dependente nessa condição

- Regime próprio (Res. CNJ 343/2020); **conta nos limites** de 70%/50%; **dispensado o acréscimo de produtividade**.
- Outras condições especiais: designação provisória fora da comarca, apoio à unidade, **jornada especial**.
- Laudo médico **anual** para manter a condição; alteração no quadro de saúde deve ser comunicada em **5 dias**.
`,
    links: [R850],
    questoes: [
      q('Nas unidades de primeiro grau, com exceção dos gabinetes, a quantidade de servidores em teletrabalho, por unidade, será de até',
        ['30% do quadro.', '50% do quadro, arredondadas as frações para o primeiro inteiro superior.', '70% do quadro.', '100% do quadro.', '40% do quadro, arredondadas as frações para baixo.'],
        'B', 'Art. 9º, III. Nas unidades ligadas à Presidência, Vice, CGJ e Presidências de Seção: até 70% (inciso II). Gabinetes: o magistrado define.', 'Prova 2025, questão 43'),
      q('É vedada a participação em teletrabalho do servidor que',
        ['tenha filhos menores.', 'esteja no primeiro ano do estágio probatório.', 'more em outra comarca.', 'tenha mais de 60 anos.', 'tenha sido promovido no último ano.'],
        'B', 'Art. 11, VI. Também: contraindicação médica, penalidade nos 2 anos anteriores, desligado nos últimos 6 meses, removido nos últimos 6 meses, sem conceito positivo na avaliação.'),
      q('Sobre o intervalo de almoço do servidor em teletrabalho, é correto afirmar que',
        ['é livre, a critério do servidor.', 'é de 30 minutos, com tolerância de até 15 minutos, obrigatoriamente entre 12h e 14h, sendo vedado agendar reuniões nesse período, salvo urgência.', 'é de 1 hora, entre 11h e 15h.', 'não existe, pois a jornada é por meta.', 'é de 15 minutos.'],
        'B', 'Art. 9º, VIII.'),
      q('O regime de teletrabalho assegura ao servidor os mesmos direitos do trabalho presencial,',
        ['inclusive auxílio-transporte.', 'inclusive auxílio-alimentação, exceto o auxílio-transporte.', 'exceto o auxílio-alimentação.', 'exceto as férias.', 'sem nenhuma exceção.'],
        'B', 'Art. 3º.'),
      q('Desligado do teletrabalho, o servidor terá prazo para retornar ao trabalho presencial de até',
        ['24 horas.', '2 dias úteis.', '5 dias úteis.', '10 dias corridos.', '30 dias.'],
        'C', 'Art. 19, §1º.'),
      q('Em caso de descumprimento dos deveres ou de denúncia motivada e identificada, o servidor em teletrabalho deverá prestar esclarecimentos ao gestor no prazo de',
        ['24 horas.', '2 dias úteis.', '5 dias úteis.', '10 dias.', '15 dias.'],
        'B', 'Art. 13. O gestor pode suspender o teletrabalho e comunica a SGP.'),
    ],
    flashcards: [
      ['Teletrabalho — auxílios', 'Mantém auxílio-alimentação; perde auxílio-transporte.'],
      ['Limite no 1º grau (exceto gabinetes)', 'Até 50% do quadro.'],
      ['Limite nas unidades da Presidência/Vice/CGJ/Seções', 'Até 70% do quadro.'],
      ['Gabinetes', 'O magistrado define o número.'],
      ['Almoço no teletrabalho', '30 min (+15), entre 12h e 14h.'],
      ['Reuniões com o gestor', 'No mínimo mensais.'],
      ['Ponto no teletrabalho', 'Log in e log off no sistema.'],
      ['Quem não pode (art. 11)', 'Saúde contraindicada; punido em 2 anos; desligado em 6 meses; removido em 6 meses; avaliação não positiva; 1º ano de estágio probatório.'],
      ['Esclarecimentos ao gestor', '2 dias úteis.'],
      ['Retorno ao presencial', 'Até 5 dias úteis.'],
      ['Comunicação à SGP', 'Até 10 dias úteis da autorização.'],
      ['Produtividade no teletrabalho', 'Deve ser superior à presencial (exceto Cap. IV).'],
      ['Juiz de entrância final no teletrabalho', 'Comparece pelo menos 3 dias úteis por semana.'],
    ],
  }),

  topico({
    id: 'li-eproc',
    disciplina: 'legislacao-interna',
    titulo: 'Sistema eproc (Resolução 963/2025)',
    edital: 'Resolução TJSP nº 963/2025 (governança e uso do eproc).',
    peso: 'alta',
    incidencia: { 2023: 0, 2024: 0, 2025: 1 },
    comoCai: 'Entrou no edital em 2025 e caiu (questão sobre a implantação do sistema). Foque em: princípios do eproc, órgãos de governança (CGe, NGN, NGT), regras de indisponibilidade (60 minutos; 12h–23h; 23h01–24h), tempestividade até 24h e agravo de instrumento.',
    resumo: `
### O que é

O **eproc** é o novo sistema de processo eletrônico do TJSP (adesão aprovada pelo Órgão Especial em **julho de 2024**), que convive com o **SAJ** durante a transição.

### Princípios (art. 2º)

1. **Aderência à versão nacional** (evitar fragmentação);
2. **Desenvolvimento colaborativo** (Justiça Estadual e Federal);
3. **Automação e simplificação** (eliminar rotinas que não agregam valor);
4. **Pragmatismo e efetividade** (soluções para a maioria dos casos, não para exceções);
5. **Instrumentalidade e autonomia** (com **rastreabilidade** das ações).
- Zelar por eles é responsabilidade de **todos os usuários**.

### Governança (arts. 3º a 8º)

| Órgão | Papel | Composição mínima |
|---|---|---|
| **CGe — Comitê Gestor do eproc** | **coordena** a governança e é o interlocutor com a versão nacional | 1 juiz assessor da **Presidência**, 1 da **Vice-Presidência** e 1 da **Corregedoria**; regulado por provimento do **CSM** |
| **NGN — Núcleo de Gestão Negocial** | subsidia o CGe pela ótica **negocial** | representantes da Sec. de Governança de Sistemas, 1ª Instância, Judiciária, Gestão de Pessoas e Corregedoria |
| **NGT — Núcleo de Gestão Técnica** | subsidia o CGe pela ótica **tecnológica** | 2 servidores da STI e 1 da Sec. de Governança de Sistemas |
| **Comitê Interinstitucional** | interlocução com entidades externas | usuários externos só apresentam demandas **por meio dele** |

### Implantação (arts. 9º a 14)

- **Gradual, por competências**, conforme cronograma da Presidência.
- Implantado numa competência → **novos processos só pelo eproc**.
- **Processos antigos continuam no sistema legado** (SAJ) até o fim, salvo migração.
- **Cumprimento de sentença** no eproc começa por **petição inicial autônoma** (classe "Cumprimento de Sentença").
- Identificar o sistema correto é **responsabilidade exclusiva do peticionante**, sob pena de o ato não produzir efeitos.

### Usuários (arts. 15 a 18)

- **Internos:** magistrados, servidores, estagiários, cedidos, voluntários.
- **Externos:** partes, advogados, procuradores, defensores, MP, policiais, peritos, tradutores, leiloeiros, administradores judiciais etc.
- Gestor do sistema deve **cortar o acesso** de quem sai da unidade em até **24 horas**.
- O **perfil** no sistema **não equivale a cargo ou função**.
- Deveres: sigilo das **credenciais**; equipamentos e internet adequados; não adulterar dados; uso de gravações só para fins processuais; **não sobrecarregar** o sistema (robôs de consulta não autorizados); comunicar falhas.

### Acesso e prazos (arts. 19 a 21 e 26)

- Assinatura por **certificado digital** ou **login e senha**.
- Acesso **ininterrupto**, salvo indisponibilidade.
- **Prazo que vence em dia de indisponibilidade** é prorrogado para o **dia útil seguinte à retomada** quando:
  - a indisponibilidade for **superior a 60 minutos** (seguidos ou não) **entre 12h e 23h**; ou
  - ocorrer **entre 23h01 e 24h**, por qualquer tempo.
- **Não prorroga:** indisponibilidade entre **0h01 e 11h59**, em **feriados e fins de semana**, ou por falha do **equipamento/internet do usuário**.
- Ato é tempestivo se transmitido **até as 24h do último dia**; vale o **horário de Brasília**; não conta o horário de conexão do usuário.

### Atos processuais (arts. 24 a 29)

- O peticionante preenche campos, qualifica as partes (**CPF/CNPJ**), classifica a petição e carrega as **peças essenciais**, sob pena de rejeição.
- **Distribuição automática** pelo sistema.
- Toda movimentação registra **data, hora e usuário**. Os **eventos do sistema equivalem à certificação** — conclusão, publicação, trânsito em julgado etc. **não são certificados manualmente**.

### Consulta e sigilo (arts. 30 a 32)

- Consulta pela internet segue a Res. CNJ 121/2010.
- **Certidão narratória** = mesma validade da **certidão de objeto e pé**.

### Segundo grau (arts. 33 a 36)

- **Apelação:** nos **próprios autos**, com remessa eletrônica.
- **Agravo de instrumento:** interposto **no sistema de 1º grau** (link próprio), que o envia ao 2º grau; o agravante junta **só a petição do agravo** e indica a decisão agravada pelo **evento** — **dispensa** as peças do processo.
- **RESE** (que sobe ao 2º grau): **autos próprios**, distribuído por dependência.

### Uso inadequado e disposições finais

- Ataque cibernético, violação de dados ou **sobrecarga** → **bloqueio preventivo** do usuário (temporário e total).
- Indisponibilidade **absoluta**, para evitar perecimento de direito ou ofensa à liberdade: petição **em papel**, depois digitalizada (art. 41).
- O SAJ continua regulado pela **Resolução 551/2011**.
`,
    links: [R963],
    questoes: [
      q('A governança do sistema eproc no TJSP é coordenada pelo',
        ['Núcleo de Gestão Técnica (NGT).', 'Comitê Gestor do eproc (CGe).', 'Conselho Nacional de Justiça.', 'Comitê Interinstitucional.', 'Núcleo de Gestão Negocial (NGN).'],
        'B', 'Art. 5º. NGN e NGT subsidiam o CGe; o Comitê Interinstitucional faz a interlocução com entidades externas.', 'Prova 2025, questão 42'),
      q('Os prazos que vencerem no dia de indisponibilidade do eproc serão prorrogados para o dia útil seguinte à retomada quando a indisponibilidade',
        ['ocorrer entre 0h01 e 11h59, por qualquer período.', 'for superior a 60 minutos, ininterruptos ou não, entre 12h e 23h.', 'ocorrer em feriados.', 'decorrer de falha na internet do advogado.', 'for superior a 10 minutos em qualquer horário.'],
        'B', 'Art. 21, I. Também prorroga a indisponibilidade entre 23h01 e 24h, por qualquer período (inciso II).'),
      q('Implantado o eproc em determinada competência de uma unidade,',
        ['todos os processos antigos migram automaticamente.', 'o ajuizamento de novos processos nessa competência será admitido exclusivamente por meio do eproc.', 'o advogado escolhe o sistema.', 'o SAJ deixa de funcionar no mesmo dia.', 'só os processos criminais passam ao eproc.'],
        'B', 'Art. 10. Os processos já em curso continuam no sistema legado, salvo migração (art. 11).'),
      q('No eproc, o agravo de instrumento',
        ['é interposto diretamente em papel no Tribunal.', 'é interposto no sistema de primeiro grau, por link próprio, que o envia automaticamente ao segundo grau, dispensada a juntada de peças do processo de origem.', 'exige cópia integral dos autos.', 'só pode ser interposto por defensor público.', 'tramita nos próprios autos da ação.'],
        'B', 'Art. 34 e §1º.'),
      q('Na Resolução 963/2025, a "certidão narratória" emitida pelo eproc',
        ['não tem validade jurídica.', 'tem a mesma validade da certidão de objeto e pé para todos os fins de direito.', 'substitui a sentença.', 'só pode ser pedida pelo juiz.', 'vale apenas para processos criminais.'],
        'B', 'Art. 31, parágrafo único.'),
      q('O usuário interno com perfil de gestor do sistema deve interromper o acesso de usuário subordinado, após o encerramento do vínculo com a unidade, em até',
        ['1 hora.', '24 horas.', '5 dias.', '10 dias úteis.', '30 dias.'],
        'B', 'Art. 16, §1º, sob pena de responsabilidade.'),
    ],
    flashcards: [
      ['Princípios do eproc', 'Aderência à versão nacional; colaborativo; automação; pragmatismo; instrumentalidade e autonomia.'],
      ['CGe', 'Comitê Gestor: coordena a governança. Mínimo: juízes assessores da Presidência, Vice e Corregedoria.'],
      ['NGN × NGT', 'Negocial × técnico; ambos subsidiam o CGe.'],
      ['Demandas de usuários externos', 'Só pelo Comitê Interinstitucional.'],
      ['Indisponibilidade que prorroga prazo', '>60 min entre 12h e 23h; ou qualquer tempo entre 23h01 e 24h.'],
      ['Indisponibilidade que NÃO prorroga', '0h01–11h59, fins de semana/feriados, falha do usuário.'],
      ['Horário que vale no eproc', 'Oficial de Brasília; tempestivo até 24h do último dia.'],
      ['Corte de acesso de quem saiu da unidade', 'Até 24 horas.'],
      ['Certidão narratória', 'Mesmo valor da certidão de objeto e pé.'],
      ['Novos processos após implantação', 'Só pelo eproc; antigos seguem no SAJ.'],
    ],
  }),

  topico({
    id: 'li-lc1111',
    disciplina: 'legislacao-interna',
    titulo: 'Plano de Cargos e Carreiras do TJSP (LC 1.111/2010)',
    edital: 'Lei Complementar nº 1.111/2010.',
    peso: 'alta',
    incidencia: { 2023: 0, 2024: 0, 2025: 1 },
    comoCai: 'Em 2025 caiu "requisitos para chefe de seção judiciário". Saiba: estágio probatório de 36 meses, progressão × promoção × acesso, interstícios de 1 ano, reserva de 100% das chefias de seção para efetivos, requisitos do art. 32 e o Adicional de Qualificação.',
    resumo: `
### Estrutura

- **Quadro de pessoal:** cargos **efetivos** (Anexo I) e **em comissão** (Anexo II).
- **Escala dos efetivos:** **8 referências** (1 a 8) e **18 graus** (A a R). O escrevente entra na **referência 5, grau A**.
- Jornadas de **40 ou 30 horas** semanais.
- **Remuneração:** vencimento + adicional por tempo de serviço (**5% por quinquênio**), **sexta-parte**, 13º, salário-família e outras vantagens (como a **Gratificação Judiciária**).

### Ingresso e estágio probatório

- Ingresso por **concurso** de provas ou provas e títulos, no **padrão inicial** da classe.
- **Estágio probatório de 36 meses**: avaliam-se **assiduidade, pontualidade, aptidão, capacidade e eficiência** (art. 11).
- Quem passa em concurso para **outro cargo efetivo do TJSP** e já cumpriu o estágio **fica dispensado** (art. 40).

### Evolução na carreira

| Instituto | O que é | Requisitos |
|---|---|---|
| **Progressão** | passar para o **grau** imediatamente superior, **mesma referência** | **1 ano** de interstício no grau + **avaliação de desempenho positiva** |
| **Promoção** | passar ao **nível e grau** superiores, **mesma referência** | **1 ano** no último grau do nível + **cursos** + avaliação |
| **Acesso** | provimento **vertical** de **cargo em comissão** de direção, coordenação, supervisão ou chefia | ver abaixo |

- **Recursos** de progressão e promoção: ao **Comitê de Recursos Humanos**, em **30 dias corridos** da publicação.
- O interstício **não se interrompe** por: função "pro labore", cargo em comissão, substituição de cargo de comando, cursos exigidos, cursos/congressos de até **90 dias**.
- Mudou de cargo efetivo por concurso → **novo interstício**.

### Cargos de chefia reservados a efetivos (art. 30)

| Cargo em comissão | Reserva para efetivos do TJSP |
|---|---|
| **Chefe de Seção Judiciário** e Chefe de Seção Técnica | **100% (totalidade)** |
| Supervisor de Serviço | **no mínimo 90%** |
| Coordenador | **90%** |
| Diretor | **70%** |

### Requisitos para chefias (arts. 31 e 32)

- Ter exercido antes cargo de chefia (**ainda que em substituição**) **ou** comprovar experiência adequada.
- **Declaração de interesse**; **habilitação legal**; **resultados positivos nas últimas 3 avaliações anuais** de desempenho; **cursos** selecionados pelo TJSP.
- **Escolaridade (Anexo VII):** Chefe de Seção Judiciário → **ensino médio**; Diretor, Coordenador e Supervisor → **nível superior** (a Presidência pode dispensar em casos excepcionais).

### Comitê de Recursos Humanos (art. 34)

Normatiza a **avaliação de desempenho** e o **estágio probatório**, acompanha os resultados e **julga recursos** de progressão e promoção.

### Adicional de Qualificação — AQ (arts. 37-A e 37-B, valores de 2026)

| Título | Percentual |
|---|---|
| **Doutorado** | **20%** |
| **Mestrado** | **15%** |
| **Especialização** (mín. 360 horas) | **10%** |
| **Graduação** | **7,5%** |

- **Não acumula** percentuais (recebe só um).
- **Não vale** para curso exigido para o cargo ou do **mesmo nível** de escolaridade do ingresso. Ex.: o escrevente (cargo de nível médio) que tem **faculdade** recebe os **7,5%**.
- Cursos reconhecidos pelo **MEC**; devido a partir do **protocolo** do diploma; **não se incorpora**.

### Outros pontos

- **Escrevente Técnico Judiciário** (Anexo VII): executa atividades de suporte técnico e administrativo, **dá andamento a processos**, **atende o público**, elabora e confere documentos, guarda material, **atualiza-se** sobre legislação e normas. Pré-requisito: **ensino médio**.
- **Remoção** (art. 51): alteração do posto de trabalho **a pedido**, segundo critérios da Presidência.
- Oficial de Justiça recebe gratificação do **Regime Especial de Trabalho Externo Judicial (RETEJ)**.
`,
    links: [LC1111],
    questoes: [
      q('De acordo com a LC 1.111/2010, os cargos em comissão de Chefe de Seção Judiciário ficam reservados a servidores titulares de cargos efetivos do Quadro do TJSP',
        ['na proporção de 70%.', 'na proporção de 90%.', 'em sua totalidade.', 'na proporção de 50%.', 'sem qualquer reserva.'],
        'C', 'Art. 30, I. Supervisor: mínimo 90%; Coordenador: 90%; Diretor: 70%.', 'Prova 2025, questão 44'),
      q('Para a qualificação ao provimento de cargos em comissão de chefia, exige-se do servidor, entre outros requisitos,',
        ['título de mestre.', 'resultados finais positivos nos últimos 3 processos anuais de Avaliação de Desempenho.', '10 anos de serviço.', 'aprovação em novo concurso.', 'indicação de desembargador.'],
        'B', 'Art. 32: declaração de interesse, habilitação legal, 3 últimas avaliações positivas e cursos selecionados.', 'Prova 2025, questão 44'),
      q('O servidor nomeado para cargo efetivo do TJSP fica sujeito a estágio probatório de',
        ['12 meses.', '24 meses.', '36 meses.', '48 meses.', '60 meses.'],
        'C', 'Art. 11.'),
      q('A passagem do servidor de um grau para o imediatamente superior, dentro da mesma referência e nível, denomina-se',
        ['promoção.', 'progressão.', 'acesso.', 'readaptação.', 'remoção.'],
        'B', 'Art. 13. Promoção é para o nível e grau superiores (art. 21); acesso é o provimento de cargo em comissão de chefia (art. 29).'),
      q('O Adicional de Qualificação devido ao servidor que apresentar título de mestre corresponde a',
        ['5%.', '7,5%.', '10%.', '15%.', '20%.'],
        'D', 'Art. 37-B, II (redação de 2026). Doutor 20%; especialização 10%; graduação 7,5%. Não são cumulativos.'),
      q('O servidor poderá recorrer do resultado do processo de progressão ao',
        ['Órgão Especial, em 15 dias.', 'Comitê de Recursos Humanos, no prazo máximo de 30 dias corridos da publicação do resultado.', 'Conselho Superior da Magistratura, em 10 dias.', 'Presidente do TJSP, em 5 dias.', 'juiz corregedor permanente.'],
        'B', 'Art. 18.'),
    ],
    flashcards: [
      ['Estágio probatório (LC 1.111)', '36 meses.'],
      ['Progressão', 'Grau superior, mesma referência e nível; 1 ano + avaliação positiva.'],
      ['Promoção', 'Nível e grau superiores; 1 ano no último grau + cursos + avaliação.'],
      ['Acesso', 'Provimento vertical de cargo em comissão de chefia/direção.'],
      ['Chefe de Seção Judiciário — reserva', '100% para efetivos do TJSP.'],
      ['Diretor — reserva', '70% para efetivos.'],
      ['Requisitos para chefia (art. 32)', 'Interesse, habilitação, 3 últimas avaliações positivas, cursos.'],
      ['Escolaridade do Chefe de Seção Judiciário', 'Ensino médio.'],
      ['AQ — percentuais', 'Doutor 20%; mestre 15%; especialização 10%; graduação 7,5%.'],
      ['Recurso de progressão/promoção', 'Comitê de RH, 30 dias corridos.'],
      ['Adicional por tempo de serviço', '5% por quinquênio.'],
    ],
  }),

  topico({
    id: 'li-regimento',
    disciplina: 'legislacao-interna',
    titulo: 'Regimento Interno do TJSP',
    edital: 'Regimento Interno do TJSP (o edital não delimita artigos).',
    peso: 'media',
    incidencia: { 2023: 0, 2024: 0, 2025: 1 },
    comoCai: 'O edital indica o Regimento inteiro, que é enorme. Em 2025 caiu "sessões, reuniões, audiências, pauta e ordem dos trabalhos". Foque na composição dos órgãos e nas regras de sessões e pauta.',
    resumo: `
### Órgãos do Tribunal (art. 2º)

Tribunal Pleno; **Órgão Especial**; **Conselho Superior da Magistratura**; Presidente; Vice-Presidente; **Corregedor Geral da Justiça**; Ouvidoria; **Seções** (Criminal, de Direito Privado e de Direito Público); Turmas Especiais; Presidentes de Seção; Grupos de Câmaras; **Câmara Especial**; Câmara Especial de Presidentes; Câmaras; Comissões; Desembargadores.
- Órgãos julgadores funcionam em **sessões** (ordinárias e extraordinárias); **comissões**, em **reuniões**.

### Tribunal Pleno

**Todos os desembargadores.** Elege Presidente, Vice-Presidente, Corregedor e **12 membros do Órgão Especial** (com suplentes).

### Órgão Especial (arts. 8º a 14)

- **25 desembargadores**: o **Presidente**, **12 pela antiguidade** e **12 eleitos**. Presidente, Vice e Corregedor são **membros natos**.
- Instala-se com no mínimo **13** desembargadores.
- Sessões às **quartas-feiras**.

### Conselho Superior da Magistratura (arts. 15 e 16)

- **7 desembargadores:** **Presidente** (que o preside), **Vice-Presidente**, **Corregedor Geral**, **Decano** (o mais antigo) e os **3 Presidentes de Seção**.
- Empate: **voto de qualidade** do presidente.
- Competência: listas de **promoção** de juízes, opinião sobre **remoção e permuta**, quadro de **antiguidade**, entre outras.

### Cargos de direção (arts. 17 a 25)

- **Presidente, Vice e Corregedor** são eleitos pelo **Tribunal Pleno**, na **segunda quarta-feira de novembro** do ano em que terminam os mandatos.
- Sem maioria absoluta no 1º escrutínio → 2º escrutínio entre os 2 mais votados. **Empate: vence o mais antigo.**
- Voto **secreto**, preferencialmente eletrônico.
- Substituição: o **Vice** substitui o Presidente; na falta, o **Decano**.

### Seções e Câmaras

- **3 Seções:** **Criminal, Direito Privado, Direito Público**, cada uma com seu Presidente.
- Cada **Câmara** tem **5 desembargadores**; julga com **turma de 3**. Grupos reúnem 2 Câmaras.
- **Câmara Especial:** presidida pelo **Vice-Presidente**, com os Presidentes de Seção e o Decano; julga, entre outros, **suspeição e impedimento de juízes de 1º grau**, **conflitos de competência** entre juízes e matéria da **Infância e Juventude**.

### Sessões, pauta e ordem dos trabalhos (arts. 116 e seguintes)

- Sessões em **dias úteis, das 9h às 17h** (podem ser prorrogadas).
- **Recesso de 20 de dezembro a 20 de janeiro:** prazos suspensos, sem audiências nem sessões de julgamento; **plantão até 6 de janeiro**; de 6 a 20 de janeiro o expediente volta ao normal (com mais juízes de plantão).
- Se o magistrado não chegar em **30 minutos** do horário, os presentes podem se retirar (registro em livro).
- **Ata** aprovada na sessão seguinte; reclamação contra erro na ata em **48 horas**.
- **Pauta publicada com antecedência mínima de 5 dias**; cópia afixada na porta **15 minutos antes**.
- **Independem de pauta:** habeas corpus, desaforamento, conflitos e embargos de declaração criminais.
- Sem o **relator**, nenhum processo é julgado.
- Decisões por **maioria simples**, salvo exceção.
- **Sustentação oral:** pedido por e-mail com **24 horas** de antecedência (se a turma adotar) ou no dia, antes do início; **não cabe** em embargos de declaração, suspeição, conflito de competência e na maioria dos agravos. Advogados usam **vestes talares** (beca).
`,
    links: [RI],
    questoes: [
      q('O Órgão Especial do TJSP é composto por',
        ['15 desembargadores.', '25 desembargadores: o Presidente, 12 pela antiguidade e 12 eleitos.', '25 desembargadores, todos eleitos.', '7 desembargadores.', 'todos os desembargadores.'],
        'B', 'Arts. 8º a 14 do Regimento.'),
      q('O Conselho Superior da Magistratura do TJSP é integrado',
        ['pelos 25 membros do Órgão Especial.', 'pelo Presidente, Vice-Presidente, Corregedor Geral, Decano e Presidentes das Seções.', 'apenas pelo Presidente e pelo Corregedor.', 'pelos juízes diretores dos fóruns.', 'pelos Presidentes das Câmaras.'],
        'B', 'Art. 15 do Regimento: 7 desembargadores.'),
      q('De acordo com o Regimento Interno, a pauta de julgamento deve ser publicada com antecedência mínima de',
        ['24 horas.', '48 horas.', '5 dias.', '10 dias.', '15 dias.'],
        'C', 'Art. 127. Uma cópia é afixada na porta da sala 15 minutos antes da sessão.', 'Prova 2025, questão 45'),
      q('Independem de inclusão em pauta, segundo o Regimento Interno:',
        ['as apelações cíveis.', 'os habeas corpus.', 'os agravos de instrumento.', 'os mandados de segurança.', 'as ações rescisórias.'],
        'B', 'Art. 123, §3º: habeas corpus, desaforamento, conflitos e embargos de declaração criminais.'),
      q('Nas Câmaras do TJSP, o julgamento ordinário é feito por turma de',
        ['2 desembargadores.', '3 desembargadores.', '5 desembargadores.', '7 desembargadores.', '9 desembargadores.'],
        'B', 'Cada Câmara tem 5 desembargadores, mas julga com 3 (5 no julgamento ampliado do art. 942 do CPC).'),
    ],
    flashcards: [
      ['Órgão Especial', '25: Presidente + 12 antiguidade + 12 eleitos; instala com 13.'],
      ['Conselho Superior da Magistratura', 'Presidente, Vice, Corregedor, Decano e 3 Presidentes de Seção.'],
      ['Seções do TJSP', 'Criminal, Direito Privado e Direito Público.'],
      ['Câmara', '5 desembargadores; turma julgadora de 3.'],
      ['Câmara Especial', 'Presidida pelo Vice; suspeição de juízes, conflitos, Infância e Juventude.'],
      ['Publicação da pauta', 'Mínimo 5 dias antes; afixada 15 min antes.'],
      ['Recesso no Regimento', '20/12 a 20/01; plantão até 06/01.'],
      ['Eleição da cúpula', 'Pleno; 2ª quarta-feira de novembro; empate: o mais antigo.'],
    ],
  }),

  topico({
    id: 'li-normas-correcional',
    disciplina: 'legislacao-interna',
    titulo: 'Normas da Corregedoria: função correcional (Cap. II)',
    edital: 'NSCGJ, Tomo I — Capítulo II, Seção I, Subseções I e II.',
    peso: 'media',
    incidencia: { 2023: 1, 2024: 1, 2025: 0 },
    comoCai: 'Tipos de correição, prazos de envio das atas (60 e 15 dias), correição anual em dezembro com edital de 15 dias, visita inicial em 30 dias, visitas mensais aos presídios (caiu em 2024) e quem conduz sindicâncias contra servidores.',
    resumo: `
### Como a função correcional é exercida

De forma **permanente**, por meio de:
- **Correição ordinária:** fiscalização **prevista e periódica**.
- **Correição extraordinária:** **excepcional**, pode acontecer **a qualquer tempo, sem aviso prévio**; pode ser **geral ou parcial**.
- **Visita correcional:** verificação **pontual** do funcionamento, da correção de irregularidades ou de um aspecto específico.

**Envio das atas à Corregedoria:** **até 60 dias** após a correição **ordinária**; **até 15 dias** após a **extraordinária ou visita**.

### Corregedoria Permanente

- Exercida pelo juiz indicado nas normas; o **Corregedor Geral**, com aprovação do **CSM**, pode mudar a designação.
- **Correição ordinária anual**, **preferencialmente em dezembro**, em todos os ofícios e serviços fiscalizados.
  - Anunciada por **edital com pelo menos 15 dias** de antecedência, afixado no fórum, publicado no **DJE** e comunicado à **OAB** local.
- **Visita inicial:** em até **30 dias** depois de assumir a Corregedoria Permanente em caráter definitivo, **sem edital**, registrada no **Livro de Visitas e Correições**. Se assumir a partir de **novembro**, a correição ordinária geral substitui a visita.
- O **escrivão** auxilia (pode haver escrivão *ad hoc*); todos os servidores ficam à disposição.
- **Visitas mensais** aos estabelecimentos **prisionais** (art. 66, VII, da LEP): pelo juiz corregedor (ou juiz delegado), registradas resumidamente; deve ir **pessoalmente**, salvo afastamento de **30 dias ou mais** ou motivo relevante comunicado à CGJ.

### Apurações contra servidores

- **Apurações preliminares, sindicâncias e processos administrativos** contra servidores dos ofícios são conduzidos pelo **Juiz Corregedor Permanente**.
- O **Corregedor Geral** pode **avocar** qualquer procedimento, em qualquer fase, e designar **Juiz Corregedor Processante**.
- A portaria de abertura é comunicada à CGJ; ao final, envia-se a decisão com certidão de que é definitiva.
- **Recursos** são juntados aos autos originais e enviados à **CGJ**.
- O Corregedor Geral pode **punir diretamente** e **rever de ofício** absolvições e arquivamentos enquanto não prescrita a infração.

### Pedido de providências

Propostas e sugestões para melhorar o serviço, e expedientes que **não** visem apurar falta de servidor, são autuados como **pedido de providências**.
${AVISO_NORMAS}`,
    links: [NSCGJ],
    questoes: [
      q('A correição extraordinária, segundo as Normas da Corregedoria,',
        ['só pode ocorrer em dezembro.', 'é excepcional e pode ser realizada a qualquer tempo, sem prévio aviso, sendo geral ou parcial.', 'depende de edital com 15 dias de antecedência.', 'é feita apenas pelo Corregedor Geral.', 'substitui a correição ordinária anual.'],
        'B', 'É a correição excepcional, sem aviso. A ordinária anual é que tem edital de 15 dias e preferência por dezembro.', 'Prova 2023, questão 63'),
      q('A correição ordinária anual será realizada preferencialmente',
        ['em janeiro, sem edital.', 'em dezembro, anunciada por edital com antecedência mínima de 15 dias.', 'em julho, anunciada com 30 dias.', 'a qualquer tempo, sem aviso.', 'a cada 2 anos.'],
        'B', 'O edital é afixado no fórum, publicado no DJE e comunicado à OAB.'),
      q('Os estabelecimentos prisionais devem ser visitados pelo Juiz Corregedor Permanente',
        ['anualmente.', 'semestralmente.', 'mensalmente.', 'semanalmente.', 'somente quando houver denúncia.'],
        'C', 'Visitas mensais, nos termos do art. 66, VII, da Lei de Execução Penal.', 'Prova 2024, questão 60'),
      q('As apurações preliminares, sindicâncias e processos administrativos relativos a servidores dos ofícios de justiça serão realizados',
        ['exclusivamente pelo Corregedor Geral da Justiça.', 'pelos Juízes Corregedores Permanentes, podendo o Corregedor Geral avocá-los a qualquer tempo.', 'pelo chefe de seção.', 'pelo Ministério Público.', 'pela OAB.'],
        'B', 'O Corregedor Geral pode avocar o procedimento em qualquer fase e designar juiz corregedor processante.'),
    ],
    flashcards: [
      ['Correição ordinária', 'Periódica; anual, preferencialmente em dezembro; edital com 15 dias.'],
      ['Correição extraordinária', 'A qualquer tempo, sem aviso; geral ou parcial.'],
      ['Visita correcional', 'Verificação pontual de funcionamento ou de um aspecto específico.'],
      ['Prazo para enviar ata à CGJ', 'Ordinária: 60 dias. Extraordinária ou visita: 15 dias.'],
      ['Visita inicial do juiz corregedor', 'Em 30 dias, sem edital.'],
      ['Visita aos presídios', 'Mensal.'],
      ['Pedido de providências', 'Sugestões e expedientes que não apuram falta de servidor.'],
    ],
  }),

  topico({
    id: 'li-normas-oficios',
    disciplina: 'legislacao-interna',
    titulo: 'Normas da Corregedoria: ofícios de justiça (Cap. III)',
    edital: 'NSCGJ, Tomo I — Capítulo III: Seções I, II, V, VI, VII; Seção VIII (subseções I a III); Seções IX a XIX.',
    peso: 'alta',
    incidencia: { 2023: 3, 2024: 3, 2025: 1 },
    comoCai: 'É o dia a dia do cartório: senha do sistema, livros, regras de escrituração (o que é proibido: corretivo, rasura, chancela da assinatura do juiz — caiu em 2024), autuação em 24h, 200 folhas por volume, prazos de movimentação, certidões em 5 dias, mandados, ofícios, consulta e carga dos autos, desentranhamento e arquivamento.',
    resumo: `
### Sistema informatizado (Seção V)

- Toda movimentação dos processos é registrada **somente no sistema oficial** — proibidos fichários e controles paralelos.
- **Senha** é **pessoal e intransferível**; cada servidor responde pelo que lança com ela.
- Registram-se no sistema: dados das partes, **segredo de justiça**, **justiça gratuita**, **prioridades** (idoso, deficiente etc.) e homonímias.

### Livros e classificadores (Seção VI)

- Livros obrigatórios (entre outros): **visitas e correições**, protocolo, **carga** (inclusive de mandados), registro de sentenças (dispensado se assinadas digitalmente).
- O escrivão **abre, numera, autentica e encerra** os livros; folhas **não podem ser substituídas**.
- **Toda carga é baixada** na devolução.

### Escrituração (Seção VII)

- Papel branco ou reciclado, **língua portuguesa**, preferencialmente eletrônica; tinta **preta ou azul indelével**.
- **Números por algarismo e por extenso**; espaços em branco inutilizados; assinaturas logo após o ato, com nome legível.
- **Evitar:** entrelinhas, erros, omissões, rasuras, borrões, "sem efeito" e **lápis**. Correção exige **ressalva antes da assinatura**.
- **Proibido:** **borracha, raspagem, corretivo**, meios químicos de correção, **assinatura em branco**, abreviaturas não oficiais e **chancela ou carimbo com a assinatura do juiz**.
- Mandados e documentos de rotina são assinados pelo **escrivão "por ordem do juiz"**, salvo determinação diferente. **O juiz assina pessoalmente** os casos mais graves (ex.: **mandados de prisão**, **alvarás**, ordens de desconto de alimentos, ofícios a certas autoridades).

### Ordem dos serviços (Seção VIII)

- **Autuação** em até **24 horas** do recebimento da inicial ou denúncia, com etiqueta do sistema.
- **Tarjas coloridas** horizontais na capa indicam situações especiais (réu preso, idoso, segredo…).
- **Volumes com no máximo 200 folhas**; numeração **contínua** entre volumes. Erro de numeração: **certifica-se**, não se renumera; folhas repetidas recebem letra (188-a, 188-b).
- **Juntada** exige **termo** (um termo pode abranger vários documentos), **nunca no verso** de petição ou documento.
- **Proibido** nos autos: cotas marginais ou interlineares, sublinhados e expressões injuriosas.
- **Conclusão ao juiz em 1 dia; cumprimento dos atos em 5 dias.**
- **Nenhum processo parado** além do prazo legal ou **mais de 30 dias**.

### Certidões, mandados, ofícios e comunicações (Seções X a XIII)

- **Certidões em até 5 dias**; processos em **segredo** dependem de autorização do juiz.
- **Mandados** com número do processo, texto obrigatório e todos os endereços; entregues ao oficial **por carga**.
- **Ofícios** datados, **numerados por ano**, com cópia nos autos.
- **Comunicação eletrônica** (e-mail institucional, PDF, confirmação de leitura) é a regra. Sem confirmação, presume-se recebida e lida no **1º dia útil seguinte** ao envio; urgências exigem também **telefonema**.

### Cartas precatórias e intimações (Seções XIV e XV)

- Precatória com prazo; em caso de atraso, **reitera-se** e, persistindo, conclusão ao juiz.
- **Intimações** preferencialmente **eletrônicas** ou pelo **DJE**; decisões vão ao DJE em até **3 dias** após o retorno dos autos ao cartório.
- Constam do DJE: número, partes, resumo e **advogados com OAB**. **Segredo de justiça: só iniciais** das partes.

### Consulta e carga (Seção XVII)

- **Qualquer pessoa** pode consultar no balcão processos **sem segredo**; tirar cópias e fotos, sem retirar peças.
- **Segredo de justiça:** só **partes e seus advogados**.
- **Carga** (retirar os autos): **advogado com procuração**; processos **findos** sem segredo: qualquer advogado, por **10 dias**.
- **Carga rápida** para cópia: **1 hora**.
- Advogado intimado que não devolve os autos em **3 dias**: perde a vista fora do cartório e multa (como no CPC).

### Desentranhamento e arquivamento (Seções XVIII e XIX)

- Documentos desentranhados ficam à disposição do interessado; **objetos** são devolvidos ou destruídos após o trânsito em julgado.
- **Não se arquiva** sem **decisão final ou terminativa** (inclusive estabilização da tutela antecipada).
- **Desarquivamento** exige pagamento da **taxa**.
- Processo em **segredo** arquivado: cópias, certidões ou retirada só com **autorização do juiz**.
${AVISO_NORMAS}`,
    links: [NSCGJ],
    questoes: [
      q('Na escrituração dos atos dos ofícios de justiça, é EXPRESSAMENTE VEDADO o uso de',
        ['tinta azul.', 'corretivo, borracha, raspagem e chancela ou carimbo com a assinatura do juiz.', 'números por extenso.', 'papel reciclado.', 'meio eletrônico.'],
        'B', 'Também são proibidas assinatura em branco e abreviaturas não oficiais.', 'Prova 2024, questão 61'),
      q('Cada volume dos autos físicos conterá, salvo determinação diferente,',
        ['no máximo 100 folhas.', 'no máximo 200 folhas, com numeração contínua entre os volumes.', 'no máximo 300 folhas.', 'número livre de folhas.', 'no máximo 500 folhas.'],
        'B', 'A numeração continua de um volume para o outro.'),
      q('Constatado erro na numeração das folhas dos autos, o escrivão',
        ['renumerará todas as folhas.', 'certificará a ocorrência, sem renumerar; folhas repetidas recebem letras (ex.: 188-a).', 'retirará as folhas excedentes.', 'pedirá novo volume.', 'comunicará o fato ao Corregedor Geral.'],
        'B', 'A regra é certificar, não renumerar.'),
      q('Sobre a senha de acesso ao sistema informatizado oficial, é correto afirmar que',
        ['pode ser compartilhada entre servidores do mesmo cartório.', 'é pessoal e intransferível, respondendo o servidor pelos lançamentos feitos com ela.', 'pode ser emprestada a estagiários.', 'é única para todo o cartório.', 'deve ser trocada diariamente.'],
        'B', 'Emprestar senha pode configurar até crime (CP, art. 325, §1º).', 'Prova 2024, questão 64'),
      q('Nos processos que tramitam em segredo de justiça, a consulta aos autos é permitida',
        ['a qualquer pessoa.', 'somente às partes e a seus advogados.', 'a estudantes de Direito.', 'a jornalistas.', 'a qualquer advogado, mesmo sem procuração.'],
        'B', 'Estudantes só com autorização assinada pelo advogado da parte.'),
      q('Recebida a petição inicial ou a denúncia, a autuação deverá ser feita no prazo de',
        ['24 horas.', '48 horas.', '5 dias.', '10 dias.', '30 dias.'],
        'A', 'Com a etiqueta gerada pelo sistema.'),
    ],
    flashcards: [
      ['Proibido na escrituração', 'Borracha, raspagem, corretivo, assinatura em branco, abreviatura não oficial, chancela da assinatura do juiz.'],
      ['Cor da tinta', 'Preta ou azul, indelével.'],
      ['Autuação', 'Até 24 horas.'],
      ['Folhas por volume', 'Máximo de 200.'],
      ['Erro de numeração', 'Certifica-se; não se renumera.'],
      ['Termo de juntada no verso da petição?', 'Proibido.'],
      ['Conclusão / cumprimento', '1 dia / 5 dias.'],
      ['Processo parado', 'Nunca mais de 30 dias.'],
      ['Certidões', 'Em até 5 dias.'],
      ['Carga rápida', '1 hora.'],
      ['Carga de processo findo sem segredo', 'Qualquer advogado, 10 dias.'],
      ['Segredo de justiça no DJE', 'Só as iniciais das partes.'],
      ['Arquivamento', 'Só após decisão final ou terminativa.'],
    ],
  }),

  topico({
    id: 'li-normas-eletronico',
    disciplina: 'legislacao-interna',
    titulo: 'Normas da Corregedoria: processo eletrônico (Cap. XI)',
    edital: 'NSCGJ, Tomo I — Capítulo XI, Seções I a VII.',
    peso: 'media',
    incidencia: { 2023: 2, 2024: 1, 2025: 0 },
    comoCai: 'Conceito de processo eletrônico, peticionamento até as 24h, protocolo de petições intermediárias (caiu em 2024), consulta pública × segredo, intimação eletrônica considerada feita após 10 dias sem leitura, guarda de documentos em papel por 45 dias.',
    resumo: `
### Conceitos (Seção I)

- **Processo eletrônico:** documentos e atos em **arquivos digitais**, transmitidos, guardados e consultados eletronicamente (**Lei 11.419/2006**).
- O sistema do TJSP é o **meio oficial** de tramitação, comunicação e peticionamento.
- Acesso: pelo **site do TJSP** (usuário credenciado com **certificado digital ICP-Brasil**), por **integração** de sistemas de entidades conveniadas ou por sistemas internos.
- Uso indevido → **bloqueio** do usuário, sem prejuízo de outras sanções.

### Peticionamento (Seções II a IV)

- Petições produzidas e enviadas **eletronicamente**, salvo exceções.
- Ato considerado praticado na data e hora do **recebimento no sistema**; tempestivo até as **24h do último dia** (horário de Brasília).
- **Indisponibilidade:** prazo prorrogado para o dia útil seguinte se a falha passar de **60 minutos** em horário diurno, ou ocorrer entre **23h e 24h**. Falha **do usuário** não conta.
- Petições iniciais pelo **portal**; distribuição eletrônica.
- **Petições intermediárias:** protocoladas **eletronicamente**, direto nos autos digitais. Os protocolos **não recebem petições em papel** para processos digitais, salvo exceções previstas.
- Documentos recebidos em papel (exceções, plantão): **digitalizados** e mantidos por **45 dias** para retirada; depois, destruídos.

### Consulta (Seção V)

- **Qualquer pessoa** consulta pela internet as **movimentações e o inteiro teor das decisões**, **exceto** processos em **segredo de justiça**.
- **Partes e advogados** acessam os **autos completos**.
- Segredo: acesso só a partes e procuradores autorizados.

### Tramitação (Seção VI) — destaques

- Os capítulos anteriores das Normas aplicam-se **subsidiariamente**.
- **Tarjas/sinalizações** obrigatórias no sistema (réu preso, prioridade, gratuidade, segredo).
- Filas e subfilas conferidas periodicamente.
- Termos de **conclusão e vista** são dispensados; o juiz assina **eletronicamente**.
- **Citações e intimações eletrônicas:** consideradas feitas quando o destinatário **consulta**; sem consulta, consideram-se feitas após **10 dias corridos** do envio.
- Controle de prazos em filas próprias, conferidas **diariamente**.
- Documentos físicos de processos digitais: digitalizados e guardados por **45 dias**; o que não puder ser digitalizado é entregue em cartório em **10 dias**.
${AVISO_NORMAS}`,
    links: [NSCGJ],
    questoes: [
      q('No processo eletrônico, as petições intermediárias',
        ['devem ser protocoladas em papel no balcão do cartório.', 'são protocoladas eletronicamente, e os setores de protocolo não podem receber petições em papel para processos digitais, salvo as exceções previstas.', 'são enviadas por e-mail ao escrivão.', 'dependem de despacho do juiz para juntada.', 'só podem ser apresentadas pelo MP.'],
        'B', 'Seção IV do Capítulo XI.', 'Prova 2024, questão 62'),
      q('A consulta, pela internet, às movimentações processuais e ao inteiro teor das decisões',
        ['é restrita aos advogados.', 'é livre a qualquer pessoa, exceto nos processos em segredo de justiça.', 'depende de autorização do juiz em todos os casos.', 'só é possível com certificado digital.', 'é vedada.'],
        'B', 'Partes e advogados têm acesso aos autos completos.'),
      q('A intimação eletrônica pelo portal, não consultada pelo destinatário, considera-se realizada após',
        ['24 horas do envio.', '5 dias úteis.', '10 dias corridos do envio.', '15 dias úteis.', '30 dias.'],
        'C', 'Mesma regra da Lei 11.419/2006 (art. 5º, §3º).'),
    ],
    flashcards: [
      ['Processo eletrônico — lei base', 'Lei 11.419/2006.'],
      ['Tempestividade eletrônica', 'Até 24h do último dia, horário de Brasília.'],
      ['Petição intermediária em processo digital', 'Só eletrônica; protocolo não recebe papel (salvo exceções).'],
      ['Consulta pública na internet', 'Movimentações e decisões, exceto segredo de justiça.'],
      ['Intimação eletrônica não lida', 'Considerada feita após 10 dias corridos.'],
      ['Documento em papel digitalizado', 'Guardado por 45 dias.'],
    ],
  }),
];
