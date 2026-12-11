import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import type { FlashcardComTopico } from '../data/conteudo';
import { getDisciplina, TODOS_CARDS } from '../data/conteudo';
import { DISCIPLINAS } from '../data/prova';
import type { DisciplinaId } from '../data/types';
import { useStore } from '../lib/store';
import { cardsParaHoje, useAcoes } from '../lib/progresso';
import { RESPOSTA_TEXTO, type Resposta } from '../lib/srs';

/** Sequência de flashcards: mostra a pergunta, revela a resposta e registra como foi. */
export function Deck({ cards, aoTerminar }: { cards: FlashcardComTopico[]; aoTerminar?: () => void }) {
  const { responderCard } = useAcoes();
  const [fila] = useState(cards);
  const [idx, setIdx] = useState(0);
  const [virado, setVirado] = useState(false);
  const [placar, setPlacar] = useState({ certo: 0, errado: 0 });

  if (fila.length === 0) return <p className="muted">Nenhum cartão aqui.</p>;

  if (idx >= fila.length) {
    return (
      <div className="folha folha-pad">
        <h2>Pronto!</h2>
        <p>Você revisou {fila.length} {fila.length === 1 ? 'cartão' : 'cartões'}: {placar.certo} lembrou, {placar.errado} errou.</p>
        <p className="muted pequeno">Os que você errou voltam amanhã; os que acertou voltam em alguns dias.</p>
        <div className="linha-botoes">
          <button className="botao botao--sec" onClick={() => { setIdx(0); setVirado(false); setPlacar({ certo: 0, errado: 0 }); }}>Repassar de novo</button>
          {aoTerminar && <button className="botao" onClick={aoTerminar}>Concluir</button>}
        </div>
      </div>
    );
  }

  const c = fila[idx];
  const responder = (r: Resposta) => {
    responderCard(c.id, r);
    setPlacar((p) => (r === 'errei' ? { ...p, errado: p.errado + 1 } : { ...p, certo: p.certo + 1 }));
    setVirado(false);
    setIdx(idx + 1);
  };

  return (
    <div>
      <div className="progresso-quiz">
        <span>{idx + 1} de {fila.length}</span>
        <div className="barra"><i style={{ width: `${(idx / fila.length) * 100}%` }} /></div>
      </div>
      <div className="folha card-flash" aria-live="polite">
        <span className="de">{getDisciplina(c.topico.disciplina).nome} · {c.topico.titulo}</span>
        <div className="frente">{c.frente}</div>
        {virado && <div className="verso">{c.verso}</div>}
      </div>
      {!virado ? (
        <button className="botao botao--cheio" style={{ marginTop: 14 }} onClick={() => setVirado(true)}>Mostrar resposta</button>
      ) : (
        <div className="botoes-srs" role="group" aria-label="Como foi?">
          {(['errei', 'dificil', 'acertei', 'facil'] as Resposta[]).map((r) => (
            <button key={r} className={`botao ${r === 'errei' ? 'errei' : r === 'facil' ? 'botao--sec' : ''}`} onClick={() => responder(r)}>
              {RESPOSTA_TEXTO[r]}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function Revisao() {
  const { dados } = useStore();
  const [modo, setModo] = useState<'hoje' | DisciplinaId | null>(null);
  const [rodada, setRodada] = useState(0);

  const deHoje = useMemo(() => cardsParaHoje(dados), [dados]);

  if (modo) {
    const cards = modo === 'hoje' ? deHoje : TODOS_CARDS.filter((c) => c.topico.disciplina === modo);
    return (
      <main className="conteudo conteudo--leitura">
        <button className="botao botao--sutil voltar" onClick={() => setModo(null)}>← Flashcards</button>
        <h1>{modo === 'hoje' ? 'Revisão de hoje' : getDisciplina(modo).nome}</h1>
        <Deck key={`${modo}-${rodada}`} cards={modo === 'hoje' ? cards.slice(0, 40) : shuffle(cards)} aoTerminar={() => { setModo(null); setRodada((r) => r + 1); }} />
      </main>
    );
  }

  return (
    <main className="conteudo conteudo--leitura">
      <div className="cabecalho-pagina">
        <h1>Flashcards</h1>
        <p>
          Cartões curtos com números, prazos e diferenças que a banca adora. A revisão é espaçada: o que você erra volta
          amanhã, o que acerta volta em alguns dias. Dez minutos por dia fazem muita diferença.
        </p>
      </div>
      <section className="folha folha-pad" style={{ marginBottom: 18 }}>
        <h2 style={{ fontSize: '1.15rem' }}>Para hoje</h2>
        {deHoje.length > 0 ? (
          <>
            <p>{deHoje.length} {deHoje.length === 1 ? 'cartão pendente' : 'cartões pendentes'} dos tópicos que você já começou{deHoje.length > 40 ? ' (vamos de 40 em 40)' : ''}.</p>
            <button className="botao" onClick={() => setModo('hoje')}>Começar revisão</button>
          </>
        ) : (
          <p className="muted">
            Nada pendente. Os cartões de um tópico entram na revisão quando você o marca como "Estudando" ou "Estudado"
            em <Link to="/materias">Matérias</Link>.
          </p>
        )}
      </section>
      <h2 style={{ fontSize: '1.15rem' }}>Treinar por matéria</h2>
      <div className="disciplinas">
        {DISCIPLINAS.map((d) => {
          const n = TODOS_CARDS.filter((c) => c.topico.disciplina === d.id).length;
          return (
            <button key={d.id} className="folha cartao-disciplina" style={{ textAlign: 'left', cursor: 'pointer', font: 'inherit' }} onClick={() => setModo(d.id)}>
              <div className="topo"><span className="nome">{d.nome}</span><span className="qtd">{n} cartões</span></div>
            </button>
          );
        })}
      </div>
    </main>
  );
}

function shuffle<T>(a: T[]) {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}
