import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { DISCIPLINAS } from '../data/prova';
import { getQuestao, TODAS_QUESTOES, type QuestaoComTopico } from '../data/conteudo';
import type { DisciplinaId } from '../data/types';
import { useStore } from '../lib/store';
import { cadernoDeErros, desempenhoPorDisciplina, ultimaPorQuestao } from '../lib/progresso';
import { Quiz } from '../components/Quiz';
import { Simulado, type ResultadoSimulado } from '../components/Simulado';
import { dataCurta, hojeISO } from '../lib/datas';

function embaralhar<T>(a: T[]) {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

export function Questoes() {
  const [params, setParams] = useSearchParams();
  const modo = params.get('modo');
  const { dados } = useStore();
  const [escolhidas, setEscolhidas] = useState<DisciplinaId[]>([]);
  const [qtd, setQtd] = useState(15);
  const [soNovas, setSoNovas] = useState(true);
  const [lista, setLista] = useState<QuestaoComTopico[] | null>(null);

  const ultimas = useMemo(() => ultimaPorQuestao(dados), [dados]);
  const erros = useMemo(() => cadernoDeErros(dados), [dados]);
  const desempenho = useMemo(() => desempenhoPorDisciplina(dados), [dados]);
  const simulados = (dados.simulados as ResultadoSimulado[] | undefined) ?? [];
  const sair = () => { setLista(null); setParams({}); };

  if (modo === 'simulado') {
    return (
      <main className="conteudo conteudo--leitura">
        <Simulado aoSair={sair} />
      </main>
    );
  }

  if (modo === 'erros' && !lista) {
    const qs = erros.map((id) => getQuestao(id)).filter(Boolean) as QuestaoComTopico[];
    return (
      <main className="conteudo conteudo--leitura">
        <h1>Caderno de erros</h1>
        {qs.length === 0 ? (
          <p className="muted">Nenhuma questão no caderno: aqui ficam as questões cuja última resposta foi errada. <button className="botao botao--sutil" onClick={sair}>Voltar</button></p>
        ) : (
          <>
            <p className="muted">{qs.length} questões cuja última resposta foi errada. Ao acertar, a questão sai do caderno.</p>
            <Quiz questoes={embaralhar(qs)} aoSair={sair} />
          </>
        )}
      </main>
    );
  }

  if (lista) {
    return (
      <main className="conteudo conteudo--leitura">
        <Quiz questoes={lista} aoSair={sair} titulo="Treino" />
      </main>
    );
  }

  const comecarTreino = () => {
    const base = TODAS_QUESTOES.filter((q) => escolhidas.length === 0 || escolhidas.includes(q.topico.disciplina));
    let pool = embaralhar(base);
    if (soNovas) pool.sort((a, b) => Number(ultimas.has(a.id)) - Number(ultimas.has(b.id)));
    pool = pool.slice(0, qtd);
    setLista(pool);
  };

  const total = TODAS_QUESTOES.length;
  const respondidas = ultimas.size;

  return (
    <main className="conteudo">
      <div className="cabecalho-pagina">
        <h1>Questões</h1>
        <p>
          {total} questões no estilo da VUNESP, com comentário em todas. Você já respondeu {respondidas}. As marcadas
          com "tema que caiu" reproduzem o assunto de uma questão real das provas de 2023 a 2025.
        </p>
      </div>

      <div className="modos" style={{ marginBottom: 26 }}>
        <section className="folha modo">
          <h3>Simulado completo</h3>
          <p>70 questões na divisão da prova, com resultado por bloco e aviso se atingiria os mínimos.</p>
          <button className="botao" onClick={() => setParams({ modo: 'simulado' })}>Fazer simulado</button>
        </section>
        <section className="folha modo">
          <h3>Caderno de erros</h3>
          <p>Refaça as questões que você errou da última vez. É o treino que mais rende na reta final.</p>
          <button className="botao botao--sec" disabled={erros.length === 0} onClick={() => setParams({ modo: 'erros' })}>
            {erros.length ? `Refazer ${erros.length} questões` : 'Nenhum erro ainda'}
          </button>
        </section>
      </div>

      <div className="grade grade--2">
        <section className="folha folha-pad" aria-labelledby="h-treino">
          <h2 id="h-treino" style={{ fontSize: '1.15rem' }}>Treino por matéria</h2>
          <p className="muted pequeno">Escolha as matérias (ou nenhuma, para misturar todas).</p>
          <div className="opcoes-disciplinas">
            {DISCIPLINAS.map((d) => (
              <label key={d.id} className="opcao">
                <input
                  type="checkbox"
                  checked={escolhidas.includes(d.id)}
                  onChange={(e) => setEscolhidas((x) => (e.target.checked ? [...x, d.id] : x.filter((y) => y !== d.id)))}
                />
                {d.nome}
              </label>
            ))}
          </div>
          <div className="campo" style={{ maxWidth: 260 }}>
            <label htmlFor="qtd">Quantidade</label>
            <select id="qtd" value={qtd} onChange={(e) => setQtd(Number(e.target.value))}>
              {[10, 15, 20, 30, 50].map((n) => <option key={n} value={n}>{n} questões</option>)}
            </select>
          </div>
          <label style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 16 }}>
            <input type="checkbox" className="check" checked={soNovas} onChange={(e) => setSoNovas(e.target.checked)} />
            Priorizar questões que ainda não respondi
          </label>
          <button className="botao" onClick={comecarTreino}>Começar treino</button>
        </section>

        <aside className="grade">
          <section className="folha folha-pad" aria-labelledby="h-desemp">
            <h2 id="h-desemp" style={{ fontSize: '1.1rem' }}>Seu desempenho</h2>
            {desempenho.size === 0 ? (
              <p className="muted pequeno">Responda algumas questões para ver seu aproveitamento por matéria.</p>
            ) : (
              <ul className="resultado-blocos">
                {DISCIPLINAS.filter((d) => desempenho.has(d.id)).map((d) => {
                  const m = desempenho.get(d.id)!;
                  const pct = Math.round((m.certas / m.total) * 100);
                  return (
                    <li key={d.id}>
                      <Link to={`/materias/${d.id}`}>{d.nome}</Link>
                      <span className={pct >= 70 ? 'ok-txt' : pct < 50 ? 'nok-txt' : ''}>{pct}% <span className="muted pequeno">({m.certas}/{m.total})</span></span>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
          {simulados.length > 0 && (
            <section className="folha folha-pad" aria-labelledby="h-sims">
              <h2 id="h-sims" style={{ fontSize: '1.1rem' }}>Simulados feitos</h2>
              <ul className="resultado-blocos">
                {[...simulados].reverse().map((s) => (
                  <li key={s.data}>
                    <span>{dataCurta(hojeISO(new Date(s.data)))}</span>
                    <span>nota {s.nota.toFixed(1).replace('.', ',')} · PT {s.b1}/16 · Dir {s.b2}/30</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </aside>
      </div>
    </main>
  );
}
