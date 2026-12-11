import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { getQuestao, TODAS_QUESTOES, getDisciplina, type QuestaoComTopico } from '../data/conteudo';
import type { DisciplinaId } from '../data/types';
import { useStore } from '../lib/store';
import { ultimaPorQuestao, useAcoes } from '../lib/progresso';
import { CartaoQuestao } from './Quiz';

/** Mesma distribuição da prova (Bloco II igual ao de 2025). */
const COMPOSICAO: Array<[DisciplinaId, number]> = [
  ['portugues', 16],
  ['penal', 4], ['processo-penal', 5], ['processo-civil', 5], ['constitucional', 5], ['administrativo', 6], ['legislacao-interna', 5],
  ['atualidades', 4], ['matematica', 4], ['informatica', 9], ['raciocinio', 7],
];
const BLOCO_I: DisciplinaId[] = ['portugues'];
const BLOCO_II: DisciplinaId[] = ['penal', 'processo-penal', 'processo-civil', 'constitucional', 'administrativo', 'legislacao-interna'];

const CHAVE = 'tjsp:simulado-em-andamento';
const DURACAO_MIN = 240; // referência para a parte objetiva (1h fica para a redação)

interface EmAndamento {
  ids: string[];
  resp: Record<string, number>;
  inicio: string;
}

export interface ResultadoSimulado {
  data: string;
  certas: number;
  b1: number;
  b2: number;
  b3: number;
  nota: number;
  minutos: number;
}

function embaralhar<T>(a: T[]) {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

function montar(respondidas: Set<string>): string[] {
  const ids: string[] = [];
  for (const [d, n] of COMPOSICAO) {
    const daMateria = embaralhar(TODAS_QUESTOES.filter((q) => q.topico.disciplina === d));
    // primeiro as que ela ainda não respondeu
    daMateria.sort((a, b) => Number(respondidas.has(a.id)) - Number(respondidas.has(b.id)));
    ids.push(...daMateria.slice(0, n).map((q) => q.id));
  }
  return ids;
}

function ler(): EmAndamento | null {
  try {
    const s = localStorage.getItem(CHAVE);
    return s ? (JSON.parse(s) as EmAndamento) : null;
  } catch {
    return null;
  }
}

export function Simulado({ aoSair }: { aoSair: () => void }) {
  const { dados, update } = useStore();
  const { registrarResposta } = useAcoes();
  const [estado, setEstado] = useState<EmAndamento | null>(() => ler());
  const [idx, setIdx] = useState(0);
  const [resultado, setResultado] = useState<{ r: ResultadoSimulado; questoes: QuestaoComTopico[]; resp: Record<string, number> } | null>(null);
  const [agora, setAgora] = useState(Date.now());

  useEffect(() => {
    if (estado) localStorage.setItem(CHAVE, JSON.stringify(estado));
  }, [estado]);

  useEffect(() => {
    const t = window.setInterval(() => setAgora(Date.now()), 30_000);
    return () => window.clearInterval(t);
  }, []);

  const questoes = useMemo(() => (estado?.ids ?? []).map((id) => getQuestao(id)).filter(Boolean) as QuestaoComTopico[], [estado]);

  const iniciar = () => {
    const respondidas = new Set(ultimaPorQuestao(dados).keys());
    setAgora(Date.now());
    setEstado({ ids: montar(respondidas), resp: {}, inicio: new Date().toISOString() });
    setIdx(0);
    setResultado(null);
  };

  if (resultado) return <Resultado {...resultado} aoNovo={iniciar} aoSair={aoSair} />;

  if (!estado) {
    return (
      <div className="folha folha-pad">
        <h2>Simulado no formato da prova</h2>
        <p>70 questões na mesma divisão da prova: 16 de Português, 30 de Direito e 24 de Conhecimentos Gerais.</p>
        <ul className="muted">
          <li>Sem correção durante o simulado; o resultado sai no fim, por bloco.</li>
          <li>Tempo de referência: 4 horas para a objetiva (deixando 1 hora para a redação).</li>
          <li>Pode fechar e continuar depois neste aparelho.</li>
        </ul>
        <div className="linha-botoes">
          <button className="botao" onClick={iniciar}>Começar simulado</button>
          <button className="botao botao--sutil" onClick={aoSair}>Voltar</button>
        </div>
      </div>
    );
  }

  const q = questoes[idx];
  const minutos = Math.max(0, Math.floor((Math.max(agora, Date.now()) - new Date(estado.inicio).getTime()) / 60000));
  const respondidas = Object.keys(estado.resp).length;

  const entregar = () => {
    if (respondidas < questoes.length && !window.confirm(`Faltam ${questoes.length - respondidas} questões sem resposta. Entregar assim mesmo?`)) return;
    const conta = (ds: DisciplinaId[] | null) =>
      questoes.filter((x) => (ds ? ds.includes(x.topico.disciplina) : ![...BLOCO_I, ...BLOCO_II].includes(x.topico.disciplina)) && estado.resp[x.id] === x.correta).length;
    const b1 = conta(BLOCO_I);
    const b2 = conta(BLOCO_II);
    const b3 = conta(null);
    const certas = b1 + b2 + b3;
    const r: ResultadoSimulado = { data: new Date().toISOString(), certas, b1, b2, b3, nota: Math.round((certas / 70) * 100) / 10, minutos };
    for (const x of questoes) {
      const e = estado.resp[x.id];
      if (e !== undefined) registrarResposta(x.id, e, e === x.correta);
    }
    update<ResultadoSimulado[]>('simulados', [], (l) => [...l, r]);
    localStorage.removeItem(CHAVE);
    setResultado({ r, questoes, resp: estado.resp });
    setEstado(null);
  };

  return (
    <div>
      <div className="progresso-quiz">
        <span>{respondidas}/70 respondidas</span>
        <div className="barra"><i style={{ width: `${(respondidas / 70) * 100}%` }} /></div>
        <span className={minutos > DURACAO_MIN ? 'texto-alerta' : undefined}>{Math.floor(minutos / 60)}h{String(minutos % 60).padStart(2, '0')} de {DURACAO_MIN / 60}h</span>
      </div>
      {q && (
        <CartaoQuestao
          q={q}
          numero={idx + 1}
          total={questoes.length}
          escolhida={estado.resp[q.id]}
          mostrarResultado={false}
          mostrarTopico={false}
          aoEscolher={(i) => setEstado({ ...estado, resp: { ...estado.resp, [q.id]: i } })}
        />
      )}
      <div className="linha-botoes" style={{ marginTop: 14, justifyContent: 'space-between' }}>
        <button className="botao botao--sutil" disabled={idx === 0} onClick={() => setIdx(idx - 1)}>Anterior</button>
        {idx < questoes.length - 1 ? (
          <button className="botao" onClick={() => setIdx(idx + 1)}>Próxima</button>
        ) : (
          <button className="botao" onClick={entregar}>Entregar simulado</button>
        )}
      </div>
      <details style={{ marginTop: 18 }}>
        <summary style={{ cursor: 'pointer' }}>Ir para uma questão / entregar</summary>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 10 }}>
          {questoes.map((x, i) => (
            <button
              key={x.id}
              className={`botao ${estado.resp[x.id] !== undefined ? '' : 'botao--sec'}`}
              style={{ minHeight: 38, minWidth: 44, padding: '4px 8px' }}
              aria-label={`Questão ${i + 1}${estado.resp[x.id] !== undefined ? ', respondida' : ''}`}
              onClick={() => setIdx(i)}
            >
              {i + 1}
            </button>
          ))}
        </div>
        <div className="linha-botoes" style={{ marginTop: 12 }}>
          <button className="botao" onClick={entregar}>Entregar simulado</button>
          <button
            className="botao botao--perigo"
            onClick={() => {
              if (window.confirm('Descartar este simulado? As respostas marcadas serão perdidas.')) {
                localStorage.removeItem(CHAVE);
                setEstado(null);
              }
            }}
          >
            Descartar
          </button>
        </div>
      </details>
    </div>
  );
}

function Resultado({ r, questoes, resp, aoNovo, aoSair }: { r: ResultadoSimulado; questoes: QuestaoComTopico[]; resp: Record<string, number>; aoNovo: () => void; aoSair: () => void }) {
  const passouB1 = r.b1 >= 8;
  const passouB2 = r.b2 >= 15;
  const habilitada = passouB1 && passouB2 && r.nota >= 5;
  const porMateria = new Map<DisciplinaId, { c: number; t: number }>();
  for (const x of questoes) {
    const m = porMateria.get(x.topico.disciplina) ?? { c: 0, t: 0 };
    m.t++;
    if (resp[x.id] === x.correta) m.c++;
    porMateria.set(x.topico.disciplina, m);
  }
  const erradas = questoes.filter((x) => resp[x.id] !== x.correta);
  return (
    <div className="grade">
      <div className="folha folha-pad">
        <h2>Resultado do simulado</h2>
        <p style={{ fontSize: '1.25rem' }}>
          Nota <strong>{r.nota.toFixed(1).replace('.', ',')}</strong> de 10 · {r.certas} acertos em 70
        </p>
        <ul className="resultado-blocos">
          <li><span>Bloco I — Português (mínimo 8)</span><span className={passouB1 ? 'ok-txt' : 'nok-txt'}>{r.b1}/16</span></li>
          <li><span>Bloco II — Direito (mínimo 15)</span><span className={passouB2 ? 'ok-txt' : 'nok-txt'}>{r.b2}/30</span></li>
          <li><span>Bloco III — Conhecimentos Gerais</span><span>{r.b3}/24</span></li>
        </ul>
        <p className={habilitada ? 'aviso aviso--info' : 'aviso aviso--erro'}>
          {habilitada
            ? 'Neste simulado você estaria habilitada na objetiva. Agora é subir a nota para ficar entre as melhores colocadas.'
            : 'Neste simulado você ainda não atingiria os mínimos. Veja abaixo as matérias com mais erros e reforce-as.'}
        </p>
        <h3>Por matéria</h3>
        <ul className="resultado-blocos">
          {[...porMateria.entries()].map(([d, m]) => (
            <li key={d}><Link to={`/materias/${d}`}>{getDisciplina(d).nome}</Link><span>{m.c}/{m.t}</span></li>
          ))}
        </ul>
        <div className="linha-botoes">
          <button className="botao" onClick={aoNovo}>Novo simulado</button>
          <button className="botao botao--sutil" onClick={aoSair}>Voltar</button>
        </div>
      </div>
      {erradas.length > 0 && (
        <div>
          <h3>Correção das questões erradas ou em branco ({erradas.length})</h3>
          <div className="grade">
            {erradas.map((x) => (
              <CartaoQuestao key={x.id} q={x} numero={questoes.indexOf(x) + 1} total={70} escolhida={resp[x.id] ?? -1} mostrarResultado aoEscolher={() => {}} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
