import { q, topico } from '../types';

const MS = { label: 'Suporte da Microsoft (atalhos e ajuda oficial)', url: 'https://support.microsoft.com/pt-br' };

export const informatica = [
  topico({
    id: 'in-windows',
    disciplina: 'informatica',
    titulo: 'Windows 10 e 11',
    edital: 'MS-Windows 10 ou superior: conceito de pastas, diretórios, arquivos e atalhos, área de trabalho, área de transferência, manipulação de arquivos e pastas, uso dos menus, programas e aplicativos, interação com o conjunto de aplicativos.',
    peso: 'alta',
    incidencia: { 2023: 2, 2024: 2, 2025: 1 },
    comoCai: 'Atalhos de teclado, o que acontece com um atalho quando o arquivo original é apagado (2024), Visão de Tarefas e áreas de trabalho virtuais (2023/2024), histórico da área de transferência (Win+V) e Explorador de Arquivos (2025).',
    resumo: `
### Atalhos com a tecla Windows (⊞)

| Atalho | Faz |
|---|---|
| ⊞ + **E** | abre o **Explorador de Arquivos** |
| ⊞ + **D** | mostra/oculta a **área de trabalho** |
| ⊞ + **L** | **bloqueia** o computador |
| ⊞ + **Tab** | **Visão de Tarefas** (janelas abertas e áreas de trabalho virtuais) |
| ⊞ + **Ctrl + D** | cria **nova área de trabalho virtual** |
| ⊞ + **Ctrl + ← / →** | alterna entre áreas de trabalho virtuais |
| ⊞ + **V** | **histórico da área de transferência** (precisa estar ativado) |
| ⊞ + **Shift + S** | **captura** de parte da tela |
| ⊞ + **I** | **Configurações** |
| ⊞ + **seta** | encaixa a janela na lateral (Snap) |
| ⊞ + **.** (ponto) | painel de emojis |

### Atalhos gerais

**Ctrl+C** copiar · **Ctrl+X** recortar · **Ctrl+V** colar · **Ctrl+Z** desfazer · **Ctrl+Y** refazer · **Ctrl+A** selecionar tudo · **F2** renomear · **Alt+Tab** alternar janelas · **Alt+F4** fechar · **Ctrl+Shift+Esc** Gerenciador de Tarefas · **Delete** manda para a Lixeira · **Shift+Delete** exclui **sem** passar pela Lixeira.

### Arquivos, pastas e atalhos

- **Atalho** é só um "apontador" para o arquivo original (ícone com setinha).
  - Apagar o **atalho** não apaga o original.
  - Apagar/mover o **original** deixa o atalho "quebrado": ele continua lá, mas **não abre**.
- **Arrastar** no **mesmo disco** = **mover**; para **outro disco** = **copiar**. **Ctrl** + arrastar força cópia; **Shift** + arrastar força mover; **Ctrl+Shift** + arrastar cria atalho.
- Arquivos excluídos de **pen drive** ou **pasta de rede** normalmente **não vão para a Lixeira**.
- Extensões: **.docx** (Word), **.xlsx** (Excel), **.pptx** (PowerPoint), **.pdf**, **.txt**, **.zip** (compactado), **.exe** (programa).

### Explorador de Arquivos (Windows 11)

- **Abas** como no navegador (**Ctrl+T** nova aba).
- Caixa de **pesquisa** no canto superior direito procura na pasta atual e subpastas.
- Modos de exibição: ícones, lista, **detalhes** (mostra tamanho, data, tipo).
- Painel de navegação: **Início**, **Este Computador**, **OneDrive**, Rede.

### Área de transferência

Guarda o que foi **copiado ou recortado**. Com **⊞ + V** ativado, guarda **vários itens** e permite **fixar** os mais usados.
`,
    links: [MS],
    questoes: [
      q('No Windows 11, um usuário criou na área de trabalho um atalho para um documento e, depois, excluiu o documento original. Ao clicar duas vezes no atalho,',
        ['o documento é aberto normalmente.', 'o atalho não consegue abrir o documento, pois o arquivo de destino não existe mais.', 'o documento é restaurado automaticamente.', 'o atalho é excluído automaticamente no momento da exclusão do original.', 'o Windows abre uma cópia do documento.'],
        'B', 'O atalho só aponta para o arquivo. Sem o original, ele fica "quebrado" e o Windows avisa que o destino não foi encontrado.', 'Prova 2024, questão 77'),
      q('O atalho de teclado que exibe a Visão de Tarefas no Windows 10 e 11 é',
        ['⊞ + D', '⊞ + L', '⊞ + Tab', 'Alt + F4', 'Ctrl + Esc'],
        'C', '⊞ + Tab mostra as janelas abertas e as áreas de trabalho virtuais.', 'Prova 2024, questão 78'),
      q('Para abrir o histórico da área de transferência e colar um item copiado anteriormente, usa-se',
        ['Ctrl + V', '⊞ + V', 'Ctrl + Shift + V', 'Alt + V', '⊞ + C'],
        'B', 'Ctrl+V cola só o último item; ⊞+V abre o histórico (precisa estar ativado).', 'Prova 2023, questão 78'),
      q('Para excluir um arquivo definitivamente, sem enviá-lo para a Lixeira, o usuário pode selecioná-lo e pressionar',
        ['Delete', 'Ctrl + Delete', 'Shift + Delete', 'Alt + Delete', 'F2'],
        'C', 'Shift+Delete exclui direto, após confirmação.'),
      q('Ao arrastar um arquivo de uma pasta do disco C: para outra pasta do mesmo disco C:, sem pressionar teclas, o Windows',
        ['copia o arquivo.', 'move o arquivo.', 'cria um atalho.', 'exclui o arquivo.', 'compacta o arquivo.'],
        'B', 'No mesmo disco, arrastar move. Para outro disco, arrastar copia.'),
    ],
    flashcards: [
      ['⊞ + E', 'Explorador de Arquivos.'],
      ['⊞ + D', 'Mostrar área de trabalho.'],
      ['⊞ + L', 'Bloquear.'],
      ['⊞ + Tab', 'Visão de Tarefas.'],
      ['⊞ + Ctrl + D', 'Nova área de trabalho virtual.'],
      ['⊞ + V', 'Histórico da área de transferência.'],
      ['Shift + Delete', 'Exclui sem passar pela Lixeira.'],
      ['Apagar o original de um atalho', 'O atalho continua, mas não abre.'],
      ['Arrastar no mesmo disco', 'Move.'],
      ['Arrastar para outro disco', 'Copia.'],
      ['Ctrl + Shift + Esc', 'Gerenciador de Tarefas.'],
    ],
  }),

  topico({
    id: 'in-word',
    disciplina: 'informatica',
    titulo: 'Word (Microsoft 365)',
    edital: 'MS-Word: estrutura básica dos documentos, edição e formatação de textos, cabeçalhos, parágrafos, fontes, colunas, marcadores simbólicos e numéricos, tabelas, impressão, controle de quebras e numeração de páginas, legendas, índices, inserção de objetos, campos predefinidos, caixas de texto.',
    peso: 'alta',
    incidencia: { 2023: 2, 2024: 2, 2025: 2 },
    comoCai: 'Atalhos em PORTUGUÊS (Ctrl+N é negrito!), onde fica cada recurso (guia Inserir, Layout, Referências), numeração de listas ("Definir Valor de Numeração" em 2025), caixa de texto, SmartArt, quebra de página × seção.',
    resumo: `
### Atalhos do Word em português (os que caem)

| Atalho | Faz |
|---|---|
| **Ctrl + N** | **Negrito** |
| **Ctrl + I** | **Itálico** |
| **Ctrl + S** | **Sublinhado** |
| **Ctrl + B** | **Salvar** |
| **Ctrl + O** | **Novo** documento |
| **Ctrl + A** | **Abrir** |
| **Ctrl + T** | Selecionar **tudo** |
| **Ctrl + P** | Imprimir |
| **Ctrl + L** | **Localizar** |
| **Ctrl + U** | **Substituir** |
| **Ctrl + E** | Centralizar |
| **Ctrl + J** | Justificar |
| **Ctrl + Q** | Alinhar à esquerda |
| **Ctrl + G** | Alinhar à direita |
| **Ctrl + Z / Ctrl + R** | Desfazer / Refazer |
| **Ctrl + Enter** | **Quebra de página** |
| **Shift + F3** | Alterna MAIÚSCULAS / minúsculas / Primeira Letra |
| **F7** | Ortografia e gramática |
| **Ctrl + K** | Inserir hiperlink |
| **Ctrl + Shift + > / <** | Aumentar / diminuir fonte |

> ⚠️ No Word em português, **Ctrl+N não cria documento novo** — é negrito. Documento novo é **Ctrl+O**.

### Onde fica cada coisa (guias)

| Guia | Principais recursos |
|---|---|
| **Página Inicial** | fonte, parágrafo, **marcadores e numeração**, estilos, localizar/substituir |
| **Inserir** | **tabela**, imagens, formas, **SmartArt**, gráfico, **cabeçalho, rodapé, número de página**, **caixa de texto**, quebra de página, símbolo, **campos** (Partes Rápidas) |
| **Design** | temas, cores, marca-d'água, bordas de página |
| **Layout** | margens, orientação, tamanho, **colunas**, **quebras** (página e **seção**), espaçamento, recuo |
| **Referências** | **sumário**, **notas de rodapé**, **legendas**, **índice remissivo**, citações |
| **Correspondências** | mala direta, envelopes, etiquetas |
| **Revisão** | ortografia, **comentários**, **controlar alterações**, contar palavras |
| **Exibir** | modos de exibição, régua, zoom |

### Detalhes cobrados

- **Quebra de página:** só pula para a próxima página. **Quebra de seção:** permite **formatação diferente** (orientação, colunas, cabeçalho) em cada parte.
- **Numeração de listas:** clique com o botão direito na lista → **"Reiniciar em 1"**, **"Continuar numeração"** ou **"Definir Valor de Numeração"** (para começar em outro número ou continuar de uma lista anterior).
- **Caixa de texto** e formas têm uma **alça de rotação** (seta circular) para girar.
- **Legendas** (Referências > Inserir Legenda) numeram figuras e tabelas automaticamente; servem para gerar **índice de ilustrações**.
- **Sumário automático** depende do uso dos **estilos de Título**.
- **Pincel de formatação** copia só a formatação (não o texto).
- Formato padrão: **.docx**; também salva em **.pdf**.
`,
    links: [MS],
    questoes: [
      q('No Word do Microsoft 365, em português, o atalho Ctrl + N aplica',
        ['novo documento.', 'negrito.', 'numeração.', 'nova página.', 'nota de rodapé.'],
        'B', 'Em português: Ctrl+N negrito, Ctrl+I itálico, Ctrl+S sublinhado, Ctrl+B salvar, Ctrl+O novo.', 'Prova 2025, questão 57'),
      q('Um usuário quer que a numeração de uma lista no Word comece no número 5. Ele deve clicar com o botão direito sobre a lista e escolher',
        ['Reiniciar em 1.', 'Definir Valor de Numeração.', 'Ajustar Recuos da Lista.', 'Continuar Numeração.', 'Pincel de Formatação.'],
        'B', '"Definir Valor de Numeração" permite fixar o número inicial ou continuar de uma lista anterior.', 'Prova 2025, questão 56'),
      q('Para que um documento do Word tenha algumas páginas em orientação retrato e outras em paisagem, o usuário deve inserir',
        ['quebra de página.', 'quebra de seção.', 'quebra de coluna.', 'quebra de linha.', 'uma tabela.'],
        'B', 'A quebra de seção permite formatação de página diferente em cada parte.'),
      q('No Word, os recursos "Inserir Legenda", "Sumário" e "Inserir Nota de Rodapé" ficam na guia',
        ['Inserir.', 'Layout.', 'Referências.', 'Revisão.', 'Design.'],
        'C', 'Referências reúne sumário, notas, legendas, citações e índices.'),
      q('Para inserir uma quebra de página no Word, pode-se usar o atalho',
        ['Shift + Enter', 'Ctrl + Enter', 'Alt + Enter', 'Ctrl + Q', 'F7'],
        'B', 'Shift+Enter é quebra de linha (sem novo parágrafo).'),
      q('O recurso do Word que permite inserir diagramas prontos, como organogramas e listas gráficas, é o',
        ['WordArt.', 'SmartArt.', 'Pincel de Formatação.', 'Controlar Alterações.', 'Mala Direta.'],
        'B', 'SmartArt fica na guia Inserir.', 'Prova 2023, questão 80'),
    ],
    flashcards: [
      ['Ctrl + N (Word PT)', 'Negrito.'],
      ['Ctrl + S (Word PT)', 'Sublinhado.'],
      ['Ctrl + B (Word PT)', 'Salvar.'],
      ['Ctrl + O (Word PT)', 'Novo documento.'],
      ['Ctrl + T (Word PT)', 'Selecionar tudo.'],
      ['Ctrl + L / Ctrl + U', 'Localizar / Substituir.'],
      ['Ctrl + E / J / Q / G', 'Centralizar / Justificar / Esquerda / Direita.'],
      ['Ctrl + Enter', 'Quebra de página.'],
      ['Shift + F3', 'Alterna maiúsculas/minúsculas.'],
      ['Quebra de seção serve para…', 'Formatação diferente em partes do documento.'],
      ['Guia Referências', 'Sumário, notas de rodapé, legendas, índice.'],
      ['Começar lista no número 5', 'Botão direito → Definir Valor de Numeração.'],
    ],
  }),

  topico({
    id: 'in-excel',
    disciplina: 'informatica',
    titulo: 'Excel (Microsoft 365)',
    edital: 'MS-Excel: estrutura básica das planilhas, conceitos de células, linhas, colunas, pastas e gráficos, elaboração de tabelas e gráficos, uso de fórmulas, funções e macros, impressão, inserção de objetos, campos predefinidos, controle de quebras e numeração de páginas, obtenção de dados externos, classificação de dados.',
    peso: 'altissima',
    incidencia: { 2023: 2, 2024: 2, 2025: 2 },
    comoCai: 'A banca mostra uma planilha e pergunta o resultado de uma fórmula. Caíram: SE e E (2023), MAIOR, SOMA, MAIÚSCULA, MINÚSCULA, CONCATENAR (2024), PROCV com referência mista e SE/MAIOR/MENOR (2025). Também área de impressão.',
    resumo: `
### Básico

- Toda fórmula começa com **=**. Argumentos separados por **;** (ponto e vírgula).
- Intervalo: **A1:A10** (de A1 até A10). **A1;A10** = só as duas células.
- Operadores: **+ − * /**, **^** (potência), **&** (junta textos), **=, <>, >, <, >=, <=**.
- Ordem: parênteses → potência → multiplicação/divisão → soma/subtração. Ex.: =2+3*4 → **14**.

### Referências (o que mais confunde)

| Tipo | Exemplo | Ao copiar a fórmula… |
|---|---|---|
| Relativa | **A1** | muda linha e coluna |
| Absoluta | **$A$1** | não muda nada |
| Mista | **$A1** | coluna fixa, linha muda |
| Mista | **A$1** | linha fixa, coluna muda |

- **F4** alterna entre os tipos.
- **O $ "trava" o que está logo depois dele.**
- Ex.: =$A1+B$1 em C2, copiada para D3 (1 coluna à direita, 1 linha abaixo) → **=$A2+C$1**.

### Funções que caem

| Função | Exemplo | Resultado |
|---|---|---|
| **SOMA** | =SOMA(A1:A5) | soma |
| **MÉDIA** | =MÉDIA(A1:A5) | média aritmética |
| **MÁXIMO / MÍNIMO** | =MÁXIMO(A1:A5) | maior / menor valor |
| **MAIOR(int; k)** | =MAIOR(A1:A5;2) | **2º maior** valor |
| **MENOR(int; k)** | =MENOR(A1:A5;3) | **3º menor** valor |
| **CONT.NÚM** | conta células com **números** |
| **CONT.VALORES** | conta células **não vazias** |
| **CONT.SE** | =CONT.SE(B1:B9;"Deferido") | conta as que atendem ao critério |
| **SOMASE** | =SOMASE(A:A;"SP";B:B) | soma B onde A = SP |
| **SE** | =SE(B2>=7;"Aprovado";"Reprovado") | testa e devolve um de dois valores |
| **E / OU** | =E(A1>5;B1<3) | E: todas verdadeiras; OU: pelo menos uma |
| **PROCV** | =PROCV(valor;tabela;nº coluna;0) | procura na **1ª coluna** da tabela e devolve a coluna indicada; **0 ou FALSO = correspondência exata** |
| **CONCATENAR / &** | =CONCATENAR("TJ";"SP") ou ="TJ"&"SP" | **TJSP** |
| **MAIÚSCULA / MINÚSCULA** | =MAIÚSCULA("tjsp") | **TJSP** |
| **ARRED** | =ARRED(2,567;2) | **2,57** |
| **HOJE / AGORA** | =HOJE() | data atual (AGORA inclui a hora) |

### Erros comuns

**#DIV/0!** divisão por zero · **#N/D** valor não encontrado (comum no PROCV) · **#NOME?** função escrita errado · **#REF!** referência inválida (célula apagada) · **#VALOR!** tipo errado (texto em conta).

### Outros recursos

- **Área de impressão:** guia **Layout da Página** > Área de Impressão > Definir.
- **Classificar e Filtrar:** guia **Dados** (ou Página Inicial).
- **Alt + =** insere **AutoSoma**. **Ctrl + ;** insere a data de hoje.
- **Macros:** gravam uma sequência de ações para repetir (arquivo **.xlsm**).
`,
    links: [MS],
    questoes: [
      q('Na planilha, as células A1 a A5 contêm 3, 9, 4, 7 e 1. O resultado de =MAIOR(A1:A5;2) é',
        ['9', '7', '4', '3', '1'],
        'B', 'MAIOR com k = 2 devolve o 2º maior valor: 9 é o 1º, 7 é o 2º.', 'Provas 2024 e 2025'),
      q('A célula B2 contém 6,5. A fórmula =SE(B2>=7;"Aprovado";"Reprovado") retorna',
        ['Aprovado', 'Reprovado', 'VERDADEIRO', '6,5', '#VALOR!'],
        'B', '6,5 não é maior ou igual a 7, então o SE devolve o terceiro argumento.', 'Prova 2025, questão 59'),
      q('A célula C2 contém =$A1+B$1. Se ela for copiada para D3, a fórmula em D3 será',
        ['=$A1+B$1', '=$A2+C$1', '=$B2+C$1', '=$A2+B$2', '=A2+C1'],
        'B', 'Desceu 1 linha e foi 1 coluna à direita. $A1: coluna travada, linha muda → $A2. B$1: linha travada, coluna muda → C$1.', 'Prova 2025, questão 58'),
      q('Em uma tabela em A2:C20, com nomes na coluna A, cargos na B e comarcas na C, a fórmula que retorna a comarca exata de "Ana" é',
        ['=PROCV("Ana";A2:C20;2;0)', '=PROCV("Ana";A2:C20;3;0)', '=PROCV(A2:C20;"Ana";3;0)', '=PROCV("Ana";C2:C20;1;0)', '=PROCV("Ana";A2:C20;3;1)'],
        'B', 'PROCV(valor; tabela; nº da coluna; 0). A comarca é a 3ª coluna da tabela. O 0 (FALSO) exige correspondência exata.', 'Prova 2025, questão 58'),
      q('A fórmula =MAIÚSCULA(CONCATENAR("tj";"sp")) retorna',
        ['tjsp', 'TJ SP', 'TJSP', 'Tjsp', '#NOME?'],
        'C', 'CONCATENAR junta "tj" e "sp" (sem espaço) e MAIÚSCULA converte.', 'Prova 2024, questão 82'),
      q('O resultado da fórmula =2+3*2^2 é',
        ['14', '22', '100', '20', '16'],
        'A', 'Potência primeiro: 2^2 = 4; depois 3*4 = 12; por fim 2 + 12 = 14.'),
      q('Para definir que apenas um trecho da planilha seja impresso, o usuário deve usar',
        ['Página Inicial > Formatar.', 'Layout da Página > Área de Impressão > Definir Área de Impressão.', 'Dados > Filtro.', 'Inserir > Tabela.', 'Revisão > Proteger Planilha.'],
        'B', 'Fica na guia Layout da Página.', 'Prova 2023, questão 82'),
      q('A fórmula =E(A1>5;B1<3), com A1 = 8 e B1 = 4, retorna',
        ['VERDADEIRO', 'FALSO', '8', '4', '#VALOR!'],
        'B', 'E só é VERDADEIRO se todas as condições forem verdadeiras. B1 < 3 é falso.', 'Prova 2023, questão 81'),
    ],
    flashcards: [
      ['$A$1', 'Referência absoluta: não muda ao copiar.'],
      ['$A1', 'Coluna travada; linha muda.'],
      ['A$1', 'Linha travada; coluna muda.'],
      ['Tecla para alternar referências', 'F4.'],
      ['MAIOR(intervalo; k)', 'k-ésimo maior valor.'],
      ['PROCV', '(valor; tabela; nº coluna; 0) — procura na 1ª coluna; 0 = exata.'],
      ['CONT.NÚM × CONT.VALORES', 'Conta números × conta não vazias.'],
      ['Operador &', 'Junta textos (concatena).'],
      ['#DIV/0!', 'Divisão por zero.'],
      ['#N/D', 'Valor não encontrado.'],
      ['#NOME?', 'Nome de função errado.'],
      ['Área de impressão', 'Layout da Página.'],
      ['E × OU', 'E: todas verdadeiras. OU: pelo menos uma.'],
    ],
  }),

  topico({
    id: 'in-email',
    disciplina: 'informatica',
    titulo: 'Correio eletrônico (e-mail)',
    edital: 'Correio Eletrônico: uso de correio eletrônico, preparo e envio de mensagens, anexação de arquivos.',
    peso: 'altissima',
    incidencia: { 2023: 2, 2024: 2, 2025: 1 },
    comoCai: 'Caiu em TODAS as provas: diferença entre Para, Cc e Cco (quem vê quem), "Responder", "Responder a todos" e "Encaminhar" (o que acontece com os anexos).',
    resumo: `
### Campos de destinatário

| Campo | Quem recebe | Quem vê |
|---|---|---|
| **Para** | destinatário principal | todos veem |
| **Cc** (com cópia) | recebe uma cópia | **todos veem** quem está em Cc |
| **Cco** (com cópia oculta) | recebe uma cópia | **ninguém vê** quem está em Cco (nem os outros Cco) |

- Quem está em **Cco** vê os destinatários do **Para** e do **Cc**.
- Use **Cco** para mandar a muitas pessoas sem expor os endereços.

### Responder × Responder a todos × Encaminhar

| Ação | Vai para | Anexos originais |
|---|---|---|
| **Responder** | só o **remetente** | **não** vão |
| **Responder a todos** | remetente + **Para** + **Cc** (**nunca** os Cco) | **não** vão |
| **Encaminhar** | quem **você escolher** | **vão** junto |

> Se quem recebeu em **Cco** clicar em "Responder a todos", a resposta vai para o remetente e para os do Para/Cc — e **todos descobrem** que ele recebeu a mensagem.

### Outros conceitos

- Endereço: **usuario@dominio** (ex.: fulana@tjsp.jus.br).
- **Anexo:** arquivo enviado junto (ícone de clipe). Há limite de tamanho.
- **Spam:** mensagem em massa não solicitada. **Phishing:** mensagem falsa que tenta roubar senhas ou dados — desconfie de links e anexos inesperados.
- **Protocolos:** **SMTP** envia; **POP3** baixa as mensagens (em regra tira do servidor); **IMAP** sincroniza e **mantém no servidor** (bom para usar no celular e no computador).
- **Webmail:** acessar o e-mail pelo navegador.
`,
    links: [MS],
    questoes: [
      q('Ana enviou um e-mail para Bruno (Para), com cópia para Carla (Cc) e cópia oculta para Diego (Cco). Sobre a visualização dos destinatários, é correto afirmar que',
        ['Bruno vê que Diego recebeu a mensagem.', 'Carla vê que Diego recebeu a mensagem.', 'Diego vê que Bruno e Carla receberam a mensagem.', 'ninguém vê que Carla recebeu a mensagem.', 'Diego não vê o remetente.'],
        'C', 'O destinatário em Cco vê os do Para e do Cc, mas ninguém vê quem está em Cco.', 'Provas 2023, 2024 e 2025'),
      q('Ao clicar em "Responder a todos" em uma mensagem recebida, a resposta é enviada',
        ['apenas ao remetente.', 'ao remetente e aos destinatários dos campos Para e Cc, sem os anexos originais.', 'a todos, inclusive aos destinatários em Cco.', 'ao remetente, com os anexos originais.', 'apenas aos destinatários do campo Cc.'],
        'B', 'Os destinatários em Cco não aparecem, então não recebem a resposta. Anexos só seguem ao Encaminhar.', 'Prova 2025, questão 60'),
      q('Um usuário recebeu uma mensagem com um anexo e quer repassá-la, com o anexo, a um colega que não estava entre os destinatários. Ele deve usar a opção',
        ['Responder.', 'Responder a todos.', 'Encaminhar.', 'Cco.', 'Arquivar.'],
        'C', 'Encaminhar mantém os anexos e permite escolher novos destinatários.', 'Prova 2024, questão 84'),
      q('O protocolo usado para o ENVIO de mensagens de e-mail é o',
        ['POP3', 'IMAP', 'SMTP', 'HTTP', 'FTP'],
        'C', 'SMTP envia; POP3 e IMAP recebem.'),
    ],
    flashcards: [
      ['Cc', 'Cópia visível a todos.'],
      ['Cco', 'Cópia oculta: ninguém vê quem está em Cco.'],
      ['Responder a todos', 'Remetente + Para + Cc; sem anexos; nunca os Cco.'],
      ['Encaminhar', 'Leva os anexos; novos destinatários.'],
      ['SMTP', 'Envio de e-mail.'],
      ['IMAP × POP3', 'IMAP mantém no servidor e sincroniza; POP3 baixa.'],
      ['Phishing', 'Mensagem falsa para roubar dados.'],
    ],
  }),

  topico({
    id: 'in-internet',
    disciplina: 'informatica',
    titulo: 'Internet: navegação, URL e busca',
    edital: 'Internet: navegação na internet, conceitos de URL, links, sites, busca e impressão de páginas.',
    peso: 'alta',
    incidencia: { 2023: 2, 2024: 2, 2025: 1 },
    comoCai: 'Partes de uma URL (porta, consulta, fragmento — 2024), sites estáticos × dinâmicos (2024), operadores de busca do Google ("allintext:" em 2025; curinga em 2023), atalhos do navegador.',
    resumo: `
### Partes de uma URL

\`https://www.tjsp.jus.br:443/Processos/consulta?numero=123#resultado\`

| Parte | No exemplo | O que é |
|---|---|---|
| **Protocolo** | https | **http** comum; **https** com criptografia (cadeado) |
| **Domínio (host)** | www.tjsp.jus.br | endereço do site (.jus.br = Judiciário; .gov.br = governo) |
| **Porta** | :443 | "entrada" no servidor (443 é padrão do https; 80 do http) |
| **Caminho** | /Processos/consulta | pasta/página dentro do site |
| **Consulta (query)** | ?numero=123 | parâmetros enviados à página |
| **Fragmento** | #resultado | ponto específico dentro da página |

### Sites estáticos × dinâmicos

- **Estático:** conteúdo **fixo**, igual para todos (página HTML pronta).
- **Dinâmico:** conteúdo **gerado na hora**, conforme o usuário ou um banco de dados (ex.: consulta processual, login).

### Operadores de busca (Google)

| Operador | Exemplo | Faz |
|---|---|---|
| **"aspas"** | "escrevente técnico" | frase **exata** |
| **−** (menos) | concurso −policial | **exclui** a palavra |
| **site:** | edital site:tjsp.jus.br | busca **só** naquele site |
| **filetype:** | edital filetype:pdf | só arquivos daquele **tipo** |
| **OR** | escrevente OR oficial | uma **ou** outra |
| **\\*** (curinga) | "o * do processo" | completa a palavra que falta |
| **intitle:** | intitle:concurso | palavra no **título** da página |
| **allintext:** | allintext:prazo recurso | **todas** as palavras no **texto** da página |

### Atalhos do navegador (Chrome/Edge)

**Ctrl+T** nova guia · **Ctrl+Shift+T** reabre a guia fechada · **Ctrl+W** fecha a guia · **Ctrl+Shift+N** janela anônima (Chrome) ou InPrivate (Edge) · **Ctrl+D** favoritar · **Ctrl+H** histórico · **Ctrl+J** downloads · **F5** atualizar · **Ctrl+F** localizar na página · **Ctrl+P** imprimir · **Ctrl + / −** zoom.

- **Navegação anônima/InPrivate:** não guarda **histórico, cookies e dados de formulário** no computador depois de fechada — mas **não** esconde você do provedor, do empregador ou dos sites.
- **Cookies:** pequenos arquivos que os sites guardam no navegador (login, preferências).
`,
    links: [],
    questoes: [
      q('Na URL https://www.exemplo.jus.br:8080/consulta?proc=55#topo, o trecho "?proc=55" corresponde',
        ['ao protocolo.', 'à porta.', 'à consulta (query string), com parâmetros enviados à página.', 'ao fragmento.', 'ao domínio.'],
        'C', 'O "?" inicia a consulta; ":8080" é a porta; "#topo" é o fragmento.', 'Prova 2024, questão 85'),
      q('Para buscar no Google páginas que contenham TODAS as palavras indicadas no corpo do texto, usa-se o operador',
        ['site:', 'filetype:', 'allintext:', 'intitle:', 'related:'],
        'C', 'allintext: exige que todas as palavras estejam no texto da página.', 'Prova 2025, questão 61'),
      q('Para buscar no Google apenas arquivos PDF sobre "edital escrevente", a pesquisa adequada é',
        ['edital escrevente site:pdf', 'edital escrevente filetype:pdf', '"edital escrevente" -pdf', 'edital escrevente #pdf', 'pdf:edital escrevente'],
        'B', 'filetype: filtra pelo tipo de arquivo.'),
      q('Um site cujo conteúdo é gerado no momento do acesso, conforme dados informados pelo usuário (como uma consulta processual), é chamado de',
        ['estático.', 'dinâmico.', 'offline.', 'espelho.', 'anônimo.'],
        'B', 'Sites dinâmicos montam a página na hora, normalmente a partir de banco de dados.', 'Prova 2024, questão 86'),
      q('Para reabrir uma guia fechada por engano no navegador, usa-se',
        ['Ctrl + T', 'Ctrl + Shift + T', 'Ctrl + W', 'Ctrl + H', 'F5'],
        'B', 'Ctrl+T abre nova guia; Ctrl+W fecha; Ctrl+H histórico.'),
    ],
    flashcards: [
      ['https', 'http com criptografia (cadeado).'],
      ['":443" na URL', 'Porta.'],
      ['"?" na URL', 'Início da consulta (parâmetros).'],
      ['"#" na URL', 'Fragmento (ponto da página).'],
      ['site:', 'Busca só em um site.'],
      ['filetype:', 'Busca por tipo de arquivo.'],
      ['allintext:', 'Todas as palavras no texto da página.'],
      ['Aspas na busca', 'Frase exata.'],
      ['Ctrl + Shift + T', 'Reabrir guia fechada.'],
      ['Navegação anônima', 'Não guarda histórico/cookies no PC; não esconde você da rede.'],
    ],
  }),

  topico({
    id: 'in-teams-onedrive',
    disciplina: 'informatica',
    titulo: 'Microsoft Teams e OneDrive',
    edital: 'MS-365 (pacote): Teams e OneDrive como parte do conjunto de aplicativos.',
    peso: 'altissima',
    incidencia: { 2023: 4, 2024: 4, 2025: 2 },
    comoCai: 'Foram 4 questões em 2023 e em 2024 e 2 em 2025. Teams: menções com @, canais, moderação, reuniões recorrentes, compartilhar tela. OneDrive: Arquivos sob Demanda e "Liberar espaço" (2025), Cofre Pessoal, sincronização.',
    resumo: `
### Microsoft Teams

- **Equipes** reúnem pessoas; cada equipe tem **canais** (assuntos).
  - **Padrão:** todos da equipe veem.
  - **Privado:** só um grupo da equipe.
  - **Compartilhado:** pode incluir pessoas de fora da equipe.
- **Chat:** conversas individuais ou em grupo, fora dos canais.
- **Menções (@):** digite **@** e o nome para notificar a pessoa. **@equipe** avisa todos os membros da equipe; **@canal** avisa quem segue o canal.
- **Moderação de canal:** o dono pode definir que **só moderadores iniciam publicações**; os demais apenas respondem.
- **Reuniões:** agendar (pelo Calendário do Teams ou Outlook), definir **recorrência** (diária, semanal…), **compartilhar a tela** ou uma janela, gravar, transcrever, usar plano de fundo, levantar a mão, salas simultâneas.
- **Arquivos:** os enviados num **canal** ficam no **SharePoint** da equipe (aba Arquivos); os enviados no **chat** ficam no **OneDrive** de quem enviou.
- **Status:** Disponível, Ocupado, Não incomodar, Volto logo, Ausente.

### OneDrive

Armazenamento em **nuvem** da Microsoft, ligado à conta. Sincroniza arquivos entre computador, celular e navegador.

**Arquivos sob Demanda** — os ícones de status:

| Ícone | Significa |
|---|---|
| ☁️ **nuvem** | **somente online**: não ocupa espaço no PC; precisa de internet para abrir |
| ✅ **círculo verde vazado** (check verde) | **disponível localmente**: baixado ao ser aberto; pode voltar a ser só online |
| ✅ **círculo verde cheio** (check branco) | **sempre manter neste dispositivo** |
| 🔄 setas | sincronizando |

- **"Liberar espaço":** transforma o arquivo em **somente online** (apaga a cópia local, mantém na nuvem).
- **"Sempre manter neste dispositivo":** baixa e mantém a cópia local.
- **Cofre Pessoal:** pasta extra protegida que exige **verificação de identidade** (ex.: código, biometria) e **bloqueia sozinha** após um período sem uso (padrão: 20 minutos).
- **Compartilhar:** gera link com permissão de **exibir** ou **editar**; pode ter data de validade e senha (conforme a conta).
- **Histórico de versões:** recupera versões anteriores do arquivo.
- **Lixeira do OneDrive:** guarda itens excluídos por um tempo (30 dias em contas pessoais; mais em contas corporativas).
- **Backup de pastas:** pode sincronizar automaticamente **Área de Trabalho, Documentos e Imagens**.
- **Acesso:** pelo **Explorador de Arquivos** (Windows), pelo **navegador** (onedrive.com) e pelo **aplicativo** de celular.
`,
    links: [MS],
    questoes: [
      q('No OneDrive, um arquivo marcado com o ícone de nuvem',
        ['está guardado apenas no computador.', 'está disponível somente online e não ocupa espaço no disco do computador.', 'está corrompido.', 'foi excluído.', 'está bloqueado pelo Cofre Pessoal.'],
        'B', 'Ícone de nuvem = somente online. Para abri-lo é preciso estar conectado.', 'Prova 2025, questão 55'),
      q('Um usuário quer manter um arquivo no OneDrive, mas apagar a cópia local para liberar espaço no computador. Ele deve clicar com o botão direito no arquivo e escolher',
        ['Excluir.', 'Liberar espaço.', 'Sempre manter neste dispositivo.', 'Compartilhar.', 'Mover para o Cofre Pessoal.'],
        'B', '"Liberar espaço" torna o arquivo somente online. Excluir apagaria também da nuvem.', 'Prova 2025, questão 55'),
      q('O Cofre Pessoal do OneDrive é',
        ['a lixeira do OneDrive.', 'uma área protegida que exige verificação de identidade para acesso e se bloqueia após um período de inatividade.', 'uma pasta compartilhada com toda a organização.', 'um antivírus.', 'o histórico de versões.'],
        'B', 'Serve para guardar documentos sensíveis.', 'Prova 2024, questão 90'),
      q('No Microsoft Teams, para notificar uma pessoa específica em uma conversa de canal, o usuário deve',
        ['digitar # seguido do nome.', 'digitar @ seguido do nome da pessoa.', 'enviar um e-mail.', 'marcar a mensagem como importante.', 'fixar a conversa.'],
        'B', 'A menção com @ gera notificação para a pessoa.', 'Prova 2025, questão 62'),
      q('O dono de uma equipe no Teams quer que, em determinado canal, apenas algumas pessoas possam iniciar novas publicações, e os demais apenas respondam. Ele deve ativar',
        ['o modo Não incomodar.', 'a moderação do canal.', 'o canal privado.', 'a gravação.', 'o chat em grupo.'],
        'B', 'Com a moderação ativada, só moderadores iniciam publicações.', 'Prova 2024, questão 88'),
      q('Os arquivos compartilhados em um canal padrão de uma equipe do Teams ficam armazenados',
        ['no computador de quem enviou.', 'no SharePoint da equipe, acessíveis pela aba Arquivos do canal.', 'no OneDrive de cada membro.', 'no e-mail do dono da equipe.', 'em lugar nenhum: somem após 24 horas.'],
        'B', 'Arquivos de canal ficam no SharePoint da equipe; arquivos enviados em chat ficam no OneDrive de quem enviou.'),
    ],
    flashcards: [
      ['Ícone de nuvem (OneDrive)', 'Somente online; não ocupa espaço no PC.'],
      ['Círculo verde cheio (OneDrive)', 'Sempre mantido no dispositivo.'],
      ['Liberar espaço', 'Apaga a cópia local; fica só na nuvem.'],
      ['Cofre Pessoal', 'Área protegida com verificação; bloqueia após inatividade.'],
      ['Menção no Teams', '@ + nome.'],
      ['@equipe × @canal', 'Todos da equipe × quem segue o canal.'],
      ['Moderação de canal', 'Só moderadores iniciam publicações.'],
      ['Arquivos de canal no Teams', 'SharePoint da equipe.'],
      ['Arquivos de chat no Teams', 'OneDrive de quem enviou.'],
      ['Canal privado × compartilhado', 'Privado: parte da equipe. Compartilhado: pode incluir gente de fora.'],
    ],
  }),
];
