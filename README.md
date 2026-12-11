# Estudo TJSP — Escrevente Técnico Judiciário

App de estudo para o concurso de **Escrevente Técnico Judiciário do TJSP** (Edital 02/2026, banca VUNESP, prova em **14/03/2027**).

O conteúdo foi montado a partir do edital e **priorizado pelo que caiu nas provas de 2023, 2024 e 2025**: cada tópico mostra três quadradinhos (23 · 24 · 25) que ficam vermelhos quando o assunto caiu naquele ano, e o cronograma dá mais tempo e mais revisões ao que mais se repete.

## O que tem

- **57 tópicos** em 11 matérias, cada um com: o que pede o edital, como a VUNESP cobra, resumo, link para o texto oficial (lei seca), questões comentadas e flashcards.
- **319 questões** no estilo VUNESP, todas com comentário. As marcadas com "tema que caiu" reproduzem o assunto de uma questão real.
- **481 flashcards** com repetição espaçada (errei / difícil / acertei / fácil).
- **Simulado completo** de 70 questões na divisão da prova, com nota por bloco e aviso se atingiria os mínimos.
- **Caderno de erros**: refaz só o que errou da última vez.
- **Cronograma** de 13 semanas (14/12/2026 a 14/03/2027), com Natal, Ano-Novo e Carnaval mais leves e as duas últimas semanas para simulados e revisão.
- **Redação**: guia do texto dissertativo-argumentativo, 10 temas para treinar, contador de linhas e checklist de autocorreção.
- **Anotações** por tópico e um caderno geral.
- **Revisões programadas** (1, 7 e 21 dias depois de estudar um tópico).
- Página **Sobre a prova** com datas, pesos, notas mínimas e links oficiais.

Tudo o que ela marca (status dos tópicos, respostas, flashcards, anotações, redações, simulados) fica salvo e **sincroniza entre celular e computador** pelo Supabase.

## Colocar no ar (uns 15 minutos)

### 1. Supabase (banco + login)

1. Crie uma conta em <https://supabase.com> e um projeto novo (região São Paulo, plano gratuito).
2. Em **SQL Editor**, cole o conteúdo de [`supabase/schema.sql`](supabase/schema.sql) e rode. Isso cria a tabela `user_data` com RLS (cada usuário só enxerga os próprios dados).
3. Em **Authentication → Users → Add user → Create new user**, crie o usuário da sua mãe (e-mail e senha). Marque *Auto Confirm User*.
4. Em **Authentication → Sign In / Providers → Email**, desligue **Allow new users to sign up**, para ninguém mais criar conta no app.
5. Copie dois valores (o botão **Connect**, no topo do projeto, mostra os dois):
   - **Project URL**: algo como `https://abcdefgh.supabase.co`. Também fica em **Settings → Data API**.
   - **Publishable key**: começa com `sb_publishable_`. Fica em **Settings → API Keys**. Em projeto antigo, serve também a chave **anon** (começa com `eyJ`).

   > ⚠️ **Nunca** use a **Secret key** (`sb_secret_...`) nem a `service_role`. Elas ignoram a segurança do banco, e tudo o que vai em variável `VITE_` fica visível para qualquer pessoa que abrir o site. O build deste projeto se recusa a publicar se encontrar uma delas.

### 2. Vercel

1. Suba este projeto para um repositório no GitHub.
2. Na Vercel, **Add New → Project** e importe o repositório. O preset **Vite** é detectado sozinho (build `npm run build`, saída `dist`).
3. Em **Environment Variables**, cadastre:
   - `VITE_SUPABASE_URL` = a Project URL (`https://...supabase.co`)
   - `VITE_SUPABASE_ANON_KEY` = a Publishable key (`sb_publishable_...`)
   - (opcional) `VITE_PERMITIR_CADASTRO` = `true` só se quiser mostrar o botão "Criar conta" na tela de login.
4. Faça o deploy. Se alguma variável estiver errada ou faltando, o build para e o log da Vercel diz qual é e como corrigir.
5. Mudou alguma variável depois? Ela só vale num **novo deploy**: em **Deployments**, clique nos três pontos do último e escolha **Redeploy**.

### 3. Ajuste final no Supabase

Em **Authentication → URL Configuration**, coloque a URL da Vercel (ex.: `https://estudo-tjsp.vercel.app`) em **Site URL** e também em **Redirect URLs**. Isso faz o link de "Esqueci minha senha" voltar para o app.

### 4. No celular dela

Abra o site e use **Adicionar à tela inicial** (Android: menu do Chrome; iPhone: botão Compartilhar do Safari). Fica com ícone, como um aplicativo. A página **Mais → Conta** tem essas instruções e um botão para baixar um backup dos dados.

## Rodar localmente

```bash
npm install
cp .env.example .env.local   # preencha com as chaves do Supabase
npm run dev
```

Sem o `.env.local`, o app roda em **modo local**: funciona normalmente, mas salva só naquele navegador (bom para testar).

Outros comandos:

```bash
npm run build        # checa os tipos e gera dist/
npm run check-data   # valida o conteúdo: ids, 5 alternativas, gabarito, cronograma cobrindo todos os tópicos
```

## Onde fica cada coisa

| Pasta / arquivo | O que é |
| --- | --- |
| `src/data/topicos/*.ts` | Conteúdo por matéria: resumos, questões, flashcards, incidência por ano |
| `src/data/prova.ts` | Dados do edital: blocos, número de questões, notas mínimas, datas, links |
| `src/data/cronograma.ts` | As 13 semanas do plano |
| `src/data/redacao.ts` | Guia, temas e checklist de redação |
| `src/lib/store.tsx` | Salvamento: cache local + sincronização com o Supabase (funciona offline e envia quando a internet volta) |
| `src/lib/progresso.ts` | Cálculos de progresso, revisões, caderno de erros e desempenho |
| `src/lib/srs.ts` | Repetição espaçada dos flashcards |
| `supabase/schema.sql` | Tabela e políticas de segurança |

Para corrigir ou acrescentar uma questão, edite o arquivo da matéria em `src/data/topicos/` e rode `npm run check-data`. As alternativas são embaralhadas automaticamente (de forma fixa por questão), então o gabarito fica distribuído entre A e E.

## Avisos sobre o conteúdo

- **Normas da Corregedoria (NSCGJ)**: os resumos se baseiam numa versão anterior do texto e no que a VUNESP costuma cobrar. O edital manda estudar o texto **atualizado até 22/10/2026**; leia os capítulos indicados no site do TJSP (o link está em cada tópico).
- **Atualidades**: montado a partir de resumos mensais de notícias de 2026. Confira os fatos mais recentes perto da prova.
- **Leis** (Lei 10.261/68, LC 1.111/2010, Resoluções 850/2021 e 963/2025): os resumos seguem o texto vigente consultado em dezembro de 2026. Se sair alteração, o link oficial de cada tópico leva ao texto atualizado.
- As questões são **originais, no estilo da banca**, e não cópias das provas.
