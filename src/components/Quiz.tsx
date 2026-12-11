import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { QuestaoComTopico } from '../data/conteudo';
import { getDisciplina } from '../data/conteudo';
import { useAcoes } from '../lib/progresso';

const LETRAS = ['A', 'B', 'C', 'D', 'E'];

export function CartaoQuestao({
  q, numero, total, escolhida, mostrarResultado, aoEscolher, mostrarTopico = true,
}: {
  q: QuestaoComTopico;
  numero: number;
  total: number;
  escolhida: number | undefined;
  mostrarResultado: boolean;
  aoEscolher: (i: number) => void;
  mostrarTopico?: boolean;
}) {
  const respondida = escolhida !== undefined;
  return (
    <article className="folha questao" aria-labelledby={`enun-${q.id}`}>
      <div className="questao-topo">
        <span>Questão {numero} de {total}</span>
        {mostrarTopico && (
          <span>
            {getDisciplina(q.topico.disciplina).nome} · <Link to={`/topico/${q.topico.id}`}>{q.topico.titulo}</Link>
          </span>
        )}
      </div>
      <div className="enunciado" id={`enun-${q.id}`}>{q.enunciado}</div>
      <ul className="alternativas">
        {q.alternativas.map((alt, i) => {
          let cls = 'alternativa';
          if (mostrarResultado && respondida) {
            if (i === q.correta) cls += ' certa';
            else if (i === escolhida) cls += ' errada';
          } else if (escolhida === i) {
            cls += ' marcada';
          }
          return (
            <li key={i}>
              <button
                type="button"
                className={cls}
                disabled={mostrarResultado && respondida}
                aria-pressed={escolhida === i}
                onClick={() => aoEscolher(i)}
              >
                <span className="letra">{LETRAS[i]}</span>
                <span>{alt}</span>
              </button>
            </li>
          );
        })}
      </ul>
      {mostrarResultado && respondida && (
        <div className="comentario" role="status">
          {escolhida === q.correta ? (
            <strong className="ok">Certo! </strong>
          ) : (
            <strong className="nok">Resposta certa: {LETRAS[q.correta]}. </strong>
          )}
          {q.comentario}
          {q.inspirada && <span className="inspirada">Questão no estilo da banca, sobre tema que caiu em: {q.inspirada}</span>}
        </div>
      )}
    </article>
  );
}

/** Treino: corrige na hora, questão por questão, e registra a resposta. */
export function Quiz({ questoes, aoSair, titulo }: { questoes: QuestaoComTopico[]; aoSair?: () => void; titulo?: string }) {
  const { registrarResposta } = useAcoes();
  const [lista, setLista] = useState(questoes);
  const [idx, setIdx] = useState(0);
  const [resp, setResp] = useState<Record<string, number>>({});
  const [fim, setFim] = useState(false);

  if (lista.length === 0) return <p className="muted">Nenhuma questão para mostrar.</p>;

  const q = lista[idx];
  const escolher = (i: number) => {
    if (resp[q.id] !== undefined) return;
    setResp((r) => ({ ...r, [q.id]: i }));
    registrarResposta(q.id, i, i === q.correta);
  };

  if (fim) {
    const certas = lista.filter((x) => resp[x.id] === x.correta).length;
    const erradas = lista.filter((x) => resp[x.id] !== undefined && resp[x.id] !== x.correta);
    return (
      <div className="folha folha-pad">
        <h2>Resultado</h2>
        <p style={{ fontSize: '1.2rem' }}>
          Você acertou <strong>{certas}</strong> de <strong>{lista.length}</strong> ({Math.round((certas / lista.length) * 100)}%).
        </p>
        {erradas.length > 0 && (
          <>
            <p className="muted">Vale reler o resumo destes tópicos:</p>
            <ul>
              {[...new Map(erradas.map((x) => [x.topico.id, x.topico])).values()].map((t) => (
                <li key={t.id}><Link to={`/topico/${t.id}`}>{t.titulo}</Link></li>
              ))}
            </ul>
          </>
        )}
        <div className="linha-botoes" style={{ marginTop: 16 }}>
          {erradas.length > 0 && (
            <button className="botao" onClick={() => { setLista(erradas); setIdx(0); setResp({}); setFim(false); }}>
              Refazer as {erradas.length} erradas
            </button>
          )}
          <button className="botao botao--sec" onClick={() => { setIdx(0); setResp({}); setFim(false); setLista(questoes); }}>
            Fazer de novo
          </button>
          {aoSair && <button className="botao botao--sutil" onClick={aoSair}>Voltar</button>}
        </div>
      </div>
    );
  }

  const respondidas = Object.keys(resp).length;
  return (
    <div>
      {titulo && <h2>{titulo}</h2>}
      <div className="progresso-quiz">
        <span>{respondidas}/{lista.length}</span>
        <div className="barra"><i style={{ width: `${(respondidas / lista.length) * 100}%` }} /></div>
      </div>
      <CartaoQuestao q={q} numero={idx + 1} total={lista.length} escolhida={resp[q.id]} mostrarResultado aoEscolher={escolher} />
      <div className="linha-botoes" style={{ marginTop: 14, justifyContent: 'space-between' }}>
        <button className="botao botao--sutil" disabled={idx === 0} onClick={() => setIdx(idx - 1)}>Anterior</button>
        {idx < lista.length - 1 ? (
          <button className="botao" onClick={() => setIdx(idx + 1)}>{resp[q.id] === undefined ? 'Pular' : 'Próxima'}</button>
        ) : (
          <button className="botao" onClick={() => setFim(true)}>Ver resultado</button>
        )}
      </div>
    </div>
  );
}
