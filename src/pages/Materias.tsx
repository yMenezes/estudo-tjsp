import { Link, useParams } from 'react-router-dom';
import { DISCIPLINAS, NOTA_DISTRIBUICAO } from '../data/prova';
import { getDisciplina, ordenarPorPrioridade, topicosDa } from '../data/conteudo';
import type { Bloco, DisciplinaId } from '../data/types';
import { useStore } from '../lib/store';
import { estadoTopico, progressoDisciplina, STATUS_TEXTO } from '../lib/progresso';
import { Lombada } from '../components/Lombada';
import { Incidencia } from '../components/Incidencia';
import { IconeVoltar } from '../components/Icones';

const BLOCOS: Record<Bloco, { nome: string; regra: string }> = {
  I: { nome: 'Bloco I — Língua Portuguesa', regra: '16 questões · eliminatório (mínimo 8)' },
  II: { nome: 'Bloco II — Conhecimentos em Direito', regra: '30 questões · eliminatório (mínimo 15)' },
  III: { nome: 'Bloco III — Conhecimentos Gerais', regra: '24 questões · só classificatório' },
};

export function Materias() {
  const { dados } = useStore();
  return (
    <main className="conteudo">
      <div className="cabecalho-pagina">
        <h1>Matérias</h1>
        <p>
          Todo o conteúdo do edital, dividido como na prova. As faixas coloridas mostram seu andamento em cada tópico:
          cinza não começado, amarelo estudando, verde estudado.
        </p>
      </div>
      {(['I', 'II', 'III'] as Bloco[]).map((b) => (
        <section key={b} aria-labelledby={`bloco-${b}`}>
          <div className="bloco-titulo">
            <h2 id={`bloco-${b}`}>{BLOCOS[b].nome}</h2>
            <span>{BLOCOS[b].regra}</span>
          </div>
          {b === 'II' && <p className="muted pequeno" style={{ marginTop: -4 }}>{NOTA_DISTRIBUICAO}</p>}
          <div className="disciplinas">
            {DISCIPLINAS.filter((d) => d.bloco === b).map((d) => {
              const ts = topicosDa(d.id);
              const p = progressoDisciplina(dados, d.id);
              return (
                <Link key={d.id} to={`/materias/${d.id}`} className="folha cartao-disciplina">
                  <div className="topo">
                    <span className="nome">{d.nome}</span>
                    <span className="qtd">{d.questoes} questões</span>
                  </div>
                  <p className="nota">{d.nota}</p>
                  <Lombada topicos={ts} />
                  <p className="pequeno muted" style={{ margin: '8px 0 0' }}>
                    {p.estudados} de {ts.length} tópicos estudados
                  </p>
                </Link>
              );
            })}
          </div>
        </section>
      ))}
    </main>
  );
}

export function Disciplina() {
  const { id } = useParams();
  const { dados } = useStore();
  const d = DISCIPLINAS.find((x) => x.id === id);
  if (!d) return <main className="conteudo"><p>Matéria não encontrada. <Link to="/materias">Ver todas</Link></p></main>;
  const ts = ordenarPorPrioridade(topicosDa(d.id as DisciplinaId));
  const p = progressoDisciplina(dados, d.id);
  return (
    <main className="conteudo conteudo--leitura">
      <Link to="/materias" className="voltar"><IconeVoltar /> Matérias</Link>
      <div className="cabecalho-pagina">
        <h1>{getDisciplina(d.id).nome}</h1>
        <p>
          {d.questoes} questões na prova · {d.nota} Os tópicos estão em ordem de prioridade: o que mais caiu nas provas
          de 2023, 2024 e 2025 vem primeiro. Os quadradinhos vermelhos mostram em quais dessas provas o assunto caiu.
        </p>
        <Lombada topicos={ts} />
        <p className="pequeno muted" style={{ marginTop: 6 }}>{p.estudados} de {p.total} tópicos estudados</p>
      </div>
      <ul className="lista-topicos folha">
        {ts.map((t) => {
          const s = estadoTopico(dados, t.id).status;
          return (
            <li key={t.id}>
              <Link to={`/topico/${t.id}`} className="linha-topico">
                <span className={`tarja tarja--${s}`} />
                <span className="corpo">
                  <span className="titulo">{t.titulo}</span>
                  <span className="meta">
                    <Incidencia t={t} />
                    <span className={`status-chip ${s}`}>{STATUS_TEXTO[s]}</span>
                    <span className="pequeno muted">{t.questoes.length} questões · {t.flashcards.length} flashcards</span>
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
