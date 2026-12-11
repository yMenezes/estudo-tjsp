import { TOPICOS, TODAS_QUESTOES, TODOS_CARDS } from '../src/data/conteudo';
import { CRONOGRAMA } from '../src/data/cronograma';
import { DISCIPLINAS } from '../src/data/prova';

let erros = 0;
const erro = (m: string) => { erros++; console.error('ERRO:', m); };

const ids = new Set<string>();
for (const t of TOPICOS) {
  if (ids.has(t.id)) erro(`tópico duplicado ${t.id}`);
  ids.add(t.id);
  if (!t.resumo.trim()) erro(`${t.id} sem resumo`);
  if (t.questoes.length < 3) erro(`${t.id} com poucas questões (${t.questoes.length})`);
  for (const q of t.questoes) {
    if (q.alternativas.length !== 5) erro(`${q.id} tem ${q.alternativas.length} alternativas`);
    if (q.correta < 0 || q.correta > 4) erro(`${q.id} correta inválida`);
    if (new Set(q.alternativas).size !== q.alternativas.length) erro(`${q.id} alternativas repetidas`);
  }
}
const qids = new Set(TODAS_QUESTOES.map((q) => q.id));
if (qids.size !== TODAS_QUESTOES.length) erro('ids de questão duplicados');

const noPlano = CRONOGRAMA.flatMap((s) => s.itens.filter((i) => i.topico).map((i) => i.topico!));
for (const id of noPlano) if (!ids.has(id)) erro(`cronograma cita tópico inexistente ${id}`);
const contagem = new Map<string, number>();
for (const id of noPlano) contagem.set(id, (contagem.get(id) ?? 0) + 1);
for (const t of TOPICOS) {
  const n = contagem.get(t.id) ?? 0;
  if (n !== 1) erro(`tópico ${t.id} aparece ${n}x no cronograma`);
}
const itemIds = CRONOGRAMA.flatMap((s) => s.itens.map((i) => i.id));
if (new Set(itemIds).size !== itemIds.length) erro('ids de item do cronograma duplicados');

// distribuição de respostas corretas (evitar viés)
const dist = [0, 0, 0, 0, 0];
for (const q of TODAS_QUESTOES) dist[q.correta]++;

console.log(`Tópicos: ${TOPICOS.length} | Questões: ${TODAS_QUESTOES.length} | Flashcards: ${TODOS_CARDS.length}`);
console.log('Gabarito A-E:', dist.join(' / '));
for (const d of DISCIPLINAS) {
  const ts = TOPICOS.filter((t) => t.disciplina === d.id);
  console.log(`  ${d.nome.padEnd(28)} tópicos ${String(ts.length).padStart(2)}  questões ${String(ts.reduce((a, t) => a + t.questoes.length, 0)).padStart(3)}  (prova: ${d.questoes})`);
}
console.log(erros ? `${erros} erro(s)` : 'OK, sem erros');
process.exit(erros ? 1 : 0);
