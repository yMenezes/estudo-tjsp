import { q, topico } from '../types';

export const raciocinio = [
  topico({
    id: 'rl-proposicoes',
    disciplina: 'raciocinio',
    titulo: 'Lógica proposicional: negação e equivalência',
    edital: 'Estruturas lógicas; lógica de argumentação; implicações e equivalências.',
    peso: 'altissima',
    incidencia: { 2023: 2, 2024: 4, 2025: 2 },
    comoCai: 'Em todas as provas: NEGAR uma frase com "se… então", "e", "ou" (2025 teve duas questões de negação do condicional) e achar uma frase EQUIVALENTE (contrapositiva). Também negação de "todo" e "algum".',
    resumo: `
### Conectivos

| Conectivo | Símbolo | Só é FALSO quando… |
|---|---|---|
| **e** (conjunção) | p ∧ q | **pelo menos uma** é falsa (só é verdadeiro se ambas forem V) |
| **ou** (disjunção) | p ∨ q | **ambas** são falsas |
| **se… então** (condicional) | p → q | **p é V e q é F** ("Vera Fischer é Falsa") |
| **se e somente se** | p ↔ q | p e q têm valores **diferentes** |
| **ou… ou** (exclusivo) | p ⊻ q | p e q têm valores **iguais** |

### As 3 negações que mais caem

1. **Negar "e" → troca por "ou" e nega as duas partes** (De Morgan)
   ~(p ∧ q) = **~p ∨ ~q**
   "Estudo **e** trabalho" → "**Não** estudo **ou não** trabalho".
2. **Negar "ou" → troca por "e" e nega as duas partes**
   ~(p ∨ q) = **~p ∧ ~q**
   "Vou ao fórum **ou** ao cartório" → "**Não** vou ao fórum **e não** vou ao cartório".
3. **Negar "se… então" → mantém a 1ª, "e", nega a 2ª** ("**MA**ntém **N**ega" → "MANé")
   ~(p → q) = **p ∧ ~q**
   "**Se** chove, **então** levo guarda-chuva" → "Chove **e não** levo guarda-chuva".
   ⚠️ A negação do condicional **nunca** tem "se… então".

### Equivalências do "se… então"

- **Contrapositiva:** p → q ≡ **~q → ~p** (inverte e nega as duas)
  "Se estudo, passo" ≡ "Se **não** passo, **não** estudo".
- **Em "ou":** p → q ≡ **~p ∨ q** ("NEYMAR": **NE**ga a primeira, **Y**/ou, **MA**ntém a segunda)
  "Se estudo, passo" ≡ "**Não** estudo **ou** passo".
- ⚠️ **Não** são equivalentes: "Se passo, estudo" (recíproca) e "Se não estudo, não passo" (inversa).

### Negação com quantificadores

| Frase | Negação |
|---|---|
| **Todo** A é B | **Algum** A **não** é B |
| **Algum** A é B | **Nenhum** A é B |
| **Nenhum** A é B | **Algum** A é B |

⚠️ A negação de "Todo servidor é pontual" **não** é "Nenhum servidor é pontual".

### Dupla negação

"Não é verdade que não estudo" = "Estudo".
`,
    links: [],
    questoes: [
      q('A negação de "Se o processo é digital, então a petição é eletrônica" é',
        ['Se o processo não é digital, então a petição não é eletrônica.', 'O processo é digital e a petição não é eletrônica.', 'O processo não é digital ou a petição é eletrônica.', 'Se a petição não é eletrônica, então o processo não é digital.', 'O processo não é digital e a petição não é eletrônica.'],
        'B', '~(p → q) = p ∧ ~q: mantém a primeira, troca por "e", nega a segunda.', 'Prova 2025, questão 64'),
      q('Uma afirmação equivalente a "Se Ana estuda, então ela é aprovada" é',
        ['Se Ana é aprovada, então ela estuda.', 'Se Ana não estuda, então ela não é aprovada.', 'Se Ana não é aprovada, então ela não estuda.', 'Ana estuda e é aprovada.', 'Ana não estuda e é aprovada.'],
        'C', 'Contrapositiva: ~q → ~p. "Se é aprovada, então estuda" (recíproca) e "Se não estuda, não é aprovada" (inversa) NÃO são equivalentes.', 'Provas 2023 e 2024'),
      q('A negação de "Todos os servidores chegaram no horário" é',
        ['Nenhum servidor chegou no horário.', 'Algum servidor não chegou no horário.', 'Todos os servidores chegaram atrasados.', 'Algum servidor chegou no horário.', 'Nenhum servidor chegou atrasado.'],
        'B', 'A negação de "todo" é "algum… não".'),
      q('A negação de "Pedro é escrevente e Paula é oficial de justiça" é',
        ['Pedro não é escrevente e Paula não é oficial de justiça.', 'Pedro não é escrevente ou Paula não é oficial de justiça.', 'Pedro é escrevente ou Paula é oficial de justiça.', 'Se Pedro é escrevente, Paula não é oficial de justiça.', 'Pedro não é escrevente e Paula é oficial de justiça.'],
        'B', 'De Morgan: ~(p ∧ q) = ~p ∨ ~q.'),
      q('A negação de "Se Marta trabalha, então não estuda" é',
        ['Marta não trabalha e estuda.', 'Marta trabalha e estuda.', 'Se Marta não trabalha, então estuda.', 'Marta não trabalha ou não estuda.', 'Marta trabalha ou estuda.'],
        'B', 'Mantém "Marta trabalha", troca por "e", nega "não estuda" → "estuda".', 'Prova 2025, questão 70'),
      q('A proposição "Se faço exercícios, então durmo bem" é equivalente a',
        ['Não faço exercícios ou durmo bem.', 'Faço exercícios e durmo bem.', 'Se durmo bem, então faço exercícios.', 'Faço exercícios ou não durmo bem.', 'Não faço exercícios e não durmo bem.'],
        'A', 'p → q ≡ ~p ∨ q (nega a primeira, "ou", mantém a segunda).'),
      q('A proposição composta "Se p, então q" é FALSA somente quando',
        ['p é falsa e q é verdadeira.', 'p e q são falsas.', 'p é verdadeira e q é falsa.', 'p e q são verdadeiras.', 'q é verdadeira.'],
        'C', 'Regra do "Vera Fischer é Falsa": V → F = F.'),
    ],
    flashcards: [
      ['Negação de "p e q"', '~p ou ~q.'],
      ['Negação de "p ou q"', '~p e ~q.'],
      ['Negação de "se p, então q"', 'p e ~q (mantém, "e", nega).'],
      ['Contrapositiva de p → q', '~q → ~p.'],
      ['p → q em forma de "ou"', '~p ou q.'],
      ['Quando p → q é falsa?', 'Só quando p é V e q é F.'],
      ['Negação de "Todo A é B"', 'Algum A não é B.'],
      ['Negação de "Algum A é B"', 'Nenhum A é B.'],
      ['Quando "p ou q" é falsa?', 'Quando as duas são falsas.'],
    ],
  }),

  topico({
    id: 'rl-sequencias',
    disciplina: 'raciocinio',
    titulo: 'Sequências de números, letras e figuras',
    edital: 'Sequências lógicas envolvendo números, letras e figuras.',
    peso: 'altissima',
    incidencia: { 2023: 3, 2024: 3, 2025: 2 },
    comoCai: 'Duas ou três questões por prova. Padrões de soma, multiplicação, alternância (dois padrões intercalados — caiu em 2025), letras pela posição no alfabeto e "qual é o 100º termo" de um ciclo que se repete.',
    resumo: `
### Roteiro para descobrir o padrão

1. Calcule as **diferenças** entre termos vizinhos. Constantes? É **soma fixa** (progressão aritmética).
2. As diferenças crescem? Calcule as **diferenças das diferenças** (+2, +3, +4…).
3. Cresce muito rápido? Teste **multiplicação** (×2, ×3) ou "×2 + 1".
4. Sobe e desce? Pode ser **alternância**: separe os termos de posição **ímpar** e **par** e olhe cada sequência sozinha.
5. Letras? Troque por números (**A=1, B=2 … Z=26** — o alfabeto da prova tem 26 letras, com K, W e Y).

### Progressão aritmética (soma fixa)

**aₙ = a₁ + (n − 1) × r**
Ex.: 4, 7, 10, 13… → r = 3; 50º termo = 4 + 49 × 3 = **151**.

### Ciclos que se repetem

Se o padrão se repete a cada **k** termos, o termo n é o mesmo da posição **resto de n ÷ k** (resto 0 = último do ciclo).
Ex.: S, E, X, T, A, S, E, X, T, A… (ciclo de 5). 103º termo: 103 ÷ 5 = 20, resto **3** → **X**.

### Exemplos de padrões

- 2, 5, 11, 23, 47 → **×2 + 1** → próximo 95.
- 3, 7, 12, 18, 25 → diferenças 4, 5, 6, 7 → próximo **33**.
- 10, 15, 13, 18, 16, 21 → **+5, −2** alternados → próximo **19**.
- A, C, F, J, O → posições 1, 3, 6, 10, 15 (+2, +3, +4, +5) → próximo 21 = **U**.

### Posições das letras (decore os marcos)

**E = 5, J = 10, O = 15, T = 20, Y = 25, Z = 26.**
`,
    links: [],
    questoes: [
      q('Na sequência 3, 7, 12, 18, 25, …, o próximo termo é',
        ['31', '32', '33', '34', '35'],
        'C', 'Diferenças: 4, 5, 6, 7 → a próxima é 8. 25 + 8 = 33.'),
      q('Na sequência 10, 15, 13, 18, 16, 21, …, o próximo termo é',
        ['19', '24', '26', '18', '23'],
        'A', 'Alternância: +5, −2, +5, −2, +5 → agora −2: 21 − 2 = 19.', 'Prova 2025, questão 69'),
      q('Na sequência 1, 4, 7, 10, …, o 50º termo é',
        ['147', '148', '150', '151', '153'],
        'B', 'aₙ = 1 + (50 − 1) × 3 = 1 + 147 = 148.', 'Prova 2025, questão 65'),
      q('A sequência de letras A, C, F, J, O, … segue um padrão. A próxima letra é',
        ['S', 'T', 'U', 'V', 'X'],
        'C', 'Posições 1, 3, 6, 10, 15: +2, +3, +4, +5 → +6 = 21 → U.', 'Prova 2024, questão 100'),
      q('A palavra TJSP é escrita repetidamente: TJSPTJSPTJSP… A 2.027ª letra é',
        ['T', 'J', 'S', 'P', 'impossível determinar'],
        'C', 'Ciclo de 4. 2.027 ÷ 4 = 506, resto 3 → 3ª letra do ciclo: S.'),
      q('Na sequência 2, 5, 11, 23, 47, …, o próximo termo é',
        ['71', '89', '94', '95', '96'],
        'D', 'Cada termo é o anterior × 2 + 1: 47 × 2 + 1 = 95.'),
    ],
    flashcards: [
      ['Termo geral da PA', 'aₙ = a₁ + (n − 1) × r.'],
      ['Ciclo de k elementos — termo n', 'Olhe o resto de n ÷ k (resto 0 = último).'],
      ['Sequência que sobe e desce', 'Separe posições ímpares e pares.'],
      ['Marcos do alfabeto', 'E=5, J=10, O=15, T=20, Y=25, Z=26.'],
      ['Diferenças crescendo (+2, +3, +4…)', 'Olhe as diferenças das diferenças.'],
    ],
  }),

  topico({
    id: 'rl-conjuntos',
    disciplina: 'raciocinio',
    titulo: 'Conjuntos e diagramas lógicos',
    edital: 'Diagramas lógicos; deduzir informações de relações fornecidas.',
    peso: 'alta',
    incidencia: { 2023: 2, 2024: 3, 2025: 1 },
    comoCai: 'Problemas de pesquisa ("quantos fazem as duas coisas", "quantos não fazem nenhuma") com diagrama de Venn — em 2025: 84 musicistas — e frases com "todo", "algum", "nenhum" para ver o que se conclui.',
    resumo: `
### Fórmula de dois conjuntos

**n(A ∪ B) = n(A) + n(B) − n(A ∩ B)**

E: **total = só A + só B + ambos + nenhum**.

### Método do diagrama (sempre comece pelo meio)

1. Desenhe os círculos.
2. Preencha **primeiro a interseção** (quem está nos dois).
3. Depois o **"só A"** = A − interseção, e o **"só B"**.
4. Por fim, **fora dos círculos** = quem não está em nenhum.

Ex.: 84 servidores; 50 falam inglês, 40 espanhol, 12 nenhum. Falam ao menos um: 84 − 12 = 72. Interseção = 50 + 40 − 72 = **18**.

### Três conjuntos

Preencha do centro para fora: primeiro **A ∩ B ∩ C**, depois as interseções de dois (descontando o centro), depois os "só".

### Frases com quantificadores

| Frase | Diagrama | O que se conclui com certeza |
|---|---|---|
| **Todo A é B** | A dentro de B | quem **não é B não é A** |
| **Nenhum A é B** | círculos separados | nenhum B é A |
| **Algum A é B** | círculos que se cruzam | algum B é A |

⚠️ "Todo escrevente é servidor" + "Algum servidor é advogado" **não** permite concluir que algum escrevente é advogado.
`,
    links: [],
    questoes: [
      q('Em um grupo de 84 servidores, 50 falam inglês, 40 falam espanhol e 12 não falam nenhum dos dois idiomas. Quantos falam os dois?',
        ['12', '16', '18', '22', '28'],
        'C', 'Falam pelo menos um: 72. 50 + 40 − x = 72 → x = 18.', 'Prova 2025, questão 51'),
      q('Numa pesquisa com 100 pessoas, 60 leem o jornal A, 50 leem o jornal B e 20 leem os dois. Quantas não leem nenhum dos dois?',
        ['0', '10', '20', '30', '40'],
        'B', 'Leem pelo menos um: 60 + 50 − 20 = 90. Nenhum: 100 − 90 = 10.', 'Prova 2024, questão 99'),
      q('Sabe-se que "Todo escrevente é servidor público" e "Algum servidor público é advogado". Pode-se concluir com certeza que',
        ['algum escrevente é advogado.', 'nenhum escrevente é advogado.', 'quem não é servidor público não é escrevente.', 'todo advogado é servidor público.', 'todo servidor público é escrevente.'],
        'C', 'Se A está dentro de B, quem está fora de B está fora de A. As demais podem ou não ser verdade.', 'Prova 2024, questão 96'),
      q('Em uma turma, 30 alunos estudam Direito, 25 estudam Português e 10 estudam as duas matérias. Todos estudam pelo menos uma. Quantos alunos há na turma?',
        ['35', '40', '45', '55', '65'],
        'C', '30 + 25 − 10 = 45.'),
    ],
    flashcards: [
      ['União de dois conjuntos', 'n(A) + n(B) − n(A ∩ B).'],
      ['Diagrama de Venn — por onde começar', 'Pela interseção.'],
      ['Todo A é B → conclusão certa', 'Quem não é B não é A.'],
    ],
  }),

  topico({
    id: 'rl-associacao',
    disciplina: 'raciocinio',
    titulo: 'Associação lógica, ordenação, verdades e mentiras',
    edital: 'Lógica de argumentação; deduzir novas informações das relações fornecidas.',
    peso: 'alta',
    incidencia: { 2023: 2, 2024: 0, 2025: 2 },
    comoCai: 'Problemas de "quem é quem" com tabela, ordem de chegada numa corrida (2025), pessoas ao redor de uma mesa (2025), parentesco e "um mente, os outros falam a verdade".',
    resumo: `
### Associação ("quem é quem")

1. Monte uma **tabela**: pessoas nas linhas, características nas colunas.
2. Marque **✗** para cada "não" dado nas pistas.
3. Quando uma linha ou coluna tiver só uma opção, marque **✓** e risque o resto da linha e da coluna.
4. Use as pistas de comparação ("mais velha que…") por último.

### Ordenação

Escreva as pessoas numa **linha** e vá encaixando: "A antes de B" → A … B. No fim, confira todas as pistas.

### Mesa redonda

- Fixe uma pessoa num lugar e posicione os outros em relação a ela.
- "À direita de quem está sentado" — imagine-se sentado na cadeira, olhando para o centro.
- Com 4 lugares iguais, cada pessoa tem **2 vizinhos e 1 em frente**.

### Verdades e mentiras

**Teste cada hipótese:** suponha "fulano é o culpado" e conte quantas frases ficam verdadeiras. Fique com a hipótese que bate com o enunciado ("só um mente", "só um diz a verdade").

### Parentesco

Leia **de trás para frente**: "o filho do único irmão do meu pai" → irmão do meu pai = meu tio → filho do meu tio = **meu primo**.
`,
    links: [],
    questoes: [
      q('Ana, Bia e Carla são escrevente, oficial de justiça e conciliadora, não necessariamente nessa ordem. Ana não é escrevente. A conciliadora é mais velha que Bia. Bia não é oficial de justiça. Carla é a mais nova das três. Então,',
        ['Ana é oficial de justiça.', 'Bia é conciliadora.', 'Carla é oficial de justiça.', 'Carla é escrevente.', 'Ana é escrevente.'],
        'C', 'Bia não é oficial nem conciliadora (a conciliadora é mais velha que ela) → Bia é escrevente. Carla é a mais nova, então não é mais velha que Bia → não é conciliadora → Carla é oficial. Ana é conciliadora.', 'Prova 2023, questão 99'),
      q('Em uma corrida, Paulo chegou antes de Rui, Sílvio chegou depois de Rui e Tiago chegou antes de Paulo. Quem chegou em 3º lugar?',
        ['Paulo', 'Rui', 'Sílvio', 'Tiago', 'Não é possível saber'],
        'B', 'Ordem: Tiago, Paulo, Rui, Sílvio.', 'Prova 2025, questão 68'),
      q('Quatro pessoas — A, B, C e D — sentam-se em uma mesa redonda com 4 lugares igualmente espaçados. B está ao lado de A, e C está em frente a A. Quem está em frente a B?',
        ['A', 'C', 'D', 'Ninguém', 'Não é possível saber'],
        'C', 'A e C ficam frente a frente; sobram dois lugares, um para B e outro para D, que ficam frente a frente.', 'Prova 2025, questão 66'),
      q('Um vaso foi quebrado por Ana, Bruno ou Carlos. Ana disse: "Foi o Bruno". Bruno disse: "Não fui eu". Carlos disse: "Não fui eu". Sabe-se que apenas um deles disse a verdade. Quem quebrou o vaso?',
        ['Ana', 'Bruno', 'Carlos', 'Ana ou Bruno', 'Não é possível saber'],
        'C', 'Teste: se Carlos quebrou → Ana mente, Bruno fala a verdade, Carlos mente: só 1 verdade ✔. As outras hipóteses dão 2 verdades.'),
      q('O filho do único irmão do pai de Lúcia é, para Lúcia,',
        ['irmão.', 'tio.', 'primo.', 'sobrinho.', 'avô.'],
        'C', 'Irmão do pai = tio; filho do tio = primo.', 'Prova 2023, questão 93'),
    ],
    flashcards: [
      ['Associação lógica', 'Tabela + ✗ para cada "não"; pistas de comparação por último.'],
      ['Verdade/mentira', 'Teste cada hipótese e conte as frases verdadeiras.'],
      ['Mesa de 4 lugares', 'Cada um tem 2 vizinhos e 1 em frente.'],
      ['Parentesco', 'Leia de trás para frente.'],
    ],
  }),
];
