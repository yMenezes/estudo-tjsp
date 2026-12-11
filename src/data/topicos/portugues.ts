import { q, topico } from '../types';

const L = [{ label: 'Manual de Redação da Presidência (consulta gramatical)', url: 'https://www4.planalto.gov.br/centrodeestudos/assuntos/manual-de-redacao-da-presidencia-da-republica' }];

export const portugues = [
  topico({
    id: 'pt-interpretacao',
    disciplina: 'portugues',
    titulo: 'Interpretação de texto',
    edital: 'Análise, compreensão e interpretação de textos verbais, não verbais, literários e não literários; informações literais e inferências; ponto de vista do autor; estruturação do texto.',
    peso: 'altissima',
    incidencia: { 2023: 7, 2024: 7, 2025: 3 },
    comoCai: 'A VUNESP dá um texto (crônica, editorial, notícia, tirinha ou poema) e pergunta o que se pode concluir, qual a opinião do autor ou o que uma frase sugere. Em 2025 foram 3 textos: sobre Stephen Hawking, um editorial sobre violência contra a mulher e uma crônica sobre música.',
    resumo: `
### O que a banca quer saber

1. **O que o texto diz** (informação literal): está escrito, com outras palavras.
2. **O que o texto permite concluir** (inferência): não está escrito, mas é consequência lógica do que está.
3. **O que o autor pensa** (ponto de vista): aparece em adjetivos, advérbios ("infelizmente", "felizmente"), ironias e no título.

### Método em 4 passos

1. Leia **primeiro as perguntas**, depois o texto. Assim você já lê procurando algo.
2. Leia o texto inteiro uma vez, sem marcar nada. Na segunda leitura, sublinhe a **ideia principal de cada parágrafo** (normalmente a 1ª frase).
3. Para cada alternativa, volte ao texto e ache **a frase que prova** a resposta. Se não achar, desconfie.
4. Elimine as alternativas com os vícios abaixo.

### Os 4 vícios das alternativas erradas

| Vício | Como reconhecer |
|---|---|
| **Extrapolação** | Vai além do texto: "sempre", "todos", "nunca", "exclusivamente". |
| **Redução** | Pega um detalhe e trata como se fosse a ideia central. |
| **Contradição** | Diz o oposto do texto, às vezes trocando só uma palavra ("aumentou" × "diminuiu"). |
| **Opinião de quem lê** | Afirmação verdadeira no mundo real, mas que o texto não diz. |

> **Pegadinha clássica:** a alternativa correta costuma ser a mais "modesta" — usa "pode", "parece", "em parte". As erradas costumam ser absolutas.

### Tipos de texto

- **Editorial / artigo de opinião:** defende uma tese. Pergunta típica: "o autor critica…", "o texto defende…".
- **Crônica:** fato do cotidiano + reflexão, tom leve, muitas vezes irônico.
- **Notícia:** informa, em 3ª pessoa, sem opinião explícita.
- **Tirinha / charge (texto não verbal):** o humor vem da quebra de expectativa no último quadrinho. Leia a imagem junto com a fala.
- **Poema:** atenção ao sentido figurado; a pergunta costuma ser sobre o que um verso "sugere".

### Termos que aparecem no enunciado

- "Infere-se" / "conclui-se" / "depreende-se" → inferência.
- "De acordo com o texto" / "segundo o texto" → informação literal.
- "O autor" / "o cronista" "sugere", "critica", "ironiza" → ponto de vista.
`,
    links: L,
    questoes: [
      q('Leia: "Muitos acreditam que trabalhar em casa é sinônimo de descanso. Quem já tentou sabe que a casa cobra outro tipo de disciplina: ninguém vigia o relógio, mas o relógio continua correndo." Conclui-se corretamente que o autor',
        ['considera o trabalho em casa mais cansativo que o presencial.', 'contesta a ideia de que o trabalho em casa dispensa esforço.', 'defende que o trabalho em casa seja proibido.', 'afirma que ninguém consegue trabalhar em casa.', 'sugere que o relógio é o maior inimigo do trabalhador.'],
        'B', 'O autor apresenta uma crença ("sinônimo de descanso") e a contesta ("cobra outro tipo de disciplina"). As outras alternativas extrapolam: o texto não compara cansaço, não fala em proibir nem diz que "ninguém consegue".'),
      q('Em um editorial, lê-se: "Os números de feminicídio caíram, mas é cedo para comemorar: as denúncias de agressão seguem subindo." O trecho permite concluir que o editorialista',
        ['considera o problema da violência contra a mulher resolvido.', 'vê com cautela a queda de um indicador, diante da alta de outro.', 'acredita que as denúncias falsas aumentaram.', 'critica a divulgação dos números de feminicídio.', 'defende o fim das estatísticas oficiais.'],
        'B', '"Mas é cedo para comemorar" mostra cautela; a justificativa é a alta das denúncias. Nada indica denúncias falsas nem crítica à divulgação dos números.', 'Prova 2025, questão sobre editorial'),
      q('Na tirinha, o filho diz: "Pai, posso ficar mais 5 minutos no celular?" O pai responde: "Pode, se me disser quanto tempo ficou hoje." No último quadro, o filho guarda o celular em silêncio. O humor resulta',
        ['da ingenuidade do pai.', 'da revelação implícita de que o filho já usou o celular demais.', 'do fato de o celular ter descarregado.', 'da desobediência do filho.', 'da falta de diálogo entre pai e filho.'],
        'B', 'O silêncio do filho sugere que ele ficou tempo demais no celular — algo que não é dito, mas inferido. É uma inferência a partir de linguagem não verbal.'),
      q('"O cometa passou pela cidade e deixou um rastro de saudade." Considerando o contexto em que o "cometa" é um músico que fez um único show na cidade, a palavra foi usada',
        ['em sentido literal, para indicar um astro.', 'em sentido figurado, para indicar algo raro e passageiro.', 'como ironia ao fracasso do show.', 'para indicar que o músico era estrangeiro.', 'como sinônimo de multidão.'],
        'B', 'Comparação implícita (metáfora): o músico, como um cometa, aparece raramente e vai embora logo.', 'Prova 2025, questão 12'),
      q('Assinale a alternativa que contém uma EXTRAPOLAÇÃO do trecho: "Parte dos alunos prefere aulas gravadas, porque pode assistir no próprio ritmo."',
        ['Alguns alunos preferem aulas gravadas.', 'O ritmo próprio é uma vantagem apontada para as aulas gravadas.', 'Todos os alunos rejeitam as aulas ao vivo.', 'Há alunos que valorizam a flexibilidade.', 'A preferência mencionada não é de todos os alunos.'],
        'C', '"Parte dos alunos" não autoriza concluir "todos". Palavras absolutas (todos, nunca, sempre) são o sinal mais comum de extrapolação.'),
    ],
    flashcards: [
      ['Inferência', 'O que se conclui logicamente do texto, mesmo sem estar escrito.'],
      ['Extrapolação', 'Alternativa que vai além do texto — desconfie de "todos", "sempre", "nunca", "exclusivamente".'],
      ['Onde costuma estar a ideia principal do parágrafo?', 'Na primeira frase (frase-tópico).'],
      ['Editorial × notícia', 'Editorial opina e defende uma tese; notícia informa sem opinião explícita.'],
      ['Humor em tirinha', 'Normalmente vem da quebra de expectativa no último quadro.'],
    ],
  }),

  topico({
    id: 'pt-semantica',
    disciplina: 'portugues',
    titulo: 'Sentido das palavras: sinônimos, antônimos e sentido figurado',
    edital: 'Significação contextual de palavras e expressões; sinônimos e antônimos; sentido próprio e figurado das palavras.',
    peso: 'altissima',
    incidencia: { 2023: 4, 2024: 5, 2025: 5 },
    comoCai: 'Pede o sinônimo ou antônimo de uma palavra NO CONTEXTO (em 2025: "indelével", "implacável", "excepcionais"; em 2024: "obsoleto × hodierno") ou o sentido de uma expressão figurada (metáfora "cometa", metonímia, expressões idiomáticas).',
    resumo: `
### Regra de ouro: o contexto manda

A mesma palavra muda de sentido conforme a frase. Antes de escolher o sinônimo, **substitua na frase** e veja se o sentido se mantém.

- "Ele tem uma **ficha** limpa" (histórico) × "Coloquei a **ficha** no telefone" (peça).

### Palavras que a VUNESP já cobrou (e parecidas)

| Palavra | Sentido | Antônimo |
|---|---|---|
| indelével | que não se apaga | efêmero, passageiro |
| implacável | que não perdoa, inflexível | complacente, tolerante |
| obsoleto | ultrapassado | hodierno, atual, moderno |
| hodierno | atual, de hoje | antigo, obsoleto |
| conciso | breve, resumido | prolixo, extenso |
| perene | duradouro | efêmero, transitório |
| exíguo | pequeno, escasso | amplo, abundante |
| profícuo | proveitoso, útil | inútil, improdutivo |
| inócuo | que não faz efeito / não faz mal | nocivo, eficaz |
| ímprobo | desonesto | probo, honesto |
| célere | rápido | moroso, lento |
| cioso | cuidadoso, zeloso | descuidado, negligente |
| ratificar | confirmar | — (≠ retificar = corrigir) |

### Parônimos (parecidos, mas diferentes)

- **ratificar** (confirmar) × **retificar** (corrigir)
- **descrição** (descrever) × **discrição** (ser discreto)
- **eminente** (importante) × **iminente** (prestes a acontecer)
- **infligir** (aplicar pena) × **infringir** (desrespeitar regra)
- **mandato** (de político) × **mandado** (ordem judicial)
- **despercebido** (não notado) × **desapercebido** (desprevenido)

### Sentido figurado — figuras que caem

- **Metáfora:** comparação sem "como". "Ele é um **cometa**."
- **Comparação:** com "como", "feito", "tal qual". "Passou **como** um cometa."
- **Metonímia:** troca uma palavra por outra relacionada. "Li **Machado**" (a obra), "bebeu um **copo**" (o conteúdo), "a **Coroa** decidiu" (o rei).
- **Hipérbole:** exagero. "Já falei **mil vezes**."
- **Eufemismo:** suaviza. "Ele **partiu**" (morreu).
- **Ironia:** diz o contrário do que pensa. "Que **ótimo**, perdi o ônibus."
- **Prosopopeia (personificação):** dá ação humana a coisa. "O relógio **cobrava** pressa."

### Expressões idiomáticas

"Pagar o pato" (levar a culpa), "chover no molhado" (repetir o óbvio), "pôr as barbas de molho" (precaver-se), "dar com os burros n'água" (fracassar), "fazer vista grossa" (fingir não ver).
`,
    links: L,
    questoes: [
      q('Em "A experiência deixou uma marca indelével em sua memória", a palavra destacada tem como antônimo:',
        ['permanente', 'efêmera', 'profunda', 'dolorosa', 'evidente'],
        'B', 'Indelével = que não se apaga. O antônimo é efêmero (passageiro). "Permanente" é sinônimo.', 'Prova 2025, questão 3'),
      q('Em "O técnico foi implacável com os erros da equipe", o antônimo de "implacável" é:',
        ['severo', 'rigoroso', 'complacente', 'exigente', 'firme'],
        'C', 'Implacável = que não perdoa. Complacente = tolerante, condescendente. As demais são sinônimos ou próximas.', 'Prova 2025, questão 8'),
      q('Assinale a frase em que há METONÍMIA.',
        ['A cidade dormia sob a chuva.', 'Ela é uma flor de pessoa.', 'Bebeu dois copos de suco antes de sair.', 'Já te disse isso um milhão de vezes.', 'O vento sussurrava segredos.'],
        'C', '"Dois copos" = o continente pelo conteúdo (metonímia). "A cidade dormia" e "o vento sussurrava" são personificação; "flor de pessoa" é metáfora; "um milhão de vezes" é hipérbole.'),
      q('Em "O sistema antigo tornou-se obsoleto diante das ferramentas hodiernas", as palavras destacadas significam, respectivamente:',
        ['moderno e antigo', 'ultrapassado e atuais', 'caro e baratas', 'lento e rápidas', 'inútil e perigosas'],
        'B', 'Obsoleto = ultrapassado; hodierno = de hoje, atual.', 'Prova 2024, questão 22'),
      q('Assinale a alternativa em que o termo foi empregado corretamente.',
        ['O juiz expediu o mandato de prisão.', 'A testemunha pediu para retificar o depoimento, corrigindo a data.', 'O perigo era eminente: a ponte ia cair.', 'Passou desapercebido por todos na festa.', 'O réu infligiu a lei de trânsito.'],
        'B', 'Retificar = corrigir. Erros: "mandado" de prisão (ordem judicial); "iminente" (prestes a acontecer); "despercebido" (não notado); "infringiu" (desrespeitou).'),
      q('"Depois de tantas promessas, o candidato deu com os burros n\'água." A expressão significa que ele',
        ['venceu com folga.', 'fracassou.', 'mudou de ideia.', 'pagou pelos erros de outros.', 'repetiu o óbvio.'],
        'B', '"Dar com os burros n\'água" = fracassar, não conseguir o que pretendia.'),
    ],
    flashcards: [
      ['indelével', 'Que não se apaga. Antônimo: efêmero.'],
      ['implacável', 'Que não perdoa, inflexível. Antônimo: complacente.'],
      ['obsoleto × hodierno', 'Ultrapassado × atual.'],
      ['ratificar × retificar', 'Confirmar × corrigir.'],
      ['eminente × iminente', 'Importante, ilustre × prestes a acontecer.'],
      ['infligir × infringir', 'Aplicar (pena) × desrespeitar (lei).'],
      ['mandato × mandado', 'Período de um político × ordem judicial.'],
      ['Metonímia', 'Troca por relação de proximidade: autor pela obra, copo pelo conteúdo.'],
      ['cioso', 'Cuidadoso, zeloso. Antônimo: negligente.'],
      ['prolixo', 'Que fala ou escreve demais. Antônimo: conciso.'],
    ],
  }),

  topico({
    id: 'pt-coesao',
    disciplina: 'portugues',
    titulo: 'Coesão e conectivos (relações entre ideias)',
    edital: 'Estruturação do texto: relações entre ideias; recursos de coesão.',
    peso: 'altissima',
    incidencia: { 2023: 5, 2024: 3, 2025: 2 },
    comoCai: 'Pergunta o sentido de um conectivo ("mas", "pois", "embora", "para") ou pede para trocar um conectivo por outro sem mudar o sentido. Também pede a que palavra um pronome se refere (coesão referencial). Em 2025: relação de causa e consequência e o valor de "com", "para", "mas" e "e".',
    resumo: `
### Tabela dos conectivos (decore pelo sentido)

| Relação | Conectivos |
|---|---|
| **Adição** | e, também, além disso, não só… mas também, nem |
| **Oposição (adversativa)** | mas, porém, contudo, todavia, entretanto, no entanto |
| **Concessão** | embora, ainda que, mesmo que, apesar de, conquanto, posto que |
| **Causa** | porque, pois (antes do verbo), já que, visto que, uma vez que, como (no início) |
| **Consequência** | tão… que, tanto… que, de modo que, de sorte que |
| **Conclusão** | logo, portanto, por isso, assim, pois (depois do verbo, entre vírgulas) |
| **Condição** | se, caso, desde que, contanto que, a menos que |
| **Finalidade** | para que, a fim de que, para |
| **Tempo** | quando, enquanto, logo que, assim que, desde que |
| **Comparação** | como, tal qual, mais… do que |
| **Conformidade** | conforme, segundo, consoante, como |
| **Proporção** | à medida que, à proporção que, quanto mais… mais |
| **Explicação** | pois, porque (depois de ordem/opinião), isto é, ou seja |

> **Oposição × concessão:** "Estudou, **mas** não passou" (o "mas" introduz o que se impõe). "**Embora** tenha estudado, não passou" (o "embora" introduz o obstáculo que não impediu).

> **"Pois" muda de sentido pela posição:** "Fique, **pois** vai chover" (explicação/causa). "Vai chover; fique, **pois**, em casa" (conclusão).

> **"Desde que"** pode ser tempo ("desde que cheguei") ou condição ("aceito, desde que pague").

### Coesão referencial

Pronomes e outras palavras retomam algo já dito, evitando repetição:
- **Anáfora:** retoma o que veio antes. "Comprei **um livro**. **Ele** é ótimo."
- **Catáfora:** anuncia o que vem depois. "Só quero **isto**: paz."
- **Este/esse:** "este" anuncia o que vem; "esse" retoma o que foi dito.
- **"Onde"** só para lugar físico. Para outros casos, use "em que", "no qual".

### Como resolver "substituição sem alterar o sentido"

1. Descubra a relação do conectivo original (use a tabela).
2. Procure na alternativa outro conectivo **da mesma linha**.
3. Confira se o verbo precisa mudar ("embora" pede subjuntivo: "embora **tenha**").
`,
    links: L,
    questoes: [
      q('Em "Ele estudou muito, mas não conseguiu a vaga", o termo destacado pode ser substituído, sem alteração de sentido, por:',
        ['portanto', 'porque', 'contudo', 'conforme', 'logo'],
        'C', '"Mas" é adversativo; "contudo" também. "Portanto" e "logo" são conclusivos; "porque", causal; "conforme", conformidade.'),
      q('"Embora o processo fosse simples, a decisão demorou meses." A relação expressa pela oração iniciada por "embora" é de',
        ['causa', 'concessão', 'consequência', 'finalidade', 'condição'],
        'B', '"Embora" introduz um fato que poderia impedir o outro, mas não impediu: concessão.'),
      q('"Choveu tanto que a audiência foi adiada." A oração destacada ("que a audiência foi adiada") expressa',
        ['causa', 'consequência', 'finalidade', 'conclusão', 'comparação'],
        'B', '"Tanto… que" é a estrutura típica de consequência. A causa é "choveu tanto".', 'Prova 2025, questão 10'),
      q('Assinale a alternativa em que "desde que" expressa CONDIÇÃO.',
        ['Desde que se mudou, não liga mais.', 'Trabalha aqui desde que se formou.', 'Você pode sair, desde que volte às 18h.', 'Não chove desde que o verão começou.', 'Desde que nasceu, mora em Santos.'],
        'C', 'Em "desde que volte às 18h", a expressão equivale a "contanto que" (condição). Nas outras frases, indica tempo.'),
      q('Em "A juíza ouviu as testemunhas. Elas confirmaram a versão do autor", o pronome "Elas"',
        ['anuncia um termo que virá depois.', 'retoma "as testemunhas".', 'retoma "a juíza".', 'refere-se ao autor.', 'não tem referente no texto.'],
        'B', 'Pronome que retoma termo anterior: coesão referencial por anáfora.'),
      q('"Estude com antecedência, pois a prova é longa." A palavra "pois" introduz',
        ['uma conclusão.', 'uma explicação.', 'uma oposição.', 'uma condição.', 'uma finalidade.'],
        'B', '"Pois" antes do verbo, depois de uma ordem ("estude"), é explicativo. Seria conclusivo se viesse depois do verbo, entre vírgulas.'),
    ],
    flashcards: [
      ['Conectivos adversativos', 'mas, porém, contudo, todavia, entretanto, no entanto'],
      ['Conectivos concessivos', 'embora, ainda que, mesmo que, apesar de, conquanto, posto que'],
      ['Conectivos conclusivos', 'logo, portanto, por isso, assim, pois (posposto ao verbo)'],
      ['Estrutura de consequência', 'tão/tanto… que; de modo que; de sorte que'],
      ['"Desde que": dois sentidos', 'Tempo ("desde que cheguei") ou condição ("desde que pague").'],
      ['Anáfora × catáfora', 'Anáfora retoma o que veio antes; catáfora anuncia o que vem depois.'],
      ['Este × esse', '"Este" anuncia (catáfora); "esse" retoma (anáfora).'],
    ],
  }),

  topico({
    id: 'pt-concordancia',
    disciplina: 'portugues',
    titulo: 'Concordância verbal e nominal',
    edital: 'Concordância verbal e nominal.',
    peso: 'alta',
    incidencia: { 2023: 1, 2024: 1, 2025: 3 },
    comoCai: 'Pede a frase "de acordo com a norma-padrão". Casos favoritos: verbo "haver" no sentido de existir, sujeito depois do verbo, "meio/meia", "anexo", "é proibido entrada", números ("duzentos e cinquenta gramas").',
    resumo: `
### Concordância verbal — casos que mais caem

1. **Sujeito depois do verbo:** o verbo concorda normalmente. "**Faltam** dois documentos." "**Chegaram** as certidões."
2. **Haver = existir/acontecer** → **impessoal, sempre no singular**. "**Houve** muitos recursos." "**Deve haver** erros." (o auxiliar também fica no singular)
3. **Fazer indicando tempo** → singular. "**Faz** dois anos que trabalho aqui."
4. **Existir, ocorrer, acontecer** → concordam com o sujeito. "**Existem** muitos recursos."
5. **Sujeito composto antes do verbo** → plural. "O juiz e o promotor **chegaram**."
6. **Pronome "se" + verbo transitivo direto (voz passiva)** → concorda com o sujeito. "**Vendem-se** casas." "**Alugam-se** salas."
7. **"Se" + verbo que pede preposição (índice de indeterminação)** → singular. "**Precisa-se** de escreventes." "**Trata-se** de casos graves."
8. **Um dos que** → geralmente plural. "Ele é um dos que **mais estudam**."
9. **Porcentagem** → concorda com o número ou com o termo seguinte. "30% dos candidatos **faltaram**."
10. **Verbo "ser"** concorda com o predicativo em horas e datas: "**São** dez horas." "**É** uma hora."

### Concordância nominal — casos que mais caem

| Palavra | Regra | Exemplo |
|---|---|---|
| **meio** (= metade) | concorda | meia hora, meio-dia e **meia** (hora) |
| **meio** (= um pouco) | não varia | ela está **meio** cansada |
| **anexo, incluso, obrigado, mesmo, próprio** | concordam | segue **anexa** a cópia; elas **mesmas** |
| **bastante** (= muitos) | concorda | **bastantes** provas |
| **bastante** (= muito, advérbio) | não varia | estão **bastante** atentas |
| **é proibido / é necessário** | sem artigo: invariável; com artigo: concorda | **é proibido entrada**; **é proibida a entrada** |
| **menos, alerta** | nunca variam | **menos** pessoas |
| **grama** (peso) | masculino | **duzentos e cinquenta gramas** |

> **Pegadinha de 2025:** "meia" + "duzentos e cinquenta gramas". Grama (unidade de peso) é masculino.
`,
    links: L,
    questoes: [
      q('Assinale a frase de acordo com a norma-padrão.',
        ['Houveram muitas reclamações no cartório.', 'Devem haver erros na planilha.', 'Faz três meses que o processo está parado.', 'Fazem dois anos que ela estuda.', 'Haviam pessoas aguardando na fila.'],
        'C', '"Fazer" indicando tempo é impessoal (singular). "Haver" = existir também fica no singular, inclusive o auxiliar: "Houve", "Deve haver", "Havia".', 'Prova 2025, questão 14'),
      q('Assinale a alternativa correta quanto à concordância nominal.',
        ['Segue anexo as certidões.', 'Comprei duzentas e cinquenta gramas de queijo.', 'Era meio-dia e meia quando a audiência começou.', 'As servidoras mesmo fizeram a juntada.', 'Ela ficou meia preocupada.'],
        'C', '"Meio-dia e meia (hora)". Correções: "seguem anexas as certidões"; "duzentos e cinquenta gramas"; "as servidoras mesmas"; "meio preocupada" (advérbio).', 'Prova 2025, questão 16'),
      q('Assinale a frase correta.',
        ['Precisam-se de escreventes.', 'Vende-se terrenos no litoral.', 'Alugam-se salas comerciais.', 'Tratam-se de casos urgentes.', 'Consertam-se relógios e conserta-se bicicletas.'],
        'C', '"Alugar" é transitivo direto: voz passiva sintética, o verbo concorda com "salas". "Precisar de" e "tratar de" pedem preposição → singular. "Vendem-se terrenos"; "consertam-se bicicletas".'),
      q('Assinale a alternativa em que a concordância está correta.',
        ['É proibida entrada de pessoas estranhas.', 'A água é bom para a saúde.', 'Estavam bastante cansadas após a prova.', 'Haviam menas pessoas na sala.', 'Fica proibido a saída antes das 14h.'],
        'C', '"Bastante" = muito (advérbio, modifica "cansadas") → invariável. Nas outras: sem artigo fica "é proibido entrada"; com artigo concorda ("a água é boa", "fica proibida a saída"); e o certo é "havia menos pessoas".'),
      q('"Chegou o ofício e a certidão." Quanto à concordância, a frase',
        ['está errada: o verbo deveria estar obrigatoriamente no plural.', 'está correta: com sujeito composto posposto, o verbo pode concordar com o núcleo mais próximo.', 'está errada: "ofício" deveria estar no plural.', 'está correta apenas se houver vírgula após "ofício".', 'está errada: o verbo deveria ser "Chegaram-se".'],
        'B', 'Sujeito composto depois do verbo: o verbo pode ir para o plural ou concordar com o núcleo mais próximo ("Chegou o ofício e a certidão").'),
    ],
    flashcards: [
      ['Haver no sentido de existir', 'Impessoal: sempre singular. "Houve problemas." "Deve haver erros."'],
      ['Fazer indicando tempo', 'Singular: "Faz dois anos".'],
      ['Vendem-se casas × Precisa-se de casas', 'Verbo transitivo direto + se concorda; verbo com preposição + se fica no singular.'],
      ['meio-dia e meia', 'Correto: "meia hora".'],
      ['"meio" = um pouco', 'Invariável: "ela está meio cansada".'],
      ['grama (peso)', 'Masculino: "duzentos gramas".'],
      ['é proibido entrada × é proibida a entrada', 'Sem artigo: invariável. Com artigo: concorda.'],
      ['menos', 'Nunca varia: "menos pessoas" (nunca "menas").'],
    ],
  }),

  topico({
    id: 'pt-regencia-crase',
    disciplina: 'portugues',
    titulo: 'Regência e crase',
    edital: 'Regência verbal e nominal; emprego do sinal indicativo de crase.',
    peso: 'alta',
    incidencia: { 2023: 2, 2024: 3, 2025: 1 },
    comoCai: 'Pergunta qual frase está correta quanto à preposição exigida pelo verbo/nome e ao uso da crase. Já caíram: "dedicar-se a", "recorrer a", "simpatizar com", "cioso de".',
    resumo: `
### Crase = preposição "a" + artigo "a"

**Teste rápido:** troque a palavra feminina por uma masculina. Se aparecer **"ao"**, tem crase.
- "Fui **à** farmácia" → "Fui **ao** mercado" ✔ crase.
- "Comprei **a** blusa" → "Comprei **o** casaco" ✘ sem crase.

### Sempre tem crase

- Horas exatas: "**às** 14h", "das 8h **às** 17h".
- Locuções femininas: **à** medida que, **à** noite, **às** vezes, **à** vista, **às** pressas, **à** procura de.
- "À moda de" (mesmo oculta): "bife **à** milanesa".

### Nunca tem crase

- Antes de **masculino**: "a pé", "a prazo".
- Antes de **verbo**: "começou **a** estudar".
- Antes da maioria dos **pronomes**: "a ela", "a esta", "a você", "a quem".
- Entre **palavras repetidas**: "cara **a** cara", "gota **a** gota".
- "a" no singular antes de palavra no **plural**: "refiro-me **a** pessoas" (sem artigo).

### Crase facultativa

- Antes de **nome próprio feminino**: "Entreguei **a/à** Maria".
- Antes de **pronome possessivo feminino**: "Refiro-me **a/à** sua proposta".
- Depois de **até**: "Fui até **a/à** porta".

### Regência verbal — os que mais caem

| Verbo | Regência correta |
|---|---|
| **assistir** (ver) | assistir **ao** filme |
| **assistir** (ajudar) | assistir o paciente (direto) |
| **aspirar** (desejar) | aspirar **ao** cargo |
| **visar** (pretender) | visar **ao** sucesso |
| **obedecer / desobedecer** | obedecer **ao** regulamento |
| **preferir** | preferir isto **a** aquilo (nunca "do que", nem "mais") |
| **implicar** (acarretar) | implica gastos (direto, sem "em") |
| **chegar / ir** | chegar **a** (não "em") São Paulo |
| **namorar** | namorar alguém (sem "com") |
| **esquecer / lembrar** | esqueci o livro / esqueci-**me do** livro |
| **recorrer** | recorrer **a** algo/alguém |
| **simpatizar** | simpatizar **com** (não é pronominal: nunca "simpatizar-se") |
| **proceder** (realizar) | proceder **a** uma análise |
| **informar** | informar algo **a** alguém / alguém **de** algo |

### Regência nominal

Ansioso **por**, apto **a/para**, cioso **de**, compatível **com**, contrário **a**, favorável **a**, imune **a**, residente **em**, situado **em**, preferível **a**, acessível **a**.
`,
    links: L,
    questoes: [
      q('Assinale a alternativa correta quanto à crase.',
        ['A audiência começa às 14h e termina às 16h.', 'Ela começou à estudar para o concurso.', 'Fomos à pé até o fórum.', 'Refiro-me à pessoas que faltaram.', 'Entregou o ofício à ele.'],
        'A', 'Horas exatas têm crase. Não há crase antes de verbo ("a estudar"), de palavra masculina ("a pé"), de "a" singular antes de plural ("a pessoas") nem de pronome pessoal ("a ele").'),
      q('Assinale a frase correta quanto à regência.',
        ['Prefiro estudar de manhã do que à noite.', 'Os candidatos assistiram a palestra.', 'Ela aspira ao cargo de chefe de seção.', 'Chegamos no fórum cedo.', 'O servidor simpatizou-se com a proposta.'],
        'C', '"Aspirar" (desejar) pede "a". Correções: "prefiro estudar de manhã a estudar à noite"; "assistiram à palestra"; "chegamos ao fórum"; "simpatizou com".', 'Prova 2024, questão 9'),
      q('"A servidora dedicou-se ___ análise dos autos e chegou ___ conclusões importantes." Preenchem corretamente as lacunas:',
        ['a – à', 'à – a', 'à – à', 'a – a', 'há – a'],
        'B', '"Dedicar-se a" + "a análise" = à. "Chegar a conclusões" (plural, sem artigo) = a.', 'Prova 2025, questão 2'),
      q('Assinale a alternativa em que a crase é FACULTATIVA.',
        ['Fui à secretaria.', 'Entreguei o documento à Joana.', 'Saiu às pressas.', 'Assistiu à sessão.', 'Chegou à uma hora.'],
        'B', 'Antes de nome próprio feminino, o artigo é opcional, logo a crase é facultativa.'),
      q('"O escrevente era muito ___ de suas obrigações." Completa a frase, de acordo com a norma-padrão:',
        ['cioso', 'ciosos', 'ciosa com', 'cioso com', 'cioso em'],
        'A', '"Cioso de" (cuidadoso com). A preposição "de" já está na frase.', 'Prova 2024, questão 24'),
    ],
    flashcards: [
      ['Teste da crase', 'Troque por palavra masculina: se virar "ao", tem crase.'],
      ['Crase antes de verbo?', 'Nunca. "Começou a estudar."'],
      ['Crase antes de nome próprio feminino', 'Facultativa: "a/à Maria".'],
      ['assistir (ver)', 'assistir AO jogo.'],
      ['preferir', 'preferir X A Y (nunca "do que").'],
      ['implicar (acarretar)', 'Transitivo direto: "implica gastos".'],
      ['simpatizar', 'simpatizar COM — e não é pronominal.'],
      ['chegar', 'chegar A (não "em") algum lugar.'],
    ],
  }),

  topico({
    id: 'pt-pontuacao',
    disciplina: 'portugues',
    titulo: 'Pontuação',
    edital: 'Pontuação.',
    peso: 'alta',
    incidencia: { 2023: 1, 2024: 1, 2025: 2 },
    comoCai: 'Pede a frase com pontuação correta, ou se a retirada/inclusão de vírgulas muda o sentido. Em 2025: expressões explicativas intercaladas ("isto é", "ou melhor") e pontuação com pronomes.',
    resumo: `
### Regra-mãe: nunca separe com vírgula

- **Sujeito e verbo:** "Os servidores do cartório, chegaram" ✘
- **Verbo e complemento:** "O juiz deferiu, o pedido" ✘

### Use vírgula para…

1. **Isolar o vocativo:** "**Maria**, venha cá."
2. **Isolar o aposto explicativo:** "São Paulo, **a maior cidade do país**, …"
3. **Expressões explicativas:** isto é, ou seja, ou melhor, por exemplo → entre vírgulas.
4. **Adjunto adverbial deslocado** (no início ou meio da frase). Se for **curto**, a vírgula é opcional: "Ontem(,) o juiz decidiu." Se for longo, use: "Depois de três horas de audiência, o juiz decidiu."
5. **Conjunções intercaladas:** "O pedido, **porém**, foi negado." "Saiu, **portanto**, mais cedo."
6. **Orações adjetivas explicativas:** "Os candidatos, **que estudaram**, passaram" (todos estudaram).
   - Sem vírgula = restritiva: "Os candidatos **que estudaram** passaram" (só os que estudaram).
7. **Elipse do verbo:** "Eu fiquei com o processo; ela, com os ofícios."
8. **Antes de "mas"** (e conjunções adversativas): "Tentou, **mas** não conseguiu."
9. **Datas e lugares:** "São Paulo, 14 de março de 2027."

### "E" com vírgula?

Em regra, não. Mas use vírgula antes de "e" quando os sujeitos são diferentes ("O juiz saiu, **e** o promotor ficou") ou quando o "e" tem valor adversativo ("Estudou muito, **e** não passou").

### Outros sinais

- **Ponto e vírgula (;)**: separa itens de enumeração longa e orações que já têm vírgula.
- **Dois-pontos (:)**: antes de enumeração, explicação ou citação.
- **Travessão / parênteses**: intercalações, como a vírgula, com mais destaque.
`,
    links: L,
    questoes: [
      q('Assinale a alternativa corretamente pontuada.',
        ['Os escreventes do 2º Ofício, concluíram a juntada.', 'O juiz, deferiu o pedido de tutela.', 'A audiência, aliás, foi remarcada para sexta-feira.', 'Encaminhei ao arquivo, os autos findos.', 'Maria venha ao balcão por favor.'],
        'C', '"Aliás" é intercalado e fica entre vírgulas. Nas outras: vírgula entre sujeito e verbo ("Os escreventes…, concluíram"; "O juiz, deferiu"), entre verbo e complemento ("Encaminhei…, os autos") e falta de vírgula no vocativo ("Maria, venha…, por favor").'),
      q('"Os candidatos que estudaram passaram." Se forem colocadas vírgulas ("Os candidatos, que estudaram, passaram."), a frase passa a indicar que',
        ['apenas alguns candidatos estudaram.', 'todos os candidatos estudaram e passaram.', 'nenhum candidato passou.', 'só os que não estudaram passaram.', 'o sentido não se altera.'],
        'B', 'Com vírgulas, a oração é explicativa (vale para todos). Sem vírgulas, é restritiva (só uma parte).'),
      q('Assinale a frase em que a vírgula marca a omissão de um verbo.',
        ['João, traga o processo.', 'Eu cuido dos ofícios; você, das certidões.', 'Ontem, choveu muito.', 'Estudou, mas não passou.', 'Santos, 10 de março de 2027.'],
        'B', 'Em "você, das certidões", a vírgula substitui o verbo "cuida" (elipse). Nas outras, a vírgula marca vocativo, adjunto adverbial, oração com "mas" e data.'),
      q('Assinale a alternativa em que as vírgulas foram empregadas para isolar uma expressão explicativa.',
        ['O processo, isto é, os autos físicos, foi digitalizado.', 'Na sexta-feira, haverá expediente.', 'Pedro, Ana e Luísa chegaram.', 'Ele saiu, e ela ficou.', 'Se chover, a sessão será adiada.'],
        'A', '"Isto é" introduz uma explicação e é isolado por vírgulas.', 'Prova 2025, questão 15'),
    ],
    flashcards: [
      ['Pode separar sujeito e verbo com vírgula?', 'Nunca.'],
      ['Vocativo', 'Sempre isolado por vírgula: "Maria, venha."'],
      ['Oração adjetiva com vírgulas', 'Explicativa: vale para todos.'],
      ['Oração adjetiva sem vírgulas', 'Restritiva: só para uma parte.'],
      ['"isto é", "ou seja", "ou melhor"', 'Ficam entre vírgulas.'],
      ['Vírgula antes de "e"', 'Quando os sujeitos são diferentes ou o "e" tem sentido de "mas".'],
    ],
  }),

  topico({
    id: 'pt-colocacao',
    disciplina: 'portugues',
    titulo: 'Colocação pronominal',
    edital: 'Colocação dos pronomes.',
    peso: 'alta',
    incidencia: { 2023: 1, 2024: 3, 2025: 1 },
    comoCai: 'Pergunta qual frase segue a norma-padrão quanto à posição do pronome (me, te, se, o, a, lhe, nos…). Em 2024 caíram 3: próclise com palavra atrativa e mesóclise ("tornar-se-á").',
    resumo: `
### As três posições

- **Próclise** (antes do verbo): "Não **me** ligue."
- **Ênclise** (depois do verbo, com hífen): "Ligue-**me** amanhã."
- **Mesóclise** (no meio): "Ligar-**te**-ei." — só com **futuro do presente** e **futuro do pretérito**.

### Próclise obrigatória (palavras que "puxam" o pronome)

1. **Palavras negativas:** não, nunca, jamais, ninguém, nada. "**Não se** esqueça."
2. **Advérbios** (sem vírgula depois): "**Aqui se** trabalha." "**Ontem me** ligaram."
3. **Pronomes relativos:** que, quem, onde, o qual. "O processo **que me** deram."
4. **Pronomes indefinidos:** tudo, todos, alguém, algo. "**Tudo se** resolve."
5. **Conjunções subordinativas:** quando, se, embora, porque, conforme. "**Quando me** chamaram…"
6. **Frases exclamativas e optativas** (desejo): "**Deus te** abençoe!"
7. **Frases interrogativas:** "**Quem te** disse?"
8. **Em + gerúndio:** "**Em se** tratando de prazos…"

### Ênclise obrigatória

- **Início de frase:** nunca comece frase com pronome oblíquo. "**Me** empresta" ✘ → "Empresta-**me**" ✔
- **Verbo no imperativo afirmativo:** "Entregue-**o** hoje."
- **Gerúndio sem "em":** "Saiu, deixando-**o** sozinho."
- **Infinitivo impessoal** (preferencialmente): "Convém ouvi-**lo**."

### Mesóclise

Futuro do presente ou do pretérito **sem palavra atrativa** antes:
- "Entregar-**se**-á o processo." "Tornar-**se**-ia difícil."
- Com palavra atrativa, volta a ser próclise: "**Não se** entregará."
- **Nunca** ênclise com futuro: "Entregará-se" ✘

### Pronomes "o, a, os, as" depois do verbo

- Verbo terminado em **r, s, z** → cai a letra e vira **lo, la**: "fazer + o = fazê-**lo**", "fiz + o = fi-**lo**".
- Verbo terminado em **som nasal (m, ão, õe)** → **no, na**: "fizeram + o = fizeram-**no**".
`,
    links: L,
    questoes: [
      q('Assinale a frase que segue a norma-padrão quanto à colocação pronominal.',
        ['Me entregue o ofício até amanhã.', 'Nunca esqueça-se dos prazos.', 'Não se esqueça de juntar a procuração.', 'Entregarei-lhe o documento amanhã.', 'O servidor que avisou-me já saiu.'],
        'C', '"Não" atrai o pronome (próclise). Nas outras: não se começa frase com pronome ("Entregue-me"); "nunca" atrai ("nunca se esqueça"); futuro sem palavra atrativa pede mesóclise ("entregar-lhe-ei"); "que" atrai ("que me avisou").', 'Prova 2024, questão 8'),
      q('Reescrevendo "O processo se tornará mais rápido com o eproc" no início de frase e sem palavra atrativa, a forma de acordo com a norma-padrão é:',
        ['Se tornará mais rápido o processo…', 'Tornará-se mais rápido o processo…', 'Tornar-se-á mais rápido o processo…', 'Torna-se-á mais rápido o processo…', 'Tornar-á-se mais rápido o processo…'],
        'C', 'Futuro do presente sem palavra atrativa e no início da frase exige mesóclise: "tornar-se-á".', 'Prova 2024, questão 23'),
      q('"Os autos? O escrevente já ___ ." Completa corretamente a lacuna:',
        ['juntou-os', 'os juntou', 'juntou-lhes', 'lhes juntou', 'juntou eles'],
        'B', '"Já" é advérbio e atrai o pronome: "já os juntou". "Lhes" é objeto indireto; "juntar" pede objeto direto ("os").'),
      q('Assinale a alternativa correta.',
        ['Vou fazer-lo agora.', 'Vou fazê-lo agora.', 'Vou faze-o agora.', 'Vou fazer ele agora.', 'Vou o fazer-lo agora.'],
        'B', 'Verbo terminado em "r" + "o" → cai o "r" e o pronome vira "lo": fazê-lo.'),
    ],
    flashcards: [
      ['Pode começar frase com pronome oblíquo?', 'Não (norma-padrão): "Empresta-me", não "Me empresta".'],
      ['Palavras que atraem o pronome', 'Negativas, advérbios, relativos, indefinidos, conjunções subordinativas.'],
      ['Mesóclise', 'Só no futuro do presente ou do pretérito, sem palavra atrativa: "dir-se-ia".'],
      ['Futuro + ênclise', 'Proibido: "entregará-se" está errado.'],
      ['fazer + o', 'fazê-lo'],
      ['fizeram + o', 'fizeram-no'],
    ],
  }),

  topico({
    id: 'pt-classes',
    disciplina: 'portugues',
    titulo: 'Classes de palavras e emprego dos verbos',
    edital: 'Emprego das classes de palavras: substantivo, adjetivo, numeral, pronome, verbo, advérbio, preposição e conjunção (classificação e sentido que imprimem às relações que estabelecem).',
    peso: 'media',
    incidencia: { 2023: 4, 2024: 1, 2025: 1 },
    comoCai: 'Pergunta a classe de uma palavra NO CONTEXTO ("o" é artigo ou pronome? "que" é pronome ou conjunção?), o valor de um tempo verbal (pretérito imperfeito indicando hábito) ou o uso de pronomes relativos ("onde", "cujo").',
    resumo: `
### Uma palavra, várias classes

- **"que"**: pronome relativo ("o livro **que** li" = o qual), conjunção ("disse **que** vem"), substantivo ("um **quê** de mistério").
- **"o"**: artigo ("**o** juiz") ou pronome ("vi-**o** ontem" = ele).
- **"como"**: conjunção comparativa, causal ("**Como** choveu, ficamos") ou conformativa.
- **"bastante", "meio", "muito"**: adjetivo/pronome (variam) ou advérbio (não variam).

### Pronomes relativos

- **que** (o qual), **quem** (só pessoas, com preposição: "a quem"), **onde** (só lugar físico), **cujo** (posse; concorda com o possuído e nunca leva artigo depois: "o autor **cujo** livro li" — nunca "cujo o").

### Tempos verbais e seus sentidos

| Tempo | Exemplo | Sentido |
|---|---|---|
| Presente | estudo | ação atual, hábito ou verdade geral |
| Pretérito perfeito | estudei | ação concluída |
| **Pretérito imperfeito** | estudava | ação **habitual ou contínua** no passado; também pedido educado ("queria um café") |
| Mais-que-perfeito | estudara / tinha estudado | passado anterior a outro passado |
| Futuro do presente | estudarei | ação futura certa |
| **Futuro do pretérito** | estudaria | hipótese, condição; também **dúvida/cautela** em notícias ("o réu teria fugido") |

### Vozes verbais

- **Ativa:** o sujeito pratica. "O juiz **assinou** a sentença."
- **Passiva analítica:** ser + particípio. "A sentença **foi assinada** pelo juiz."
- **Passiva sintética:** verbo + se. "Assinou-**se** a sentença."
- Na transposição, **o tempo do verbo se mantém**: "assinou" (perfeito) → "foi assinada" (perfeito).

### Advérbios

Modificam verbo, adjetivo ou outro advérbio. Indicam tempo, lugar, modo, intensidade, negação, dúvida, afirmação. "Aqui", "ontem", "muito", "talvez", "certamente".
`,
    links: L,
    questoes: [
      q('Em "Quando era criança, ele brincava todas as tardes na praça", o verbo "brincava" expressa',
        ['ação concluída num momento exato do passado.', 'ação habitual no passado.', 'hipótese.', 'ação futura.', 'ordem.'],
        'B', 'O pretérito imperfeito, reforçado por "todas as tardes", indica hábito no passado.', 'Prova 2024, questão 10'),
      q('Assinale a alternativa em que "que" é pronome relativo.',
        ['Espero que você venha.', 'O processo que chegou ontem é urgente.', 'Disse que voltaria cedo.', 'Tão cansado estava que dormiu.', 'Que dia lindo!'],
        'B', 'Em "o processo que chegou", o "que" retoma "processo" e pode ser trocado por "o qual". Nas outras frases, é conjunção ou pronome exclamativo ("Que dia lindo!").'),
      q('Assinale o uso correto do pronome relativo.',
        ['A comarca onde ela trabalha fica no interior.', 'O autor cujo o livro li é paulista.', 'A lei onde se prevê a pena foi alterada.', 'A pessoa que me referi chegou.', 'O momento onde tudo mudou foi ontem.'],
        'A', '"Onde" só para lugar físico (comarca). Correções: "cujo livro"; "a lei em que"; "a que me referi"; "o momento em que".'),
      q('Transpondo "O escrevente expediu o mandado" para a voz passiva analítica, obtém-se:',
        ['O mandado é expedido pelo escrevente.', 'O mandado foi expedido pelo escrevente.', 'O mandado era expedido pelo escrevente.', 'Expediu-se o mandado.', 'O mandado tinha sido expedido.'],
        'B', 'Mantém-se o tempo (pretérito perfeito "expediu" → "foi expedido"). "Expediu-se o mandado" é passiva sintética, não analítica.'),
      q('Na manchete "Suspeito teria deixado o país", o futuro do pretérito indica',
        ['certeza sobre o fato.', 'ordem.', 'que o fato não é confirmado.', 'ação habitual.', 'desejo.'],
        'C', 'Uso jornalístico do futuro do pretérito: o fato é noticiado com reserva, sem confirmação.'),
    ],
    flashcards: [
      ['Pretérito imperfeito (estudava)', 'Hábito ou ação contínua no passado.'],
      ['Futuro do pretérito em notícia ("teria fugido")', 'Fato não confirmado.'],
      ['cujo', 'Indica posse; nunca seguido de artigo ("cujo livro").'],
      ['onde', 'Só para lugar físico. Nos demais casos: "em que", "no qual".'],
      ['Voz passiva analítica', 'ser + particípio, mantendo o tempo verbal.'],
    ],
  }),
];
