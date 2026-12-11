import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { getDisciplina, getTopico } from '../data/conteudo';
import { useStore } from '../lib/store';
import { estadoTopico, STATUS_TEXTO, ultimaPorQuestao, useAcoes, type Status } from '../lib/progresso';
import { dataCurta } from '../lib/datas';
import { Markdown } from '../components/Markdown';
import { Incidencia } from '../components/Incidencia';
import { Quiz } from '../components/Quiz';
import { NotaEditor } from '../components/NotaEditor';
import { IconeVoltar } from '../components/Icones';
import { Deck } from './Revisao';

type Aba = 'resumo' | 'questoes' | 'flashcards' | 'anotacoes';

export function Topico() {
  const { id = '' } = useParams();
  const [params, setParams] = useSearchParams();
  const { dados } = useStore();
  const { setStatus, setLeiSeca } = useAcoes();
  const t = getTopico(id);
  const aba = (params.get('aba') as Aba) || 'resumo';
  const [chaveQuiz, setChaveQuiz] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!t) return <main className="conteudo"><p>Tópico não encontrado. <Link to="/materias">Ver matérias</Link></p></main>;

  const est = estadoTopico(dados, t.id);
  const ultimas = ultimaPorQuestao(dados);
  const feitas = t.questoes.filter((q) => ultimas.has(q.id));
  const certas = feitas.filter((q) => ultimas.get(q.id)!.ok).length;
  const d = getDisciplina(t.disciplina);

  const irPara = (a: Aba) => {
    setParams(a === 'resumo' ? {} : { aba: a }, { replace: true });
    if (a === 'questoes' && est.status === 'novo') setStatus(t.id, 'estudando');
  };

  return (
    <main className="conteudo conteudo--leitura">
      <Link to={`/materias/${d.id}`} className="voltar"><IconeVoltar /> {d.nome}</Link>

      <header className="topico-cabeca">
        <span className={`tarja tarja--${est.status}`} />
        <div>
          <h1>{t.titulo}</h1>
          <p className="edital"><strong>No edital:</strong> {t.edital}</p>
          <div style={{ marginTop: 8 }}><Incidencia t={t} /></div>
        </div>
      </header>

      <div className="folha folha-pad" style={{ display: 'grid', gap: 12 }}>
        <div>
          <div className="pequeno muted" style={{ marginBottom: 6 }} id="rot-status">Meu andamento neste tópico</div>
          <div className="status-escolha" role="group" aria-labelledby="rot-status">
            {(['novo', 'estudando', 'estudado'] as Status[]).map((s) => (
              <button key={s} data-s={s} aria-pressed={est.status === s} onClick={() => setStatus(t.id, s)}>
                {STATUS_TEXTO[s]}
              </button>
            ))}
          </div>
        </div>
        <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
          <input type="checkbox" className="check" checked={Boolean(est.leiSeca)} onChange={(e) => setLeiSeca(t.id, e.target.checked)} />
          Li o texto oficial (lei seca) deste tópico
        </label>
        <div className="pequeno muted">
          {feitas.length > 0 ? `Questões: ${certas} ${certas === 1 ? 'certa' : 'certas'} de ${feitas.length} ${feitas.length === 1 ? 'respondida' : 'respondidas'}.` : 'Você ainda não respondeu questões deste tópico.'}
          {est.revisoes && est.revisoes.length > 0 && ` Próxima revisão do resumo: ${dataCurta(est.revisoes[0])}.`}
        </div>
      </div>

      <div className="abas" role="tablist" aria-label="Partes do tópico">
        {([
          ['resumo', 'Resumo', null],
          ['questoes', 'Questões', t.questoes.length],
          ['flashcards', 'Flashcards', t.flashcards.length],
          ['anotacoes', 'Minhas anotações', null],
        ] as Array<[Aba, string, number | null]>).map(([k, rot, n]) => (
          <button key={k} role="tab" aria-selected={aba === k} onClick={() => irPara(k)}>
            {rot}{n !== null && <span className="n">{n}</span>}
          </button>
        ))}
      </div>

      {aba === 'resumo' && (
        <div role="tabpanel">
          <div className="como-cai">
            <strong>Como a VUNESP cobra</strong>
            {t.comoCai}
          </div>
          <Markdown texto={t.resumo} />
          {t.links.length > 0 && (
            <section className="folha folha-pad" style={{ marginTop: 22 }}>
              <h3 style={{ fontSize: '1rem' }}>Texto oficial para ler</h3>
              <ul className="links-oficiais">
                {t.links.map((l) => (
                  <li key={l.url}><a href={l.url} target="_blank" rel="noreferrer">{l.label}</a></li>
                ))}
              </ul>
            </section>
          )}
          <div className="linha-botoes" style={{ marginTop: 22 }}>
            <button className="botao" onClick={() => irPara('questoes')}>Fazer as {t.questoes.length} questões</button>
            {est.status !== 'estudado' && (
              <button className="botao botao--sec" onClick={() => setStatus(t.id, 'estudado')}>Marcar como estudado</button>
            )}
          </div>
        </div>
      )}

      {aba === 'questoes' && (
        <div role="tabpanel">
          <Quiz key={chaveQuiz} questoes={t.questoes.map((q) => ({ ...q, topico: t }))} aoSair={() => { setChaveQuiz((k) => k + 1); irPara('resumo'); }} />
        </div>
      )}

      {aba === 'flashcards' && (
        <div role="tabpanel">
          <p className="muted pequeno">Treino livre com os cartões deste tópico. As respostas também contam para a revisão espaçada.</p>
          <Deck cards={t.flashcards.map((c) => ({ ...c, topico: t }))} />
        </div>
      )}

      {aba === 'anotacoes' && (
        <div role="tabpanel">
          <NotaEditor
            chave={t.id}
            rotulo="Minhas anotações"
            dica="Anote dúvidas, macetes, artigos que você sempre esquece ou o que errou nas questões."
            linhas={12}
          />
        </div>
      )}
    </main>
  );
}
