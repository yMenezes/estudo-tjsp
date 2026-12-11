import { q, topico } from '../types';

export const matematica = [
  topico({
    id: 'mt-porcentagem',
    disciplina: 'matematica',
    titulo: 'Porcentagem, razão, proporção e regra de três',
    edital: 'Razão e proporção; porcentagem; regra de três simples e composta; juros simples.',
    peso: 'altissima',
    incidencia: { 2023: 2, 2024: 3, 2025: 1 },
    comoCai: 'Problemas do dia a dia de um fórum: "x% dos processos foram digitalizados", "3 escreventes fazem o serviço em 6 dias; 2 fariam em…". Em 2024 caíram razão, porcentagem e regra de três composta; em 2025, porcentagem com regra de três (digitalização de processos).',
    resumo: `
### Porcentagem

- **x% de N = x/100 × N.** 15% de 240 = 0,15 × 240 = **36**.
- **Aumento de x%:** multiplique por (1 + x/100). Aumentar 20% → × **1,2**.
- **Desconto de x%:** multiplique por (1 − x/100). Desconto de 30% → × **0,7**.
- **Aumentos/descontos sucessivos:** multiplique os fatores. +10% e depois −10% → 1,1 × 0,9 = **0,99** → queda de **1%** (não volta ao original!).
- **Qual porcentagem A é de B?** A ÷ B × 100. 18 de 72 → 18/72 = 0,25 = **25%**.

### Razão e proporção

- **Razão** = divisão: 3 para 5 → 3/5.
- **Divisão proporcional:** dividir 1.200 na razão 2:3 → partes 2k e 3k, 5k = 1.200 → k = 240 → **480 e 720**.
- **Propriedade:** em a/b = c/d, **a × d = b × c** ("multiplica cruzado").

### Regra de três simples

1. Monte as grandezas em colunas.
2. Pergunte: se uma **aumenta**, a outra aumenta (**diretamente proporcional**) ou diminui (**inversamente**)?
3. Direta → multiplica cruzado. Inversa → **inverta** uma das razões antes.

Ex.: 4 servidores fazem um trabalho em 15 dias. Em quanto tempo 6 servidores fazem? Mais gente → menos dias (**inversa**): 4 × 15 = 6 × x → x = **10 dias**.

### Regra de três composta

Coloque **x** numa coluna; compare **cada** grandeza com a de x (direta ou inversa); multiplique tudo.
Ex.: 3 escreventes juntam 120 petições em 4 horas. Quantas horas para 5 escreventes juntarem 300?
- Escreventes × horas: inversa. Petições × horas: direta.
- x = 4 × (3/5) × (300/120) = 4 × 0,6 × 2,5 = **6 horas**.

### Juros simples

**J = C × i × t** (taxa e tempo na mesma unidade). Montante: **M = C + J**.
Ex.: R$ 2.000 a 3% ao mês por 5 meses → J = 2.000 × 0,03 × 5 = **R$ 300**; M = **R$ 2.300**.
`,
    links: [],
    questoes: [
      q('Um cartório tinha 2.400 processos físicos e digitalizou 35% deles em janeiro. Em fevereiro, digitalizou 40% dos que restavam. Quantos processos físicos sobraram ao final de fevereiro?',
        ['600', '840', '936', '1.020', '1.560'],
        'C', 'Janeiro: 35% de 2.400 = 840 → restam 1.560. Fevereiro: 40% de 1.560 = 624 → restam 1.560 − 624 = 936.', 'Prova 2025, questão 52'),
      q('Um produto de R$ 500,00 teve aumento de 20% e, depois, desconto de 20%. O preço final é',
        ['R$ 500,00', 'R$ 480,00', 'R$ 520,00', 'R$ 400,00', 'R$ 600,00'],
        'B', '500 × 1,2 × 0,8 = 500 × 0,96 = 480. Aumentos e descontos iguais e sucessivos não se anulam.'),
      q('Seis servidores organizam um arquivo em 10 dias. Mantido o ritmo, quantos dias levarão 4 servidores para organizar o mesmo arquivo?',
        ['6', '12', '15', '16', '20'],
        'C', 'Inversamente proporcional: 6 × 10 = 4 × x → x = 15.'),
      q('Para pagar uma premiação de R$ 9.000,00, dois setores dividiram o valor em partes diretamente proporcionais ao número de servidores: 4 e 5. O setor maior recebeu',
        ['R$ 4.000,00', 'R$ 4.500,00', 'R$ 5.000,00', 'R$ 5.400,00', 'R$ 6.000,00'],
        'C', '4k + 5k = 9.000 → k = 1.000. O setor com 5 recebeu 5.000.', 'Prova 2024, questão 72'),
      q('Em uma votação com 1.250 servidores, 48% votaram a favor, 36% contra e os demais se abstiveram. O número de abstenções foi',
        ['150', '180', '200', '250', '320'],
        'C', 'Abstenções = 100% − 48% − 36% = 16%. 16% de 1.250 = 200.', 'Prova 2024, questão 73'),
      q('Três escreventes cadastram 90 processos em 5 horas. Mantido o ritmo, em quantas horas 5 escreventes cadastram 240 processos?',
        ['6', '8', '9', '10', '12'],
        'B', 'Escreventes × horas: inversa. Processos × horas: direta. x = 5 × (3/5) × (240/90) = 5 × 0,6 × 2,666… = 8.', 'Prova 2024, questão 74'),
      q('Um capital de R$ 3.000,00 aplicado a juros simples de 2% ao mês renderá, em 8 meses, juros de',
        ['R$ 240,00', 'R$ 360,00', 'R$ 480,00', 'R$ 600,00', 'R$ 720,00'],
        'C', 'J = 3.000 × 0,02 × 8 = 480.'),
    ],
    flashcards: [
      ['Aumento de x%', 'Multiplicar por (1 + x/100).'],
      ['Desconto de x%', 'Multiplicar por (1 − x/100).'],
      ['+20% e depois −20%', '× 1,2 × 0,8 = 0,96 → perda de 4%.'],
      ['Regra de três inversa', 'Mais de uma grandeza → menos da outra (ex.: mais servidores, menos dias).'],
      ['Juros simples', 'J = C × i × t.'],
      ['Divisão proporcional', 'Some as partes (k), divida o total, multiplique.'],
    ],
  }),

  topico({
    id: 'mt-equacoes',
    disciplina: 'matematica',
    titulo: 'Equações, sistemas e problemas',
    edital: 'Equações do 1º e 2º graus; sistemas de equações do 1º grau; resolução de problemas.',
    peso: 'alta',
    incidencia: { 2023: 2, 2024: 1, 2025: 2 },
    comoCai: 'Problemas com 2 incógnitas ("canetas e cadernos", "lojas matrizes e filiais", "lances livres") que viram um sistema. Às vezes aparece equação do 2º grau escondida num problema de geometria.',
    resumo: `
### Do texto para a equação

1. Dê **nome** ao que não se sabe (x, y).
2. Traduza cada frase numa equação: "o dobro de x" = 2x; "3 a mais que y" = y + 3; "a metade" = x/2.
3. Resolva e **confira** substituindo no enunciado.

### Sistema do 1º grau — método da substituição

Ex.: 5 canetas e 2 cadernos custam R$ 31; 2 canetas e 3 cadernos custam R$ 30.
- 5c + 2d = 31 e 2c + 3d = 30.
- Multiplique a 1ª por 3 e a 2ª por 2: 15c + 6d = 93 e 4c + 6d = 60.
- Subtraia: 11c = 33 → **c = 3**; volte: 5·3 + 2d = 31 → **d = 8**.

### Truque da "soma e diferença"

Dois números somam S e diferem D → o maior é **(S + D)/2** e o menor **(S − D)/2**.

### Equação do 2º grau: ax² + bx + c = 0

- **Δ = b² − 4ac**; **x = (−b ± √Δ) / 2a**.
- Atalho: as raízes somam **−b/a** e multiplicam **c/a**. Ex.: x² − 7x + 12 = 0 → soma 7, produto 12 → **3 e 4**.
- Em problemas de medida, **descarte a raiz negativa**.
`,
    links: [],
    questoes: [
      q('Em uma papelaria, 3 cadernos e 2 canetas custam R$ 29,00, e 2 cadernos e 5 canetas custam R$ 34,00. O preço de 1 caderno é',
        ['R$ 5,00', 'R$ 6,00', 'R$ 7,00', 'R$ 8,00', 'R$ 9,00'],
        'C', '3c + 2p = 29 e 2c + 5p = 34. Multiplicando a 1ª por 5 e a 2ª por 2: 15c + 10p = 145 e 4c + 10p = 68. Subtraindo: 11c = 77 → c = 7. Conferindo: 3·7 + 2p = 29 → p = 4; 2·7 + 5·4 = 34 ✔.', 'Prova 2023, questão 75'),
      q('Duas lojas, uma matriz e uma filial, têm juntas 84 funcionários. A matriz tem 12 funcionários a mais que a filial. Quantos funcionários tem a matriz?',
        ['36', '42', '48', '50', '54'],
        'C', 'Maior = (soma + diferença)/2 = (84 + 12)/2 = 48. Filial: 36.', 'Prova 2025, questão 67'),
      q('A soma das idades de mãe e filho é 64 anos. A idade da mãe é o triplo da idade do filho. A mãe tem',
        ['42 anos', '45 anos', '48 anos', '50 anos', '52 anos'],
        'C', 'f + 3f = 64 → f = 16; mãe = 48.'),
      q('As raízes da equação x² − 9x + 20 = 0 são',
        ['2 e 10', '4 e 5', '−4 e −5', '3 e 6', '1 e 20'],
        'B', 'Soma = 9 e produto = 20 → 4 e 5.'),
      q('Um retângulo tem perímetro de 30 cm e área de 54 cm². A medida do lado maior é',
        ['6 cm', '8 cm', '9 cm', '10 cm', '12 cm'],
        'C', 'a + b = 15 e a × b = 54 → números que somam 15 e multiplicam 54: 6 e 9. Lado maior: 9.', 'Prova 2025, questão 53'),
    ],
    flashcards: [
      ['Soma S e diferença D', 'Maior = (S + D)/2; menor = (S − D)/2.'],
      ['Δ', 'b² − 4ac.'],
      ['Raízes do 2º grau', 'Soma = −b/a; produto = c/a.'],
      ['Sistema por eliminação', 'Multiplique as equações para igualar um coeficiente e subtraia.'],
    ],
  }),

  topico({
    id: 'mt-medias',
    disciplina: 'matematica',
    titulo: 'Médias, MMC/MDC, tabelas e gráficos, medidas',
    edital: 'Operações com números reais; MMC e MDC; médias simples e ponderada; tabelas e gráficos; sistemas de medidas usuais.',
    peso: 'media',
    incidencia: { 2023: 2, 2024: 0, 2025: 1 },
    comoCai: 'Média aritmética (quanto falta para atingir certa média), média ponderada (nota com pesos), MMC em problemas de "eventos que se repetem" e MDC em "dividir em grupos iguais do maior tamanho possível".',
    resumo: `
### Médias

- **Aritmética:** soma ÷ quantidade. Média 7 em 4 provas → soma = **28**.
- **Ponderada:** Σ(valor × peso) ÷ Σ(pesos). Notas 6 (peso 2) e 9 (peso 3): (12 + 27) ÷ 5 = **7,8**.
- **"Quanto precisa tirar":** use a soma. Para média 7 em 3 provas, com 6 e 7 nas duas primeiras → precisa de 21 − 13 = **8**.

### MMC e MDC

- **MMC** → "quando **voltam a coincidir**" (eventos que se repetem). Ex.: um alarme a cada 12 min e outro a cada 18 min tocam juntos de novo em MMC(12,18) = **36 min**.
- **MDC** → "dividir em **partes iguais, o maior possível**, sem sobra". Ex.: 48 e 72 processos em pacotes iguais, o maior possível → MDC = **24**.
- Cálculo: fatore em primos. MMC = todos os fatores com o **maior** expoente; MDC = só os **comuns** com o **menor** expoente.

### Medidas

- 1 km = 1.000 m; 1 m = 100 cm; 1 m² = 10.000 cm²; 1 m³ = **1.000 litros**; 1 L = 1.000 mL.
- 1 hora = 60 min; 0,5 h = 30 min; **1,2 h = 1h12min** (não 1h20!).

### Tabelas e gráficos

Leia **título, legenda e unidade** antes dos números. Em gráfico de setores (pizza), o total é 100% ou 360°.
`,
    links: [],
    questoes: [
      q('Um candidato fez 3 simulados, com notas 6,0; 7,5 e 8,0. Que nota precisa tirar no 4º simulado para que a média aritmética seja 7,5?',
        ['7,5', '8,0', '8,5', '9,0', '9,5'],
        'C', 'Soma necessária: 4 × 7,5 = 30. Já tem 21,5. Faltam 8,5.', 'Prova 2023, questão 74'),
      q('Na prova, Português tem peso 2 e Direito peso 3. Se uma candidata tirou 6 em Português e 8 em Direito, sua média ponderada é',
        ['7,0', '7,2', '7,4', '7,5', '7,8'],
        'B', '(6×2 + 8×3) ÷ 5 = (12 + 24) ÷ 5 = 36 ÷ 5 = 7,2.'),
      q('Dois relógios de ponto emitem sinal a cada 15 e 20 minutos. Se tocaram juntos às 8h, tocarão juntos novamente às',
        ['8h35', '8h45', '9h00', '9h15', '9h30'],
        'C', 'MMC(15, 20) = 60 minutos → 9h00.'),
      q('Um servidor quer separar 84 ofícios e 126 certidões em pacotes com a mesma quantidade, o maior possível, sem misturar tipos. Cada pacote terá',
        ['14 documentos', '21 documentos', '28 documentos', '42 documentos', '63 documentos'],
        'D', 'MDC(84, 126) = 42.'),
      q('Uma tarefa levou 2,4 horas. Isso corresponde a',
        ['2h04min', '2h24min', '2h40min', '2h14min', '2h30min'],
        'B', '0,4 h = 0,4 × 60 = 24 min → 2h24min.'),
    ],
    flashcards: [
      ['MMC serve para…', '"Quando coincidem de novo" (repetições).'],
      ['MDC serve para…', '"Partes iguais, o maior possível".'],
      ['Média ponderada', 'Σ(valor × peso) ÷ Σ(pesos).'],
      ['1 m³', '1.000 litros.'],
      ['0,1 hora', '6 minutos.'],
    ],
  }),

  topico({
    id: 'mt-geometria',
    disciplina: 'matematica',
    titulo: 'Geometria básica',
    edital: 'Noções de geometria: forma, perímetro, área, volume, ângulo, teorema de Pitágoras.',
    peso: 'alta',
    incidencia: { 2023: 1, 2024: 1, 2025: 1 },
    comoCai: 'Uma questão por prova: Pitágoras (2023 e 2024), áreas de quadrados e retângulos com equação (2025).',
    resumo: `
### Fórmulas essenciais

| Figura | Perímetro | Área |
|---|---|---|
| Quadrado (lado a) | 4a | **a²** |
| Retângulo (b × h) | 2b + 2h | **b × h** |
| Triângulo | soma dos lados | **(b × h) ÷ 2** |
| Trapézio | soma dos lados | **(B + b) × h ÷ 2** |
| Círculo (raio r) | **2πr** | **πr²** |

- **Volume do paralelepípedo (caixa):** comprimento × largura × altura. Cubo: **a³**.
- **Soma dos ângulos internos do triângulo:** **180°**. Ângulo reto = 90°.

### Teorema de Pitágoras

No triângulo **retângulo**: **hipotenusa² = cateto² + cateto²** (a hipotenusa é o lado oposto ao ângulo reto, o maior).
- Trios que aparecem sempre: **3-4-5**, **6-8-10**, **5-12-13**, **9-12-15**.
- Ex.: escada de 5 m apoiada a 3 m da parede alcança √(25 − 9) = **4 m** de altura.

### Dicas

- Desenhe a figura.
- Atenção à unidade: área em m², volume em m³ ou litros.
- Dobrar o lado de um quadrado **quadruplica** a área.
`,
    links: [],
    questoes: [
      q('Uma rampa liga dois pontos: a distância horizontal é 8 m e a altura é 6 m. O comprimento da rampa é',
        ['9 m', '10 m', '12 m', '14 m', '7 m'],
        'B', 'Pitágoras: √(8² + 6²) = √100 = 10.', 'Prova 2024, questão 76'),
      q('Uma sala retangular mede 6 m por 4,5 m. Para trocar o piso, compram-se caixas que cobrem 1,5 m² cada. O número mínimo de caixas é',
        ['15', '18', '20', '24', '27'],
        'B', 'Área = 27 m². 27 ÷ 1,5 = 18 caixas.'),
      q('Se o lado de um quadrado for dobrado, sua área',
        ['dobra.', 'triplica.', 'quadruplica.', 'fica igual.', 'aumenta 50%.'],
        'C', '(2a)² = 4a².'),
      q('Uma caixa-d\'água tem formato de paralelepípedo de 2 m × 1,5 m × 1 m. Sua capacidade é de',
        ['300 litros', '1.500 litros', '2.000 litros', '3.000 litros', '4.500 litros'],
        'D', 'Volume = 3 m³ = 3.000 litros.'),
    ],
    flashcards: [
      ['Pitágoras', 'hipotenusa² = cateto² + cateto².'],
      ['Trios pitagóricos', '3-4-5; 6-8-10; 5-12-13.'],
      ['Área do triângulo', '(base × altura) ÷ 2.'],
      ['Área do círculo', 'πr².'],
      ['Soma dos ângulos do triângulo', '180°.'],
    ],
  }),
];
